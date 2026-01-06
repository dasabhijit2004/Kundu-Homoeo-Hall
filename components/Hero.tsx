"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const images = ["/hero1.png", "/hero2.png", "/hero3.png"];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full">
      {/* HERO SLIDER */}
      <section className="relative w-full h-[220px] sm:h-[300px] md:h-[420px] lg:h-[520px] overflow-hidden">
        {images.map((src, index) => (
          <Image
            key={src}
            src={src}
            alt={`Hero image ${index + 1}`}
            fill
            priority={index === 0}
            className={`object-cover transition-opacity duration-1000 ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </section>

      {/* TEXT BELOW IMAGE */}
      <section className="max-w-7xl mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
          WELCOME TO KUNDU HOMOEO HALL
        </h1>
        <p className="mt-3 text-base sm:text-lg font-medium text-gray-600">
          We are always there to serve you...
        </p>
      </section>
    </div>
  );
};

export default Hero;
