export default function Projects() {
  const projects = [
    {
      title: "Crypto Coin Tracker",
      url: "https://github.com/parikshit-sh/crypto-coin-tracker",
      description:
        "Real-time dashboard for crypto tracking with filtering and charting.",
      stack: "React · Chart.js · CoinGecko API",
    },
    {
      title: "Personal Blog",
      url: "https://parikshitblog.vercel.app/",
      description:
        "Markdown-based blog for thoughts and code notes. SEO + dark mode support.",
      stack: "Next.js · MDX · TailwindCSS",
    },
    {
      title: "ArtDrop",
      url: "#",
      description:
        "Daily Curated Art based on your mood & interests.",
      stack: "Next.js · TailwindCSS",
    },
  ];

  return (
    <section className="py-12">
      <h2 className="text-md mb-6">
        Projects
      </h2>
      <div className="flex flex-col gap-8">
        {projects.map(({ title, url, description, stack }) => (
          <div key={title} className="flex flex-col">
            <div className="flex justify-between items-start flex-wrap">
              <h3 className="text-sm font-medium">
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-500 transition-colors"
                >
                  {title} ↗
                </a>
              </h3>
            </div>
            <p className="text-sm  mt-2 opacity-80">
              {description}
            </p>
            <p className="text-sm mt-1 opacity-60">
              {stack}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
