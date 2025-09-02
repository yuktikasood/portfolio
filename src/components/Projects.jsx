import { Heart, Briefcase } from "lucide-react";
import { motion } from "framer-motion";

const ProjectCard = ({ icon: Icon, title, status, description, features, technologies, actions }) => (
  <motion.div whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 250 }} className="bg-white shadow rounded-2xl p-8 text-left">
    <div className="flex items-center gap-3 mb-4">
      <div className="bg-pink-200 w-12 h-12 flex items-center justify-center rounded-full"><Icon className="text-pink-600"/></div>
      <h3 className="text-xl font-bold">{title}</h3>
      <span className="ml-auto text-xs bg-gray-100 rounded-full px-2 py-0.5">{status}</span>
    </div>
    <p className="text-gray-600 mb-4">{description}</p>
    <h4 className="font-semibold mb-2">Key Features:</h4>
    <ul className="text-gray-600 text-sm mb-4 list-disc pl-5">
      {features.map((f) => <li key={f}>{f}</li>)}
    </ul>
    <h4 className="font-semibold mb-2">Technologies:</h4>
    <div className="flex flex-wrap gap-2 mb-4">{technologies.map((t) => <span key={t} className="px-3 py-1 text-sm bg-gray-100 rounded-full">{t}</span>)}</div>
    <div className="flex gap-3">{actions}</div>
  </motion.div>
);

export default function Projects(){
  return (
    <section id="projects" className="py-20 bg-[#fff7fa]">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold text-pink-500 mb-6">Featured Projects</h2>
        <p className="text-gray-600 mb-12">Showcasing innovative solutions built with modern technologies</p>
        <div className="grid md:grid-cols-2 gap-8">
          <ProjectCard
            icon={Heart}
            title="LeafRX - Plant Care App"
            status="Live App"
            description="A smart plant care app with AI-powered plant identification and personalized care schedules."
            features={[
              "Plant Identification using camera",
              "AI-powered care tips and growth insights",
              "My Plants: Manage with stage-based tasks and weekly schedules",
              "Growth-specific care plans"
            ]}
            technologies={["Swift","iOS","Core Data","AI/ML"]}
            actions={[
              <a key="view" href="#" className="px-4 py-2 bg-pink-400 text-white rounded-full text-sm">View App</a>,
              <a key="code" href="https://github.com/yuktikasood" target="_blank" rel="noreferrer" className="px-4 py-2 border rounded-full text-sm">Code</a>
            ]}
          />
          <ProjectCard
            icon={Briefcase}
            title="Hospital Management System"
            status="In Development"
            description="Comprehensive iOS app to streamline hospital operations with multi-role access and appointment management."
            features={[
              "Multi-role access system (Admin, Doctor, Patient)",
              "Appointment scheduling and management",
              "Medical records management",
              "Admin Dashboard for details and finance"
            ]}
            technologies={["Swift","iOS","Agile","Jira"]}
            actions={[
              <a key="code2" href="https://github.com/yuktikasood" target="_blank" rel="noreferrer" className="px-4 py-2 border rounded-full text-sm">Code</a>
            ]}
          />
        </div>

        <div className="mt-12">
          <a href="https://github.com/yuktikasood" target="_blank" rel="noreferrer" className="px-6 py-3 bg-pink-400 text-white rounded-full font-medium">View All Projects on GitHub</a>
        </div>
      </div>
    </section>
  );
}
