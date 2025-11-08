# Journal App

A secure Next.js journal application with AI-powered features, file uploads to AWS S3, and user authentication.

## Features

- **Secure Authentication**: JWT-based authentication with bcrypt password hashing
- **AI Integration**: OpenAI GPT integration for journal insights
- **File Uploads**: Secure file uploads to AWS S3 with validation
- **Database**: PostgreSQL with Prisma ORM
- **Security**: Input validation, sanitization, and secure cookie handling

## Prerequisites

- Node.js 18+ and npm
- PostgreSQL database
- AWS account with S3 bucket and IAM role
- OpenAI API key

## Environment Setup

### 1. Clone the Repository

```bash
git clone https://github.com/EdBaro23/journal.git
cd journal
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory by copying the example:

```bash
cp env.example .env.local
```

Edit `.env.local` with your actual values:

```env
# Database Configuration
DATABASE_URL=postgresql://username:password@localhost:5432/your_database_name

# JWT Authentication (generate using: openssl rand -base64 32)
JWT_SECRET=your_strong_secret_key_minimum_32_characters

# AWS Configuration
AWS_REGION=us-east-1
AWS_ROLE_ARN=arn:aws:iam::YOUR_ACCOUNT_ID:role/YOUR_ROLE_NAME
AWS_BUCKET_NAME=your-s3-bucket-name

# OpenAI API
OPENAI_API_KEY=sk-your-openai-api-key-here

# Environment
NODE_ENV=development
```

### 3. Database Setup

Run Prisma migrations to set up your database:

```bash
npx prisma generate
npx prisma migrate dev
```

### 4. AWS Configuration

1. Create an S3 bucket in your AWS account
2. Create an IAM role with S3 permissions
3. Configure the role ARN in your `.env.local`

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Security Features

### 🔒 Implemented Security Measures

1. **No Hardcoded Secrets**: All sensitive data uses environment variables
2. **Password Security**: 
   - Bcrypt hashing with 10 rounds
   - Minimum 8 characters, requires letters and numbers
3. **JWT Authentication**:
   - HttpOnly cookies
   - Secure flag in production
   - SameSite strict policy
   - 7-day expiration
4. **Input Validation**:
   - Email format validation
   - Password strength requirements
   - File type and size restrictions
   - Path traversal prevention
5. **API Security**:
   - Authentication required for sensitive endpoints
   - Rate limiting considerations
   - Sanitized error messages
6. **File Upload Security**:
   - Allowed file types whitelist
   - Maximum file size: 10MB
   - Maximum files per upload: 50
   - Path sanitization
   - User-isolated storage

### 🔐 Production Deployment Checklist

Before deploying to production:

- [ ] Generate a strong JWT_SECRET (32+ characters)
- [ ] Use strong database password
- [ ] Enable HTTPS/SSL
- [ ] Set NODE_ENV=production
- [ ] Review AWS IAM role permissions (principle of least privilege)
- [ ] Enable AWS S3 bucket versioning
- [ ] Configure S3 bucket policies
- [ ] Set up monitoring and logging
- [ ] Configure CORS policies appropriately
- [ ] Enable rate limiting on API routes
- [ ] Review and update allowed file types if needed

## API Routes

### Authentication
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/login` - Login and receive auth token
- `POST /api/auth/logout` - Logout and clear session
- `GET /api/auth/me` - Get current user info

### Features
- `POST /api/gpt` - Send prompt to OpenAI (requires auth)
- `POST /api/upload` - Upload files to S3 (requires auth)
- `GET /api/upload/status` - Check upload status

## Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma
- **Authentication**: JWT + bcrypt
- **Storage**: AWS S3
- **AI**: OpenAI GPT-3.5-turbo
- **Styling**: Tailwind CSS

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Security Considerations

### Password Management
- Never commit passwords or secrets to version control
- Use strong, unique passwords for each environment
- Rotate credentials regularly

### API Keys
- Store API keys in environment variables only
- Never expose keys in client-side code
- Use different keys for development and production

### Database
- Use connection pooling in production
- Regular backups
- Principle of least privilege for database users

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is private and proprietary.

## Support

For issues or questions, please open an issue on GitHub.
