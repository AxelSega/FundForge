import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FC]">
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 pt-32 pb-20">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-[#C9A84C]/10 text-[#C9A84C] text-sm font-medium px-4 py-1.5 rounded-full mb-8 uppercase tracking-widest">
            Free · 3 Minutes · No Commitment
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-[#0A1628] leading-tight mb-6">
            Launch your Malta fund<br />
            <span className="text-[#C9A84C]">in 10 days.</span>
          </h1>

          <p className="text-xl text-gray-600 mb-4 max-w-2xl mx-auto">
            Answer 7 quick questions. Get your personalized Fund Blueprint — free, in 3 minutes.
          </p>

          <p className="text-base text-gray-500 mb-10 max-w-xl mx-auto">
            Used by fund managers across Europe and MENA. Powered by Altarius Group — Malta's licensed AIFM and CASP MiCA operator.
          </p>

          <Link
            href="/start"
            className="inline-block bg-[#0A1628] text-white px-10 py-4 rounded-xl text-lg font-semibold hover:bg-[#0A1628]/90 transition-colors shadow-lg"
          >
            Start my free diagnostic →
          </Link>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mt-14 text-[#1A2236]">
            <div className="flex items-center gap-2">
              <span className="text-2xl">⚡</span>
              <span className="font-medium">3-minute diagnostic</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">📄</span>
              <span className="font-medium">Personalized PDF Blueprint</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🇲🇹</span>
              <span className="font-medium">Expert team contacts you within 2 hours</span>
            </div>
          </div>
        </div>

        <div className="mt-16 w-full max-w-2xl mx-auto border-t border-gray-200 pt-8">
          <p className="text-sm text-gray-400 uppercase tracking-widest text-center">
            AIFM Licensed · CASP MiCA Regulated · MFSA Supervised · SEC Registered
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}
