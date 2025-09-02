import { Code2, Wrench, GitBranch, Briefcase } from "lucide-react";
import { motion } from "framer-motion";

const SkillCard = ({ icon: Icon, title, skills }) => (
  <motion.div whileHover={{ y: -10, scale: 1.02 }} transition={{ type: "spring", stiffness: 250 }} className="bg-white shadow rounded-2xl p-8">
    <div className="bg-pink-200 w-14 h-14 flex items-center justify-center rounded-full mb-4"><Icon className="text-pink-600"/></div>
    <h3 className="text-lg font-bold mb-4">{title}</h3>
    <div className="flex flex-wrap gap-2">
      {skills.map((s) => (
        <motion.span key={s} whileHover={{ scale: 1.08 }} transition={{ type: "spring", stiffness: 300 }}
          className="px-3 py-1 text-sm bg-gray-100 rounded-full cursor-pointer">{s}</motion.span>
      ))}
    </div>
  </motion.div>
);

export default function Skills(){
  return (
    <section id="skills" className="py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold text-pink-500 mb-6">Skills & Technologies</h2>
        <p className="text-gray-600 mb-12">A diverse toolkit of programming languages, frameworks, and tools</p>
        <div className="grid md:grid-cols-4 gap-6">
          <SkillCard icon={Code2} title="Languages" skills={["JavaScript","HTML/CSS","Java","SQL","Swift"]}/>
          <SkillCard icon={Wrench} title="Frameworks" skills={["Pandas","Node.js","SQL"]}/>
          <SkillCard icon={GitBranch} title="Developer Tools" skills={["Git","XCode","Figma"]}/>
          <SkillCard icon={Briefcase} title="Project Management" skills={["Jira"]}/>
        </div>
      </div>
    </section>
  );
}
