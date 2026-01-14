import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Button from "@/components/ui/Button";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="bg-[#0b0b0f] text-white overflow-x-hidden">
        {/* HERO */}
        <section className="pt-32 pb-40 relative">
          {/* Glow */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-r from-purple-500/30 to-pink-500/30 blur-[160px]" />
          </div>

          <div className="max-w-7xl mx-auto px-6 text-center">
            <h1 className="text-[44px] md:text-[64px] font-semibold leading-tight mb-6">
              Beautiful Landing Page <br />
              Design for You
            </h1>

            <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
              Build modern SaaS products faster with a clean dashboard,
              reusable components, and intuitive user management.
            </p>

            <div className="flex justify-center gap-4">
              <Link href="/signup">
                <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90">
                  Get Started
                </Button>
              </Link>

              <Link href="/login">
                <Button
                  variant="secondary"
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  Login
                </Button>
              </Link>
            </div>

            {/* Preview Card */}
            <div className="mt-20 flex justify-center">
              <div className="w-full max-w-4xl rounded-2xl border border-white/10 bg-[#111118] p-6">
                <div className="h-64 rounded-xl bg-gradient-to-br from-[#1a1a25] to-[#0f0f18] flex items-center justify-center text-gray-500">
                  Dashboard Preview
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="py-40">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-semibold text-center mb-20">
              Feature Boxes
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Feature title="User Dashboard" />
              <Feature title="Analytics & Reports" />
              <Feature title="Secure Authentication" />
              <Feature title="Search & Filters" />
              <Feature title="Responsive Design" />
              <Feature title="Fast Performance" />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-40">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 p-[1px]">
              <div className="rounded-2xl bg-[#0b0b0f] p-16">
                <h2 className="text-4xl font-semibold mb-6">
                  Ready to build your SaaS?
                </h2>
                <p className="text-gray-400 mb-10">
                  Get started today and manage users with ease.
                </p>
                <Link href="/signup">
                  <Button className="bg-gradient-to-r from-purple-500 to-pink-500">
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function Feature({ title }) {
  return (
    <div className="p-8 rounded-xl border border-white/10 bg-[#111118] hover:border-purple-500/40 transition">
      <div className="h-10 w-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 mb-4" />
      <h3 className="text-lg font-medium mb-2">{title}</h3>
      <p className="text-sm text-gray-400">
        Clean and modern SaaS feature with scalable architecture.
      </p>
    </div>
  );
}
