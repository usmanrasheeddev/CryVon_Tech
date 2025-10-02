// app/components/Header.js
import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full glass border-b border-slate-800/60 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left side content (Logo or navigation can go here) */}

          {/* Right side button */}
          <div className="hidden md:flex items-center ml-4">
            <Link 
              href="/online-coaching" 
              className="px-4 py-2 rounded-2xl bg-emerald-500/90 text-slate-900 font-semibold hover:scale-105 transition-transform"
            >
              Enroll Now
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
