import LeadForm from '@/components/LeadForm'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FC]">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center px-6 pt-24 pb-16">
        <div className="max-w-md mx-auto text-center mb-10">
          <div className="text-5xl mb-4">📬</div>
          <h1 className="text-4xl font-bold text-[#0A1628] mb-3">Almost there.</h1>
          <p className="text-gray-500 text-lg">
            Enter your details to receive your personalized Fund Blueprint. Our team will reach out within 2 hours.
          </p>
        </div>
        <LeadForm />
      </main>
      <Footer />
    </div>
  )
}
