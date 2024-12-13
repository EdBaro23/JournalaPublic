"use client"; // Mark this as a client-side component

export default function LogoutButton() {
  const handleLogout = async () => {
    try {
      const res = await fetch("/api/auth/logout", {
        method: "POST",
      });

      if (res.ok) {
        window.location.href = "/login"; // Redirect to login
      } else {
        alert("Failed to log out");
      }
    } catch (error) {
      console.error("Error during logout:", error);
      alert("An error occurred during logout.");
    }
  };

  return (
    <button onClick={handleLogout} style={{ padding: "10px 20px" }}>
      Logout
    </button>
  );
}
