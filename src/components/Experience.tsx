import { motion } from "motion/react";
import { School, Building2, Briefcase, Download } from "lucide-react";
import { PageTransition } from "./Layout";

export default function Experience() {
  const items = [
    {
      type: "education",
      title: "Tech Business Management",
      organization: "Masters' Union",
      period: "2025 — 2029",
      icon: <School className="size-5" />,
      highlights: [
        "Pursuing a specialized curriculum at the intersection of technology and business leadership.",
        "Engaging in industry-led projects and hands-on business simulations.",
        "Focusing on venture capital, product management, and data-driven decision making.",
      ],
      isCurrent: true,
    },
    {
      type: "education",
      title: "BBA in Digital Business & Entrepreneurship",
      organization: "IIM Bangalore",
      period: "2024 — Present",
      icon: <School className="size-5" />,
      highlights: [
        "Concurrent studies focusing on advanced management frameworks and strategic innovation.",
        "Participating in cross-functional academic projects with a focus on global market dynamics.",
        "Selected for specialized seminars in corporate strategy and digital transformation.",
      ],
      isCurrent: true,
    },
    {
      type: "experience",
      title: "Strategic Intern",
      organization: "Tech Innovation Lab",
      period: "2023 — 2024",
      icon: <Briefcase className="size-5" />,
      highlights: [
        "Assisted in market research for emerging technologies in the fintech sector.",
        "Developed data visualization dashboards to track project milestones and KPIs.",
        "Collaborated with cross-functional teams to streamline internal communication processes.",
      ],
    },
  ];

  return (
    <PageTransition>
      <main className="w-full max-w-[960px] mx-auto px-6 lg:px-10 py-16 md:py-24 mt-16">
        <div className="mb-16">
          <h1 className="font-serif text-4xl md:text-5xl font-semibold text-primary mb-4 tracking-tight">Experience & Education</h1>
          <p className="text-lg text-text-main max-w-2xl leading-relaxed">
            A chronological overview of academic rigor and professional execution, highlighting strategic leadership and analytical problem-solving.
          </p>
        </div>

        <div className="relative pl-8 md:pl-12 timeline-line">
          {items.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative mb-16 last:mb-0 group"
            >
              {/* Node */}
              <div className="absolute -left-12 md:-left-16 top-6 w-12 h-12 flex items-center justify-center bg-background-light z-10">
                <div className={`w-4 h-4 rounded-full border-[3px] transition-all duration-300 ${
                  item.isCurrent ? "border-primary bg-white scale-125" : "border-muted bg-white group-hover:border-primary"
                }`} />
              </div>

              {/* Content Card */}
              <div className="bg-white border border-border-light rounded p-8 shadow-sharp hover:shadow-sharp-hover hover:border-accent transition-all">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6 gap-4">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-primary mb-1">{item.title}</h3>
                    <div className="flex items-center gap-2 text-sm font-bold text-muted uppercase tracking-wider">
                      {item.icon}
                      <span>{item.organization}</span>
                    </div>
                  </div>
                  <div className="inline-flex items-center px-3 py-1 bg-background-light text-primary text-sm font-semibold rounded border border-border-light whitespace-nowrap">
                    {item.period}
                  </div>
                </div>
                <ul className="space-y-3 text-text-main leading-relaxed">
                  {item.highlights.map((highlight, hIndex) => (
                    <li key={hIndex} className="flex gap-3">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <button className="bg-primary hover:bg-accent text-white font-semibold py-4 px-8 rounded flex items-center gap-3 transition-all shadow-md hover:-translate-y-1">
            <Download className="size-5" />
            <span>Download Full CV (PDF)</span>
          </button>
        </div>
      </main>
    </PageTransition>
  );
}
