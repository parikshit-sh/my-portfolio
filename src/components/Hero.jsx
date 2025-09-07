import Image from "next/image";
import { Mail, FileText } from "lucide-react";
import Header from "@/components/Header";
const Hero = () => {
  return (
   <section className="flex flex-col justify-start
    bg-transparent px-4 sm:px-8 py-8 sm:pt-12 w-full max-w-5xl mx-auto">

      <div className="w-full max-w-xl mx-auto select-none">

        {/* Top Row: Image + Intro Text */}
        <div className="flex flex-row items-center justify-start sm:gap-8 gap-3 ">
          {/* Image on the Left */}
          <div className="shrink-0 w-[25%] h-[25%] sm:w-[100px]
           sm:h-[100px] md:w-[120px] md:h-[120px] overflow-hidden rounded-full">
            <Image
              src="/portrait.jpg"
              alt="portrait"
              width={140}
              height={140}
              className="object-cover w-full h-full
              hover:scale-105 transition duration-300 ease-in-out will-change-transform"
              priority
            />
          </div>

          {/* Text on the Right */}
          <div>
            <h1 className="text-2xl sm:text-4xl tracking-tight">
              Parikshit Sharma
            </h1>

            <h2 className="text-sm sm:text-sm mt-1 opacity-80">
              Front End Developer <br/><span className="">Based in Singapore</span>
            </h2>
            <Header />
          </div>
          
        </div>
       

      
      </div>
     
    </section>
  );
};

export default Hero;
