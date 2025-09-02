import React from "react";
import { Mail, Linkedin, Github, Download, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Hero(){
  const [showBitmoji, setShowBitmoji] = React.useState(false);

  return (
    <div className="hero-bg min-h-screen relative">
      {/* animated background dots */}
      <motion.div className="dot w-36 h-36" style={{ top: -120, left: -120, opacity: 0.4 }}
        animate={{ y: [0, -20, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div className="dot w-44 h-44" style={{ bottom: 40, right: -160, opacity: 0.35 }}
        animate={{ y: [0, 20, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div className="dot w-14 h-14" style={{ bottom: 140, left: 12, opacity: 0.9 }}
        animate={{ x: [0, 12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />

      <main id="home" className="relative flex items-center justify-center min-h-screen px-6 pt-28">
        <div className="max-w-4xl w-full text-center">
          {/* Avatar toggles between profile & bitmoji */}
          <motion.div className="relative w-36 h-36 md:w-44 md:h-44 mx-auto rounded-full ring-4 ring-white shadow-xl overflow-hidden cursor-pointer"
            whileTap={{ scale: 0.95 }} onClick={() => setShowBitmoji(!showBitmoji)}>
            <AnimatePresence mode="wait">
              {showBitmoji ? (
                <motion.div key="bit" initial={{ opacity:0, scale:0.8 }} animate={{ opacity:1, scale:1 }} exit={{ opacity:0 }}
                  transition={{ duration: 0.35 }} className="flex flex-col items-center justify-center h-full bg-pink-100">
                  <img src="/bitmoji.png" alt="Bitmoji" className="w-20 h-20 mb-2" />
                  <p className="text-pink-600 font-bold">Yuktika Sood</p>
                </motion.div>
              ) : (
                <motion.img key="prof" src="/profile.jpg" alt="Yuktika Sood" className="w-full h-full object-cover"
                  initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ duration: 0.35 }} />
              )}
            </AnimatePresence>
          </motion.div>

          <h1 className="mt-8 font-poppins font-extrabold text-5xl md:text-7xl text-pink-500">Yuktika Sood</h1>
          <p className="mt-3 text-lg md:text-2xl text-gray-600 font-medium">Aspiring Software Developer</p>
          <p className="mt-4 text-base md:text-lg text-gray-600 max-w-2xl mx-auto">Building efficient, user-friendly solutions with a passion for emerging technologies</p>

          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <a href="mailto:yuktika19@gmail.com" className="inline-flex items-center gap-2 rounded-full bg-white py-2 px-4 text-sm shadow border hover:shadow-md"><Mail size={18}/>yuktika19@gmail.com</a>
            <a href="https://linkedin.com/in/yuktika-sood-988795257" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white py-2 px-4 text-sm shadow border hover:shadow-md"><Linkedin size={18}/>LinkedIn</a>
            <a href="https://github.com/yuktikasood" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white py-2 px-4 text-sm shadow border hover:shadow-md"><Github size={18}/>GitHub</a>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <a href="/resume.pdf" download className="inline-flex items-center gap-2 rounded-full bg-pink-400 hover:bg-pink-500 text-white py-3 px-6"><Download size={18}/>Download Resume</a>
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-white border text-gray-700 py-3 px-6">View My Work<ChevronDown size={18}/></a>
          </div>

          <div className="mt-10 flex justify-center"><ChevronDown className="animate-bounce text-gray-400"/></div>
        </div>
      </main>
    </div>
  );
}
