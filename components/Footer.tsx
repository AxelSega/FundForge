export default function Footer() {
  return (
    <footer className="bg-[#0A1628] text-white py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <p className="text-gray-400">© {new Date().getFullYear()} Altarius Group. All rights reserved.</p>
        <p className="text-gray-400">AIFM Licensed · CASP MiCA Regulated · MFSA Supervised · SEC Registered</p>
        <div className="flex gap-4 text-gray-400">
          <a href="https://altarius.group" target="_blank" rel="noopener noreferrer" className="hover:text-[#C9A84C] transition-colors">Website</a>
          <a href="mailto:contact@altarius.group" className="hover:text-[#C9A84C] transition-colors">Email</a>
        </div>
      </div>
    </footer>
  )
}
