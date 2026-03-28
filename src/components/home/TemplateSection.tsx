import Link from "next/link";
import TemplateCard from "./TemplateCard";

const templates = [
  {
    image: "/templates/classic.png",
    name: "Classic Professional",
    description: "Traditional layout with a focus on experience and hierarchy.",
    bestUseCase: "corporate jobs and management roles",
    templateId: "Classic",
  },
  {
    image: "/templates/modern.png",
    name: "Modern Minimal",
    description: "Clean, whitespace-heavy design that highlights key skills.",
    bestUseCase: "tech startups and developers",
    templateId: "Modern",
  },
  {
    image: "/templates/creative.png",
    name: "Creative Designer",
    description: "Bold colors and unique typography for creative industries.",
    bestUseCase: "designers and creative professionals",
    templateId: "Creative",
  },
  {
    image: "/templates/ats.png",
    name: "ATS-Friendly",
    description: "Specifically structured to pass through scanning software.",
    bestUseCase: "Applicant Tracking Systems",
    templateId: "ATS",
  },
];

export default function TemplateSection() {
  return (
    <section className="py-24 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-outfit text-gray-900 dark:text-gray-100 mb-4">
            Choose the Right Resume Template
          </h2>
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Professionally designed templates tailored for different careers and industries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {templates.map((template) => (
            <TemplateCard key={template.name} {...template} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/templates"
            className="inline-flex items-center px-8 py-3 rounded-full bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 font-bold hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors shadow-lg"
          >
            View All Templates
          </Link>
        </div>
      </div>
    </section>
  );
}
