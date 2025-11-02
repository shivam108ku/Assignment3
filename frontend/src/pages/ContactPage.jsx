import Navbar from '../components/Navbar';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="section bg-gradient-to-r from-slate-50 to-blue-50">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Let's Secure Your Business
            </h1>
            <p className="text-lg text-gray-600">
              Have questions? Fill out the form and our team will get back to you within 24 hours.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
