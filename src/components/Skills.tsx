import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { PageTransition } from "./Layout";

export default function Skills() {
  const competencies = [
    "Strategic Management",
    "Financial Modeling",
    "Data Analytics",
    "Market Entry Strategy",
    "Corporate Finance",
    "Operations Management",
    "Leadership",
    "Digital Transformation",
  ];

  const projects = [
    {
      category: "Strategy",
      title: "Market Expansion Strategy",
      description: "A comprehensive analysis of entering the Southeast Asian market for a major FMCG client, including regulatory hurdles and competitor mapping.",
    },
    {
      category: "Operations",
      title: "Supply Chain Optimization",
      description: "Leveraging predictive analytics and lean principles to model a reduction in inventory holding costs by 15% across regional distribution centers.",
    },
    {
      category: "Finance",
      title: "M&A Due Diligence",
      description: "Financial modeling, valuation methodologies (DCF & Comps), and risk assessment for a proposed mid-market technology acquisition.",
    },
  ];

  return (
    <PageTransition>
      <main className="w-full max-w-[1200px] mx-auto px-6 md:px-12 py-16 md:py-24 mt-16">
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <Sparkles className="text-accent size-6" />
            <h1 className="font-serif text-3xl md:text-4xl font-semibold text-primary tracking-tight">Core Competencies</h1>
          </div>
          <div className="flex gap-3 flex-wrap">
            {competencies.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="flex h-10 items-center justify-center rounded border border-border-light bg-white px-6 hover:border-accent hover:text-accent transition-all cursor-default font-medium text-sm shadow-sm"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-primary tracking-tight mb-12">Applied Coursework & Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.article 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col justify-between bg-white border border-border-light rounded p-8 shadow-sharp hover:shadow-sharp-hover hover:border-accent transition-all group cursor-pointer"
              >
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted mb-4">{project.category}</div>
                  <h3 className="font-serif text-2xl font-semibold text-primary mb-4 leading-snug group-hover:text-accent transition-colors">{project.title}</h3>
                  <p className="text-text-main/80 text-[15px] leading-relaxed">
                    {project.description}
                  </p>
                </div>
                <div className="mt-8 flex items-center text-accent text-sm font-bold gap-2">
                  <span>Read More</span>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
