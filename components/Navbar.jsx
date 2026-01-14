import Link from "next/link";
import Button from "@/components/ui/Button";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0b0b0f]/80 backdrop-blur border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <span className="font-semibold text-lg text-white">SaaS</span>

        <div className="flex gap-3">
          <Link href="/login">
            <Button
              variant="secondary"
              className="border-white/20 text-white hover:bg-white/10"
            >
              Login
            </Button>
          </Link>
          <Link href="/signup">
            <Button className="bg-gradient-to-r from-purple-500 to-pink-500">
              Sign up
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
