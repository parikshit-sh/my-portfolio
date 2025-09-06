import { ArrowUpRight } from "@deemlol/next-icons";

export default function Experience() {
  const work = [
    {
      title: "Junior Frontend Developer",
      company: "Pivetra",
      period: "Sep 2024 - present",
      description: `Promoted to full-time Junior Frontend Developer role. Building and maintaining responsive, accessible web applications. Leading code optimization initiatives and implementing best practices to improve site performance and user experience.`,
      stack: "React • Redux • Next.js • Tailwind",
      url: "https://pivetra.com/",
    },
    {
      title: "Frontend Developer Intern",
      company: "Pivetra",
      period: "Jun - Aug 2024",
      description: `Developed interactive web components and assisted with frontend feature implementation. Gained hands-on experience with modern React ecosystem and collaborative development workflows.`,
      stack: "React • Redux • Next.js • Tailwind",
      url: "https://pivetra.com/",
    },
    {
      title: "Frontend Developer",
      company: "Freelance",
      period: "2023 - 2024",
      description: `Collaborated with small businesses to design and develop fast, responsive user interfaces, delivering clean, maintainable code that met client specifications and business requirements.`,
      stack: "React • ArtDB",
      url: "https://github.com/parikshit-sh/crypto-coin-tracker",
    }
  ];

  return (
    <section className="py-10">
      <h2 className="text-md mb-6">Experience</h2>
      <div className="flex flex-col gap-8">
        {work.map(({ title, company, period, description, stack, url }) => (
          <div key={`${title}-${company}-${period}`} className="flex flex-col sm:grid sm:grid-cols-[120px_1fr] gap-2 sm:gap-6 sm:items-start">
            <span className="text-sm opacity-60">{period}</span>
            <div className="flex flex-col">
              <h3 className="text-sm font-medium">
                {url ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline transition-colors"
                  >
                    {title} – <span className="">{company}</span>{" "}
                    <ArrowUpRight size={15} className="inline" />
                  </a>
                ) : (
                  <>
                    {title} – <span className="">{company}</span>
                  </>
                )}
              </h3>
              <p className="text-sm mt-3 opacity-70 max-w-sm">{description}</p>
              <p className="text-sm mt-3 opacity-60">{stack}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}