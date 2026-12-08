import Link from "next/link";
import { ArrowLeft, Mail, Building2 } from "lucide-react";
import { PlacePathLogo } from "@/components/ui/PlacePathLogo";

export default function ContactPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col px-4 py-14 sm:px-6">
      <div className="mb-8 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#24D8FF] hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to PlacePath
        </Link>
        <PlacePathLogo size={28} />
      </div>

      <div className="glass-panel rounded-2xl p-8">
        <span className="rounded-full border border-[#258BFF]/35 bg-[#258BFF]/10 px-3 py-1 text-xs font-semibold text-[#24D8FF]">
          Draft Contact Page — Preview Phase
        </span>
        <h1 className="mt-4 text-3xl font-bold text-white">Contact PlacePath</h1>
        <p className="mt-3 text-sm leading-relaxed text-[#AAB6D3]">
          Interested in piloting PlacePath for your campus placement cell or
          student community? Reach out using the draft channels below.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#05091F]/75 p-4">
            <Mail className="h-5 w-5 text-[#24D8FF]" aria-hidden="true" />
            <h2 className="mt-2 text-sm font-semibold text-white">
              Campus Partnerships (Draft)
            </h2>
            <p className="mt-1 text-xs text-[#AAB6D3]">
              partnerships@placepath.example
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#05091F]/75 p-4">
            <Building2 className="h-5 w-5 text-[#A855F7]" aria-hidden="true" />
            <h2 className="mt-2 text-sm font-semibold text-white">
              Student Community (Draft)
            </h2>
            <p className="mt-1 text-xs text-[#AAB6D3]">
              campus@placepath.example
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
