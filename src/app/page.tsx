"use client";
import React from "react";
import Image from "next/image";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col bg-green-100">
      
      <div className="w-full h-72 relative">
        <Image
          src="/bbb.jfif"
          alt="Hero"
          fill
          className="object-cover"
        />
      </div>

      
      <div className="flex-1 flex flex-col items-center justify-center text-center mt-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-3">Fresh Image First Design</h1>
        <p className="text-gray-600 max-w-xl">
          This is a new and simple layout where the hero image comes first and the text section
          follows. Perfect for landing pages or simple portfolios.
        </p>

         <div className="w-full h-72 relative mt-15">
        <Image
          src="/ccc.jfif"
          alt="Hero"
          fill
          className="object-cover"
        />
       
      </div>
      </div>
    </div>
  );
};

export default Home;
