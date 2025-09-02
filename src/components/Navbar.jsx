import React from "react";

export default function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mt-6 flex items-center justify-between rounded-2xl bg-white/70 backdrop-blur py-4 px-5 shadow-sm border border-white/60">
          <div className="font-poppins font-extrabold text-xl text-pink-500">YS</div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-gray-700">
            {["Home","About","Skills","Projects","Contact"].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-pink-500 transition-colors">
                {item}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
