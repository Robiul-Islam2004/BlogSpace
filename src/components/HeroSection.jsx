import React from "react";
import { FaArrowRight } from "react-icons/fa6";

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-[#164e63] to-[#10b981] text-white overflow-hidden py-8 md:py-0 md:min-h-[500px] lg:min-h-[700px] flex items-center">

      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-24 h-24 bg-white/10 rounded-full animate-float"></div>
        <div className="absolute top-1/3 right-20 w-16 h-16 bg-white/10 rounded-full animate-float" style={{ animationDelay: "1s" }}></div>
        <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-white/10 rounded-full animate-float" style={{ animationDelay: "2s" }}></div>
        <div className="absolute bottom-32 right-1/3 w-28 h-28 bg-white/10 rounded-full animate-float" style={{ animationDelay: "0.5s" }}></div>
      </div>

      <div className="container relative z-10 grid grid-cols-1 md:grid-cols-2 items-center gap-8">
        <div className="text-center md:text-left order-2 md:order-1">
          <h1 className="font-JosefinSans text-[25px] sm:text-3xl md:text-4xl xl:text-5xl font-extrabold mb-2 md:mb-4 lg:mb-6 leading-tight">
            Welcome to{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-500">
              BlogSpace
            </span>
          </h1>
          <h4 className="text-lg mb-8 text-white/90 text-base md:text-lg">
            Explore insightful articles, latest news, and creative ideas from a community of passionate writers.
          </h4>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="group flex justify-center items-center gap-2 px-6 py-2 font-semibold rounded-lg bg-white text-[#164e63] hover:shadow-lg transition-all duration-300">
              Start Reading <FaArrowRight className="transition-transform group-hover:translate-x-2" />
            </button>

            <button className="px-6 py-2 font-semibold rounded-lg border-2 border-white text-white hover:bg-white hover:text-[#164e63] transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>
        <div className="flex justify-center order-1 md:order-2 lg:justify-end">
          <div className="w-80 h-80 bg-white/10 rounded-xl animate-float"></div>
        </div>
      </div>

    </section>
  );
};

export default HeroSection;
