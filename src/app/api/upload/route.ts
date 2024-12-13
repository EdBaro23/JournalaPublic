import AWS from "aws-sdk";

AWS.config.update({
  region: process.env.AWS_REGION,
});

const sts = new AWS.STS();

interface TemporaryCredentials {
  accessKeyId: string;
  secretAccessKey: string;
  sessionToken: string;
}

export type FileWithRelativePath = File & {
    webkitRelativePath?: string;
};

async function getTemporaryCredentials(): Promise<TemporaryCredentials> {
  if (!process.env.AWS_ROLE_ARN) {
    throw new Error("AWS_ROLE_ARN is not defined in environment variables");
  }

  if (!process.env.AWS_REGION) {
    throw new Error("AWS_REGION is not defined in environment variables");
  }

  const params: AWS.STS.AssumeRoleRequest = {
    RoleArn: process.env.AWS_ROLE_ARN,
    RoleSessionName: "VercelS3Session", // Unique session name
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

export async function POST(req: Request) {
    try {
      const formData = await req.formData();
      const slot = formData.get("slot") as string;
  
      if (!slot) {
        console.error("Error: Slot is missing");
        return new Response(JSON.stringify({ error: "Slot is missing" }), { status: 400 });
      }
  
      const files: { file: File; relativePath: string }[] = [];
      formData.forEach((value) => {
        if (value instanceof File) {
          const relativePath = (value as FileWithRelativePath).webkitRelativePath || value.name;
          files.push({ file: value, relativePath });
        }
      });
  
      if (files.length === 0) {
        console.error("Error: No files provided");
        return new Response(JSON.stringify({ error: "No files provided" }), { status: 400 });
      }
  
      console.log("Files received:", files.map((f) => f.relativePath));
  
      const tempCredentials = await getTemporaryCredentials();
  
      const s3 = new AWS.S3({
        accessKeyId: tempCredentials.accessKeyId,
        secretAccessKey: tempCredentials.secretAccessKey,
        sessionToken: tempCredentials.sessionToken,
      });
  
      const uploadPromises = files.map(async ({ file, relativePath }) => {
        try {
          console.log("Uploading file:", relativePath);
          const uploadParams: AWS.S3.PutObjectRequest = {
            Bucket: process.env.AWS_BUCKET_NAME as string,
            Key: `${slot}/${relativePath}`,
            Body: file.arrayBuffer(),
            ContentType: file.type,
          };
  
          console.log("Upload parameters:", uploadParams);
          const uploadResult = await s3.upload(uploadParams).promise();
          console.log("File uploaded successfully:", uploadResult.Location);
        } catch (uploadError) {
          console.error(`Error uploading file: ${relativePath}`, uploadError);
          throw uploadError;
        }
      });
  
      await Promise.all(uploadPromises);
  
      return new Response(JSON.stringify({ success: true }), { status: 200 });
    } catch (error) {
      console.error("Error in API:", error);
      return new Response(JSON.stringify({ error: "Failed to upload files" }), { status: 500 });
    }
  }
  
