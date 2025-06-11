export default function Experience() {
  const work = [
    {
      title: "Freelance Front-End Developer",
      company: "Self-Employed",
      period: "2025",
      description: `Worked with small businesses to design fast, responsive UIs and deliver clean code.`,
      stack: "React • Next.js • TailwindCSS",
    },
    {
      title: "ArtDrop",
      company: "Side Project",
      period: "2025",
      description: `...`,
      stack: "Next.js • ArtDB",
      url: "https://github.com/parikshit-sh/crypto-coin-tracker",
    },
    {
      title: "Personal Blog",
      company: "Side Project",
      period: "2024",
      description: `Markdown blog to write thoughts and code notes. SEO optimized with dark mode.`,
      stack: "Next.js • MDX • TailwindCSS",
      url: "https://parikshitblog.vercel.app/",
    },
  ];

  return (
    <section className="py-6">
      <h2 className="text-md mb-6">Experience</h2>
      <div className="flex flex-col gap-8">
        {work.map(({ title, company, period, description, stack, url }) => (
          <div key={title} className="flex flex-col">
            <div className="flex justify-between items-start flex-wrap">
              <h3 className="text-sm font-medium">
                {url ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-cyan-400 transition-colors"
                  >
                    {title}, <span className="opacity-70">{company}</span> ↗
                  </a>
                ) : (
                  <>
                    {title}, <span className="opacity-70">{company}</span>
                  </>
                )}
              </h3>
              <span className="text-sm">{period}</span>
             </div>
            <p className="text-sm  mt-2 opacity-80 max-w-sm">{description}</p>
            <p className="text-sm mt-1 opacity-60">{stack}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
