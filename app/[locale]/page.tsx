import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Categories from '@/components/Categories';
import WhyChooseUs from '@/components/WhyChooseUs';
import Statistics from '@/components/Statistics';
import FeaturedChefs from '@/components/FeaturedChefs';
import HowItWorks from '@/components/HowItWorks';
import Testimonials from '@/components/Testimonials';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-warm-charcoal selection:bg-rich-orange selection:text-white">
      <Navbar />
      <Hero />
      <Categories />
      <WhyChooseUs />
      <Statistics />
      <FeaturedChefs />
      <HowItWorks />
      <Testimonials />
      <CTASection />
      <Footer />
    </main>
  );
}
