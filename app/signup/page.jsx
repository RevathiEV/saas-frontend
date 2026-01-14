"use client";

import { useRouter } from "next/navigation";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { signup } from "@/lib/auth";
import Link from "next/link";

export default function Signup() {
  const router = useRouter();

  function submit(e) {
    e.preventDefault();
    signup();
    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <form
        onSubmit={submit}
        className="w-full max-w-sm border p-8 rounded-xl space-y-4"
      >
        <h1 className="text-2xl font-semibold">Create an account</h1>

        <Input placeholder="Name" required />
        <Input placeholder="Email" required />
        <Input placeholder="Password" type="password" required />

        <Button className="w-full">Sign up</Button>

        <p className="text-sm text-gray-600 text-center">
          Already have an account?{" "}
          <Link href="/login" className="underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
