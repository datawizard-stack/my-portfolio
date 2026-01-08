import React, { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-black shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        
        {/* Logo / Name */}
        <h1 className="text-white font-bold text-lg">
          Ahmed Shafique
        </h1>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-6 text-white font-semibold">
          <a href="#hero" className="hover:text-red-500 hover:underline">Home</a>
          <a href="#about" className="hover:text-red-500 hover:underline">About</a>
          <a href="#projects" className="hover:text-red-500 hover:underline">Projects</a>
          <a href="#contact" className="hover:text-red-500 hover:underline">Contact</a>
        </nav>

        {/* Hamburger Button (Mobile) */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1"
        >
          <span className="w-6 h-0.5 bg-white"></span>
          <span className="w-6 h-0.5 bg-white"></span>
          <span className="w-6 h-0.5 bg-white"></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black border-t border-gray-700">
          <nav className="flex flex-col items-center gap-6 py-6 text-white font-semibold">
            <a onClick={() => setOpen(false)} href="#hero" className="hover:text-red-500">Home</a>
            <a onClick={() => setOpen(false)} href="#about" className="hover:text-red-500">About</a>
            <a onClick={() => setOpen(false)} href="#projects" className="hover:text-red-500">Projects</a>
            <a onClick={() => setOpen(false)} href="#contact" className="hover:text-red-500">Contact</a>
          </nav>
        </div>
      )}
    </header>
  );
}
