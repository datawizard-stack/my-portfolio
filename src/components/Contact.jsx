import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 bg-gray-50">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6 text-gray-900">Contact Me</h2>
        <p className="text-gray-700 text-lg mb-6">
          You can reach me at <a href="mailto:ahmedmalikshafique@gmail.com"
           className="text-blue-500 hover:underline">ahmedmalikshafique@gmail.com</a>
        </p>
        <form className="flex flex-col gap-4">
          <input type="text" placeholder="Name" className="p-3 border rounded-md" />
          <input type="email" placeholder="Email" className="p-3 border rounded-md" />
          <textarea placeholder="Message" className="p-3 border rounded-md"></textarea>
          <button type="submit" className="bg-blue-500 text-white p-3 rounded-md hover:bg-blue-600 transition">Send Message</button>
        </form>
      </div>
    </section>
  );
}
