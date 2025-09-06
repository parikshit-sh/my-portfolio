import Projects from '../components/Projects';
import Hero from '../components/Hero';
import Header from "@/components/Header";
import Experience from "@/components/Experience";
import Footer from '@/components/Footer';
import Stack from '@/components/Stack';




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
        <p className="mt-1 text-sm
        w-full sm:max-w-lg leading-relaxed select-text opacity-70 ">
          I'm Parik. I enjoy building dynamic, user-friendly web applications with a focus on
          clean, maintainable code. Through hands-on experience and continuous learning, I aim to create seamless digital experiences that
          engage users and drive results.
        </p>
         
        
          <Experience />
           <Projects />
           <Stack />
           <Footer />
        </div>
       
      </div>


    </div>
  );
}
