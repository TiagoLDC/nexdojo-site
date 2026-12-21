import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Modalities from './sections/Modalities';
import Pains from './sections/Pains';
import Features from './sections/Features';
import Turnstile from './sections/Turnstile';
import Portal from './sections/Portal';
import Highlights from './sections/Highlights';
import HowItWorks from './sections/HowItWorks';
import Faq from './sections/Faq';
import FinalCta from './sections/FinalCta';
import Footer from './sections/Footer';
import WhatsAppIcon from './components/WhatsAppIcon';
import { whatsappUrl } from './config';

export default function App() {
  const wa = whatsappUrl();

  return (
    <div className="site-bg min-h-screen relative">
      <div className="grain" />
      <Navbar />
      <main>
        <Hero />
        <Modalities />
        <Pains />
        <Features />
        <Turnstile />
        <Portal />
        <Highlights />
        <HowItWorks />
        <Faq />
        <FinalCta />
      </main>
      <Footer />

      {wa && (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar no WhatsApp"
          className="fixed bottom-5 right-5 z-50 grid place-items-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_rgba(37,211,102,.4)] hover:scale-105 transition-transform"
        >
          <WhatsAppIcon size={28} />
        </a>
      )}
    </div>
  );
}
