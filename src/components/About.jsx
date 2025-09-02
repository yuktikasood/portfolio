import { GraduationCap, Briefcase, Award } from "lucide-react";
import { motion } from "framer-motion";

const Card = ({ icon: Icon, title, children }) => (
  <motion.div whileHover={{ scale: 1.05, boxShadow: "0 8px 30px rgba(0,0,0,0.15)" }} transition={{ type: "spring", stiffness: 300 }}
    className="bg-white shadow rounded-2xl p-8">
    <div className="bg-pink-200 w-14 h-14 flex items-center justify-center rounded-full mx-auto mb-4">
      <Icon className="text-pink-600" />
    </div>
    <h3 className="text-xl font-bold mb-4">{title}</h3>
    {children}
  </motion.div>
);

export default function About(){
  return (
    <section id="about" className="py-20 bg-[#fff7fa]">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold text-pink-500 mb-6">About Me</h2>
        <p className="text-gray-600 max-w-3xl mx-auto mb-12">
          Passionate about building efficient solutions and learning emerging technologies.
          Currently pursuing B.E in Computer Science with hands-on experience in software development.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          <Card icon={GraduationCap} title="Education">
            <p className="text-gray-700"><strong>Chitkara University</strong><br/>B.E Computer Science, CGPA: 8.1 (2022–2026)</p>
            <p className="text-gray-700 mt-3"><strong>DAV Public School</strong><br/>Secondary Education, 80% (2020–2022)</p>
          </Card>
          <Card icon={Briefcase} title="Experience">
            <p className="text-gray-700">iOS Intern @Infosys (Feb 2025)<br/>Hospital Management System iOS development</p>
            <ul className="text-gray-600 text-sm mt-3 space-y-1 text-left">
              <li>• Agile workflows in Jira</li>
              <li>• Key features development</li>
              <li>• Project optimization</li>
            </ul>
          </Card>
          <Card icon={Award} title="Certificates">
            <p className="text-gray-700">Generative AI by Google Cloud</p>
            <p className="text-gray-700">IBM Machine Learning</p>
            <p className="text-gray-700">Management for Global Competitive Advantage</p>
          </Card>
        </div>
      </div>
    </section>
  );
}
