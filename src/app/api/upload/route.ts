import AWS from "aws-sdk";
import { cookies } from "next/headers";
import { verifyToken } from "../auth/jwt";

// Validate required environment variables at startup
if (!process.env.AWS_REGION) {
  throw new Error("AWS_REGION environment variable is required but not set");
}

if (!process.env.AWS_ROLE_ARN) {
  throw new Error("AWS_ROLE_ARN environment variable is required but not set");
}

if (!process.env.AWS_BUCKET_NAME) {
  throw new Error("AWS_BUCKET_NAME environment variable is required but not set");
}

AWS.config.update({
  region: process.env.AWS_REGION,
});

const sts = new AWS.STS();

// Define allowed file types and max file size
const ALLOWED_FILE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/gif',
  'image/webp',
  'application/pdf',
  'text/plain',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const MAX_FILES_PER_UPLOAD = 50;

interface TemporaryCredentials {
  accessKeyId: string;
  secretAccessKey: string;
  sessionToken: string;
}

export type FileWithRelativePath = File & {
    webkitRelativePath?: string;
};

async function getTemporaryCredentials(): Promise<TemporaryCredentials> {
  const params: AWS.STS.AssumeRoleRequest = {
    RoleArn: process.env.AWS_ROLE_ARN!,
    RoleSessionName: "VercelS3Session",
  };

  const data = await sts.assumeRole(params).promise();

  if (!data.Credentials) {
    throw new Error("Failed to fetch temporary credentials");
  }

  return {
    accessKeyId: data.Credentials.AccessKeyId!,
    secretAccessKey: data.Credentials.SecretAccessKey!,
    sessionToken: data.Credentials.SessionToken!,
  };
}

function validateFile(file: File): { valid: boolean; error?: string } {
  // Check file size
  if (file.size > MAX_FILE_SIZE) {
    return { 
      valid: false, 
      error: `File "${file.name}" exceeds maximum size of ${MAX_FILE_SIZE / 1024 / 1024}MB` 
    };
  }

  // Check file type
  if (!ALLOWED_FILE_TYPES.includes(file.type)) {
    return { 
      valid: false, 
      error: `File type "${file.type}" is not allowed for file "${file.name}"` 
    };
  }

  // Check for path traversal in filename
  if (file.name.includes('..') || file.name.includes('/') || file.name.includes('\\')) {
    return { 
      valid: false, 
      error: `Invalid filename: "${file.name}"` 
    };
  }

  return { valid: true };
}

export async function POST(req: Request) {
    try {
      // Authentication check
      const cookieStore = await cookies();
      const token = cookieStore.get("auth-token")?.value;

      if (!token) {
        return new Response(
          JSON.stringify({ error: "Unauthorized - Please login" }), 
          { status: 401, headers: { 'Content-Type': 'application/json' } }
        );
      }

      const decoded = verifyToken(token);
      if (!decoded) {
        return new Response(
          JSON.stringify({ error: "Invalid or expired token" }), 
          { status: 401, headers: { 'Content-Type': 'application/json' } }
        );
      }

      const formData = await req.formData();
      const slot = formData.get("slot") as string;
  
      if (!slot || typeof slot !== "string") {
        return new Response(
          JSON.stringify({ error: "Slot is missing or invalid" }), 
          { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
      }

      // Sanitize slot name to prevent path traversal
      const sanitizedSlot = slot.replace(/[^a-zA-Z0-9-_]/g, '');
      if (sanitizedSlot !== slot) {
        return new Response(
          JSON.stringify({ error: "Slot contains invalid characters" }), 
          { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
      }
  
      const files: { file: File; relativePath: string }[] = [];
      formData.forEach((value) => {
        if (value instanceof File) {
          const relativePath = (value as FileWithRelativePath).webkitRelativePath || value.name;
          files.push({ file: value, relativePath });
        }
      });
  
      if (files.length === 0) {
        return new Response(
          JSON.stringify({ error: "No files provided" }), 
          { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
      }

      if (files.length > MAX_FILES_PER_UPLOAD) {
        return new Response(
          JSON.stringify({ error: `Maximum ${MAX_FILES_PER_UPLOAD} files allowed per upload` }), 
          { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
      }

      // Validate all files before uploading
      for (const { file } of files) {
        const validation = validateFile(file);
        if (!validation.valid) {
          return new Response(
            JSON.stringify({ error: validation.error }), 
            { status: 400, headers: { 'Content-Type': 'application/json' } }
          );
        }
      }
  
      if (process.env.NODE_ENV === 'development') {
        console.log(`Uploading ${files.length} files to slot: ${sanitizedSlot}`);
      }
  
      const tempCredentials = await getTemporaryCredentials();
  
      const s3 = new AWS.S3({
        accessKeyId: tempCredentials.accessKeyId,
        secretAccessKey: tempCredentials.secretAccessKey,
        sessionToken: tempCredentials.sessionToken,
      });
  
      const uploadPromises = files.map(async ({ file, relativePath }) => {
        try {
          // Sanitize the relative path to prevent directory traversal
          const sanitizedPath = relativePath.replace(/\.\./g, '').replace(/^[\/\\]+/, '');
          
          const uploadParams: AWS.S3.PutObjectRequest = {
            Bucket: process.env.AWS_BUCKET_NAME!,
            Key: `${decoded.id}/${sanitizedSlot}/${sanitizedPath}`, // Include user ID for isolation
            Body: Buffer.from(await file.arrayBuffer()),
            ContentType: file.type,
          };
  
          const uploadResult = await s3.upload(uploadParams).promise();
          
          if (process.env.NODE_ENV === 'development') {
            console.log(`File uploaded: ${sanitizedPath}`);
          }
          
          return uploadResult;
        } catch (uploadError) {
          if (process.env.NODE_ENV === 'development') {
            console.error(`Upload error for ${relativePath}:`, uploadError instanceof Error ? uploadError.message : 'Unknown error');
          }
          throw new Error(`Failed to upload ${relativePath}`);
        }
      });
  
      await Promise.all(uploadPromises);
  
      return new Response(
        JSON.stringify({ success: true, message: `Successfully uploaded ${files.length} file(s)` }), 
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    } catch (error) {
      if (process.env.NODE_ENV === 'development') {
        console.error("Upload API error:", error instanceof Error ? error.message : 'Unknown error');
      }
      return new Response(
        JSON.stringify({ error: "Failed to upload files" }), 
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }
  }
  
