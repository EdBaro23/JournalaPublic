import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyToken } from "@/app/api/auth/jwt";

export async function GET() {
    // Await cookies to resolve the Promise
    const cookieStore = await cookies();
    const token = cookieStore.get("auth-token")?.value;
  
    if (!token) {
      return NextResponse.json({ authenticated: false });
    }
  
    const verified = verifyToken(token); // Verify the token
    if (!verified) {
      return NextResponse.json({ authenticated: false });
    }
  
    return NextResponse.json({ authenticated: true });
  }