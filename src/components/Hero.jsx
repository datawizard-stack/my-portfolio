import React from "react";
import profilePic from "../assets/profile.jpg";

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex flex-col items-center
     justify-center text-center p-4 bg-gray-400">
      <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
        My name is Ahmed Shafique
      </h1>

      <img
        src={profilePic}
        alt="Ahmed Shafique"
        className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover mb-6 shadow-lg"
      />

      <h2 className="text-2xl md:text-3xl font-semibold text-gray-800">
        I am a Full Stack Developer
      </h2>
    </section>
  );
}
