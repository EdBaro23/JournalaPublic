import jwt, { JwtPayload } from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is required but not set');
}

export const generateToken = (user: { id: number; email: string }) => {
  return jwt.sign(user, JWT_SECRET, { expiresIn: '7d' });
};

interface CustomJwtPayload extends JwtPayload {
  id: number;
}

export const verifyToken = (token: string): CustomJwtPayload | null => {
  try {
    const payload = jwt.verify(token, JWT_SECRET) as CustomJwtPayload;
    return payload;
  } catch (error) {
    console.log("Error: ", error);
    return null;
  }
};
