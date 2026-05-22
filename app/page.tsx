import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechSolutions from "@/components/TechSolutions";
import ConsumerBrands from "@/components/ConsumerBrands";
import Distribution from "@/components/Distribution";
import FinancialServices from "@/components/FinancialServices";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Sections */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Technology & Digital Solutions Section */}
        <TechSolutions />

        {/* 3. Consumer Brands Section */}
        <ConsumerBrands />

        {/* 4. Electronics Distribution Section */}
        <Distribution />

        {/* 5. Financial Services Section */}
        <FinancialServices />

        {/* 6. About Credlawn Group */}
        <About />

        {/* 7. Contact Section */}
        <Contact />
      </main>

      {/* 8. Footer */}
      <Footer />
    </div>
  );
}
