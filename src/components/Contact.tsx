import { motion } from "motion/react";
import { Mail, Linkedin, Github, ArrowUpRight, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { PageTransition } from "./Layout";

export default function Contact() {
  const contacts = [
    {
      label: "Email",
      value: "shubh.agrawal_ugtbm2029@mastersunion.org",
      href: "mailto:shubh.agrawal_ugtbm2029@mastersunion.org",
      icon: <Mail className="size-6" />,
    },
    {
      label: "LinkedIn",
      value: "Connect",
      href: "#",
      icon: <Linkedin className="size-6" />,
    },
    {
      label: "GitHub",
      value: "View Projects",
      href: "#",
      icon: <Github className="size-6" />,
    },
  ];

  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col">
        <header className="w-full px-6 md:px-12 py-6 flex items-center border-b border-border-light mt-16">
          <Link to="/" className="flex items-center gap-2 text-text-main hover:text-primary transition-colors group">
            <ArrowLeft className="size-5 transition-transform group-hover:-translate-x-1" />
            <span className="text-sm font-bold tracking-widest uppercase">Back</span>
          </Link>
        </header>

        <main className="flex-1 flex flex-col justify-center items-center px-6 py-20">
          <div className="w-full max-w-[960px] flex flex-col items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-16 text-center"
            >
              <h1 className="font-serif text-primary text-4xl md:text-5xl font-semibold leading-tight tracking-tight">Get in Touch</h1>
              <p className="text-muted mt-6 text-lg max-w-lg mx-auto leading-relaxed">
                Available for executive roles, consulting, and speaking engagements. Reach out through any of the channels below.
              </p>
            </motion.div>

            <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl">
              {contacts.map((contact, index) => (
                <motion.a
                  key={contact.label}
                  href={contact.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col justify-between p-8 rounded border border-border-light bg-white h-[200px] transition-all hover:bg-primary hover:border-primary group shadow-sharp"
                >
                  <div className="flex justify-between items-start w-full">
                    <div className="text-primary flex items-center justify-center rounded bg-primary/5 size-12 group-hover:bg-white/10 group-hover:text-white transition-colors">
                      {contact.icon}
                    </div>
                    <ArrowUpRight className="text-muted group-hover:text-white transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                  <div className="mt-auto">
                    <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-muted mb-2 group-hover:text-white/60 transition-colors">{contact.label}</h2>
                    <p className="text-primary text-xl font-semibold truncate group-hover:text-white transition-colors">{contact.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </main>

        <footer className="w-full bg-primary py-12 px-6 md:px-12">
          <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-white/60 text-sm font-medium">© 2026 Alps. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="text-white/60 hover:text-white transition-colors text-sm font-semibold tracking-wide uppercase">Resume PDF</a>
              <a href="#" className="text-white/60 hover:text-white transition-colors text-sm font-semibold tracking-wide uppercase">Privacy</a>
            </div>
          </div>
        </footer>
      </div>
    </PageTransition>
  );
}
