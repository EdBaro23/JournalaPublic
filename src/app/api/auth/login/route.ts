import { NextResponse } from 'next/server';
import { verifyPassword } from '@/app/api/auth/hash';
import { generateToken } from '@/app/api/auth/jwt';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    // Find the user in the database
    const user = await prisma.user.findUnique({ where: { email } });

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

    // Set the cookie
    const response = NextResponse.json({ success: true, message: "Login successful" });
    response.cookies.set("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: "/",
    });

    return response;
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: "Something went wrong" }, { status: 500 });
  }
}