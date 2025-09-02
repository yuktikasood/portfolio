import { Mail, Phone, Linkedin, Github } from "lucide-react";

const ContactCard = ({ icon: Icon, title, text, link }) => (
  <div className="bg-white shadow rounded-2xl p-6 text-center">
    <div className="bg-pink-200 w-12 h-12 flex items-center justify-center rounded-full mx-auto mb-4">
      <Icon className="text-pink-600" />
    </div>
    <h3 className="font-semibold">{title}</h3>
    {link ? (
      <a href={link} target="_blank" rel="noreferrer" className="text-gray-700 text-sm">{text}</a>
    ) : (
      <p className="text-gray-700 text-sm">{text}</p>
    )}
  </div>
);

export default function Contact(){
  return (
    <section id="contact" className="py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold text-pink-500 mb-6">Let's Connect</h2>
        <p className="text-gray-600 mb-12">Ready to bring your ideas to life? Let's discuss how we can work together.</p>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <ContactCard icon={Mail} title="Email" text="yuktika19@gmail.com" link="mailto:yuktika19@gmail.com" />
          <ContactCard icon={Phone} title="Phone" text="9875934686" />
          <ContactCard icon={Linkedin} title="LinkedIn" text="Connect with me" link="https://linkedin.com/in/yuktika-sood-988795257" />
          <ContactCard icon={Github} title="GitHub" text="View my code" link="https://github.com/yuktikasood" />
        </div>

        <div className="bg-white shadow rounded-2xl p-8 max-w-3xl mx-auto">
          <h3 className="text-lg font-semibold mb-2">Get In Touch</h3>
          <p className="text-gray-600 mb-6">Looking for internship opportunities or exciting projects? I'd love to hear from you!</p>
          <div className="flex justify-center gap-4">
            <a href="mailto:yuktika19@gmail.com" className="px-6 py-3 bg-pink-400 text-white rounded-full">Send Email</a>
            <a href="https://linkedin.com/in/yuktika-sood-988795257" target="_blank" rel="noreferrer" className="px-6 py-3 border rounded-full">LinkedIn</a>
          </div>
        </div>

        <footer className="mt-12 text-sm text-gray-500">© 2025 Yuktika Sood.</footer>
      </div>
    </section>
  );
}
