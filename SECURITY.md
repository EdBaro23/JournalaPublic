# Security Policy

## Overview

This document outlines the security measures implemented in the Journal application and provides guidelines for maintaining security.

## Security Fixes Applied

### 1. Removed Hardcoded Credentials ✅

**Before:**
- Database password exposed in `next.config.ts`
- JWT secret hardcoded as `"your_secret_key"`

**After:**
- All secrets moved to environment variables
- Configuration file cleaned of sensitive data
- Environment variable template (`env.example`) provided

### 2. Enhanced JWT Security ✅

**Improvements:**
- Removed weak fallback secret
- Application now fails fast if JWT_SECRET is not set
- JWT tokens use HttpOnly cookies
- SameSite=strict policy prevents CSRF attacks
- Secure flag enabled in production
- 7-day token expiration

### 3. Input Validation & Sanitization ✅

**Authentication:**
- Email format validation
- Password strength requirements:
  - Minimum 8 characters
  - At least one letter
  - At least one number
- Email normalization (lowercase, trimmed)
- Name sanitization

**File Uploads:**
- File type whitelist (images, PDFs, documents)
- Maximum file size: 10MB
- Maximum files per upload: 50
- Path traversal prevention
- Filename sanitization
- User-isolated storage (files stored under user ID)

**GPT API:**
- Prompt length limit: 5000 characters
- Type validation
- String sanitization
- Token limit: 1000 tokens per response

### 4. Authentication & Authorization ✅

**Protected Routes:**
- `/api/gpt` - Requires authentication
- `/api/upload` - Requires authentication

**Implementation:**
- Token verification on protected routes
- Proper 401 Unauthorized responses
- User context maintained through JWT payload

### 5. Error Handling & Information Disclosure ✅

**Improvements:**
- Generic error messages to prevent information leakage
- Detailed logging only in development mode
- No sensitive data in error responses
- Removed console.log statements that exposed DATABASE_URL
- Conditional logging based on NODE_ENV

### 6. File Upload Security ✅

**Additional Protections:**
- Allowed file types enforced server-side
- Files stored with user ID prefix for isolation
- Path sanitization prevents directory traversal
- Relative path validation
- Content-Type validation

### 7. Database Security ✅

**Best Practices:**
- Password hashing with bcrypt (10 rounds)
- No raw passwords in responses
- Sanitized email addresses before database queries
- Prepared statements via Prisma (SQL injection protection)

## Security Checklist for Deployment

### Required Actions

- [ ] **Change Exposed Password**: The database password `Qwopip$$749` was exposed in git history and MUST be changed immediately
- [ ] **Generate Strong JWT Secret**: Use `openssl rand -base64 32` to generate a secure secret
- [ ] **Create Production Environment File**: Set up `.env.local` or configure environment variables in your hosting platform
- [ ] **Enable HTTPS**: Ensure all production traffic uses HTTPS/TLS
- [ ] **Set NODE_ENV**: Configure `NODE_ENV=production` in production

### Recommended Actions

- [ ] **Rate Limiting**: Implement rate limiting on API routes (consider using `@upstash/ratelimit` or similar)
- [ ] **CORS Configuration**: Configure appropriate CORS policies for your domain
- [ ] **Monitoring**: Set up logging and monitoring (consider Sentry, LogRocket, or similar)
- [ ] **AWS Security**:
  - Review IAM role permissions (principle of least privilege)
  - Enable S3 bucket versioning
  - Configure S3 bucket policies
  - Enable CloudTrail logging
- [ ] **Database Security**:
  - Use connection pooling
  - Set up regular backups
  - Restrict database access by IP
  - Use read-only users where applicable
- [ ] **DDoS Protection**: Consider using Cloudflare or similar CDN
- [ ] **Content Security Policy**: Implement CSP headers
- [ ] **Security Headers**: Add security headers (X-Frame-Options, X-Content-Type-Options, etc.)

## Environment Variables

### Required Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:pass@host:5432/db` |
| `JWT_SECRET` | Secret for JWT signing (32+ chars) | Generated with `openssl rand -base64 32` |
| `AWS_REGION` | AWS region for S3 | `us-east-1` |
| `AWS_ROLE_ARN` | IAM role ARN for S3 access | `arn:aws:iam::123:role/RoleName` |
| `AWS_BUCKET_NAME` | S3 bucket name | `my-journal-uploads` |
| `OPENAI_API_KEY` | OpenAI API key | `sk-...` |
| `NODE_ENV` | Environment (development/production) | `production` |

## API Security

### Authentication Required

The following endpoints require authentication via JWT token in HttpOnly cookie:

- `POST /api/gpt`
- `POST /api/upload`

### Public Endpoints

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/logout`

### Rate Limiting Considerations

Consider implementing rate limiting on:
- `/api/auth/login` - Prevent brute force attacks (e.g., 5 attempts per 15 minutes)
- `/api/auth/signup` - Prevent spam accounts (e.g., 3 signups per hour per IP)
- `/api/gpt` - Prevent API abuse (e.g., 20 requests per hour per user)
- `/api/upload` - Prevent storage abuse (e.g., 10 uploads per hour per user)

## File Upload Security

### Allowed File Types

```
image/jpeg, image/jpg, image/png, image/gif, image/webp
application/pdf
text/plain
application/msword
application/vnd.openxmlformats-officedocument.wordprocessingml.document
```

### Restrictions

- Maximum file size: 10MB per file
- Maximum files per request: 50
- Files stored with user ID prefix for isolation
- Path traversal protection enabled

### S3 Bucket Configuration

Recommended S3 bucket policy:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Deny",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::your-bucket/*",
      "Condition": {
        "Bool": {
          "aws:SecureTransport": "false"
        }
      }
    }
  ]
}
```

## Password Policy

### Requirements

- Minimum length: 8 characters
- Must contain at least one letter (A-Z, a-z)
- Must contain at least one number (0-9)
- Hashed with bcrypt (10 rounds)

### Recommendations for Users

- Use unique passwords for this application
- Use a password manager
- Enable 2FA (if implemented)
- Change passwords regularly

## Reporting Security Issues

If you discover a security vulnerability, please:

1. **DO NOT** open a public GitHub issue
2. Email the security team privately
3. Provide detailed information about the vulnerability
4. Allow reasonable time for a fix before public disclosure

## Security Updates

This application should be regularly updated for:

- Dependency vulnerabilities (`npm audit`)
- Framework updates (Next.js, React)
- Security patches for third-party libraries
- Node.js version updates

## Compliance Considerations

### Data Protection

- User passwords are hashed and never stored in plain text
- JWT tokens are HttpOnly and not accessible to JavaScript
- User data is isolated (files stored per user ID)
- No sensitive data in logs

### Privacy

- Minimal data collection
- User data stored securely in PostgreSQL
- Files stored with user isolation in S3
- No third-party tracking (except OpenAI for features)

## Additional Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Next.js Security Best Practices](https://nextjs.org/docs/app/building-your-application/deploying/production-checklist)
- [AWS S3 Security Best Practices](https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html)
- [JWT Best Practices](https://datatracker.ietf.org/doc/html/rfc8725)

## Version History

- **2024-12-11**: Comprehensive security audit and fixes
  - Removed hardcoded credentials
  - Enhanced authentication security
  - Added input validation
  - Implemented file upload restrictions
  - Improved error handling

