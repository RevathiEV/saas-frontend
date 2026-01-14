"use client";

import { useRouter } from "next/navigation";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { login } from "@/lib/auth";
import Link from "next/link";

export default function Login() {
  const router = useRouter();

  function submit(e) {
    e.preventDefault();
    login();
    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <form
        onSubmit={submit}
        className="w-full max-w-sm border p-8 rounded-xl space-y-4"
      >
        <h1 className="text-2xl font-semibold">Login</h1>

        <Input placeholder="Email" required />
        <Input placeholder="Password" type="password" required />

        <Button className="w-full">Login</Button>

        <p className="text-sm text-gray-600 text-center">
          Don’t have an account?{" "}
          <Link href="/signup" className="underline">
            Sign up
          </Link>
        </p>
      </form>
    </div>
  );
}
