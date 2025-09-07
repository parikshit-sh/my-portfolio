import React from 'react'

const Stack = () => {
  const technologies = [
    {
      id: 'frontend', // Added unique identifier
      items: [
        { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
        { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
        {name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
        { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
        { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
        { name: "Redux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg" },
         { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
      ]
    },
  ];

  return (
    <section className="py-10">
      <h2 className="text-md mb-6">Tech Stack</h2>
      <div className="flex flex-col gap-6">
        {technologies.map(({ id, items }) => (
          <div 
            key={id} 
            className="flex flex-row sm:grid sm:grid-row-[120px_1fr] gap-2 sm:gap-6 sm:items-start"
          >
            <div className="flex flex-wrap gap-4">
              {items.map((tech) => (
                <div 
                  key={tech.name} 
                  className="flex flex-col items-center gap-2 p-2 
                  rounded-lg"
                  title={tech.name}
                >
                  <img 
                    src={tech.icon} 
                    alt={tech.name}
                    className="w-8 h-8 object-contain"
                  />
                  <span className="text-xs opacity-60 group-hover:opacity-80 transition-opacity">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Stack