export default function Projects() {
  const projects = [
    {
      title: "Crypto Coin Tracker",
      url: "https://github.com/parikshit-sh/crypto-coin-tracker",
      description:
        "Cryptocurrency tracker built using Next.js 14, Tailwind CSS, and the CoinGecko API. It provides real-time updates on cryptocurrency prices, market caps, and other essential metrics. With a minimal interface and responsive design, TokenStats offers a seamless experience for tracking and analyzing crypto assets. ",
      stack: "React · Chart.js · CoinGecko API",
    },
    {
      title: "Personal Blog",
      url: "https://parikshitblog.vercel.app/",
      description:
        "Markdown-based blog for thoughts on web development, programming, and tech trends. Built with Next.js, Astro, and TailwindCSS for a fast, responsive reading experience. Features clean design, dark mode, and easy navigation.",
      stack: "Next.js · MDX · TailwindCSS",
    },
    {
      title: "ArtDrop",
      url: "#",
      description:
        "Daily Curated Art based on your mood & interests. Discover, collect, and share unique artworks from emerging artists around the world. Personalized recommendations and a vibrant community make ArtDrop your go-to platform for art exploration.",
      stack: "Next.js · TailwindCSS",
    },
  ];

  return (
    <section>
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
