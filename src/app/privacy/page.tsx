import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PlacePathLogo } from "@/components/ui/PlacePathLogo";

export default function PrivacyPage() {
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
        <span className="rounded-full border border-[#24D8FF]/35 bg-[#24D8FF]/10 px-3 py-1 text-xs font-semibold text-[#24D8FF]">
          Draft Policy — Preview Phase
        </span>
        <h1 className="mt-4 text-3xl font-bold text-white">Privacy Policy</h1>
        <p className="mt-4 text-sm leading-relaxed text-[#AAB6D3]">
          This PlacePath landing page is an interactive frontend preview. No
          personal information, form submissions, or chat transcripts are stored
          or transmitted to any external server in this phase.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#AAB6D3]">
          When live institutional deployments launch, campus placement data and
          interview verification records will be governed by institutional data
          agreements and explicit student consent controls.
        </p>
      </div>
    </main>
  );
}
