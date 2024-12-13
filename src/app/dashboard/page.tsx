import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "@/app/api/auth/jwt"; // Server-side verification
import GPTInteraction from "@/components/GPTInteraction"; // Client-side component
import LogoutButton from "@/components/LogoutButton";
import UploadSlots from "@/components/Upload/UploadSlot";

export default async function Dashboard() {
   // Resolve the cookies Promise
  const cookieStore = await cookies();
  const token = cookieStore.get('auth-token')?.value;

  if (!token || !verifyToken(token)) {
    redirect('/login'); // Redirect if token is invalid or missing
  }

  // Optionally, fetch user-specific data here
  // const user = verifyToken(token);

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h1>Ask GPT</h1>
      {/* Client-side interaction component */}
      <LogoutButton />
      <GPTInteraction />
      <UploadSlots/>
    </div>
  );
}
