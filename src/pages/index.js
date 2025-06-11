import Projects from '../components/Projects';
import Hero from '../components/Hero';
import Header from "@/components/Header";
import Experience from "@/components/Experience";
import Footer from '@/components/Footer';




export default function Home() {
  return (
    <div
      className={`items-center justify-items-center 
         min-h-screen p-4 pb-20 gap-1 sm:p-10 w-full 
`}
    >
       
      <Hero />
  
      <div className="px-0 sm:px-12 pt-0 w-full max-w-5xl mx-auto select-none">
        <div className="w-full max-w-xl mx-auto select-none">
           <h1 className="mt-0 ">About</h1>
        {/* Paragraph */}
        <p className="mt-6 text-sm
        w-full sm:max-w-xl leading-relaxed select-text opacity-70 ">
          I’m a front-end developer with hands-on experience building responsive,
          accessible web apps using React.js, Next.js, and TailwindCSS. I focus on delivering
          fast, intuitive user interfaces with clean code and scalable structure.

          Over the past years, I’ve built personal and collaborative projects that improved
          my skills in component-based development, state management, and performance tuning.
          I’m comfortable working with REST APIs, modern JavaScript (ES6+), and Git workflows.

          I’m looking for front-end roles where I can contribute to real products,
          learn from strong teams, and grow into a better developer.
        </p>
          <Projects />
        
          <Experience />
           <Footer />
        </div>
       
      </div>


    </div>
  );
}
