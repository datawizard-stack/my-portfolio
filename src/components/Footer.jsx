import React from "react";

export default function Footer() {
  return (
    <footer className="py-6 bg-white text-center text-gray-600 border-t">
      &copy; {new Date().getFullYear()} Ahmed Shafique. All rights reserved.
    </footer>
  );
}
