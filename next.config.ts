import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    DATABASE_URL: "postgresql://postgres:Qwopip$$749@localhost:5432/diary_1",
    JWT_SECRET: "your_secret_key"
  }
};

export default nextConfig;
