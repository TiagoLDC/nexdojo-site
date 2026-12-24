import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Modalities from './sections/Modalities';
import Pains from './sections/Pains';
import Showcase from './sections/Showcase';
import Features from './sections/Features';
import Turnstile from './sections/Turnstile';
import Portal from './sections/Portal';
import Highlights from './sections/Highlights';
import Evolution from './sections/Evolution';
import HowItWorks from './sections/HowItWorks';
import Faq from './sections/Faq';
import FinalCta from './sections/FinalCta';
import Footer from './sections/Footer';
import FloatingLayer from './components/FloatingLayer';
import { useDocumentMeta, useI18n } from './i18n/I18nProvider';

export default function App() {
  const { t } = useI18n();
  useDocumentMeta(t.meta.title, t.meta.description);

  return (
    <div className="site-bg min-h-screen relative">
      <div className="grain" />
      <Navbar />
      <main>
        <Hero />
        <Modalities />
        <Pains />
        <Showcase />
        <Features />
        <Turnstile />
        <Portal />
        <Highlights />
        <Evolution />
        <HowItWorks />
        <Faq />
        <FinalCta />
      </main>
      <Footer />

      <FloatingLayer />
    </div>
  );
}
