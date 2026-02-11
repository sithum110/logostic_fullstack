import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Features from "@/components/sections/Features";
import HomeNews from "@/components/sections/HomeNews";
import QuoteForm from "@/components/sections/QuoteForm";
import Testimonials from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Features />
      <HomeNews />
      <QuoteForm />
      <Testimonials />
    </>
  );
}
