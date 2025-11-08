import { NextResponse } from 'next/server';
import { verifyPassword } from '@/app/api/auth/hash';
import { generateToken } from '@/app/api/auth/jwt';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    // Input validation
    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: "Email and password are required" },
        { status: 400 }
      );
    }

    // Sanitize email
    const sanitizedEmail = email.toLowerCase().trim();

    // Find the user in the database
    const user = await prisma.user.findUnique({ where: { email: sanitizedEmail } });

    if (!user) {
      return NextResponse.json({ success: false, error: "Invalid email or password" }, { status: 401 });
    }

    // Verify the password
    const isPasswordValid = await verifyPassword(password, user.password);
    if (!isPasswordValid) {
      return NextResponse.json({ success: false, error: "Invalid email or password" }, { status: 401 });
    }

    // Generate a JWT
    const token = generateToken({ id: user.id, email: user.email });

    // Set the cookie with secure attributes
    const response = NextResponse.json({ success: true, message: "Login successful" });
    response.cookies.set("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: "/",
    });

    return response;
  } catch (error) {
    // Log error securely (without sensitive data) only in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Login error:', error instanceof Error ? error.message : 'Unknown error');
    }
    return NextResponse.json({ success: false, error: "Something went wrong" }, { status: 500 });
  }
}