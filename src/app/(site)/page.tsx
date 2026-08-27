import Hero from "@/components/sections/Hero";
import ClientLogos from "@/components/sections/ClientLogos";
import Features from "@/components/sections/Features";
import Portfolio from "@/components/sections/Portfolio";
import Products from "@/components/sections/Products";
import Testimonials from "@/components/sections/Testimonials";
import Faq from "@/components/sections/Faq";
import BlogTeaser from "@/components/sections/BlogTeaser";

export default function Home() {
  return (
    <>
      <Hero />
      <ClientLogos />
      <Features />
      <Portfolio />
      <Products />
      <Testimonials />
      <Faq />
      <BlogTeaser />
    </>
  );
}
