import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import TemplateSection from "@/components/home/TemplateSection";
import ResumeBuilderDemo from "@/components/home/ResumeBuilderDemo";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <TemplateSection />
      <ResumeBuilderDemo />
      <HowItWorks />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
