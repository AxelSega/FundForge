import FileUploader from '@/components/FileUploader'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function UploadPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FC]">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center px-6 pt-24 pb-16">
        <div className="max-w-xl mx-auto text-center mb-10">
          <div className="text-5xl mb-4">📎</div>
          <h1 className="text-4xl font-bold text-[#0A1628] mb-4">Upload your Pitch Deck</h1>
          <p className="text-gray-500 text-lg">
            Drop your PDF or PPTX below. Our AI will read it and generate your personalized Fund Blueprint in ~15 seconds.
          </p>
          <p className="text-sm text-gray-400 mt-2">Max 20MB · PDF or PPTX</p>
        </div>
        <FileUploader />
      </main>
      <Footer />
    </div>
  )
}
