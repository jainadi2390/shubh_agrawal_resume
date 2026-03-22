import { motion } from "motion/react";
import { Download, Mail, Target, TrendingUp } from "lucide-react";
import { PageTransition } from "./Layout";

export default function Overview() {
  return (
    <PageTransition>
      <main className="w-full max-w-[1200px] mx-auto px-6 md:px-12 py-12 md:py-24 mt-16">
        <div className="flex flex-col md:flex-row gap-12 md:gap-20">
          {/* Left Column: Bio & CTAs */}
          <div className="w-full md:w-[40%] md:sticky md:top-32 self-start flex flex-col gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-4"
            >
              <p className="text-sm font-bold tracking-[0.1em] text-accent uppercase">Executive Portfolio</p>
              <h1 className="text-4xl md:text-[56px] font-serif font-semibold text-primary leading-[1.1] tracking-tight">
                Shubh Agrawal. Tech & Business, MU & IIMB.
              </h1>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <button className="flex items-center justify-center gap-2 h-12 px-6 bg-primary text-white rounded font-semibold text-sm transition-all hover:bg-accent hover:-translate-y-0.5 shadow-sm hover:shadow-md">
                <Download className="size-4" />
                <span>View Resume</span>
              </button>
              <button className="flex items-center justify-center gap-2 h-12 px-6 bg-transparent text-primary border-2 border-primary rounded font-semibold text-sm transition-all hover:bg-primary/5 hover:-translate-y-0.5">
                <Mail className="size-4" />
                <span>Contact</span>
              </button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-2 gap-6 pt-8 border-t border-border-light mt-4"
            >
              <div>
                <p className="text-3xl font-serif font-bold text-primary">2029</p>
                <p className="text-xs font-semibold text-muted uppercase tracking-wider mt-1">Class of (MU)</p>
              </div>
              <div>
                <p className="text-3xl font-serif font-bold text-primary">IIMB</p>
                <p className="text-xs font-semibold text-muted uppercase tracking-wider mt-1">BBA in Digital Business & Entrepreneurship</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Content */}
          <div className="w-full md:w-[60%] flex flex-col gap-12">
            <section className="space-y-6">
              <h2 className="text-sm font-bold tracking-[0.15em] text-muted uppercase flex items-center gap-4">
                <span className="w-8 h-[1px] bg-muted"></span>
                Executive Summary
              </h2>
              <div className="prose max-w-none">
                <p className="text-[22px] font-display text-text-main leading-[1.6] font-medium">
                  An aspiring tech-business leader currently pursuing a dual academic path at Masters' Union (Class of 2029) and IIM Bangalore. Focused on the intersection of technology, management, and strategic innovation.
                </p>
                <p className="text-lg text-text-main/80 leading-relaxed mt-6">
                  My journey is defined by a rigorous pursuit of excellence in both technical and business domains. At Masters' Union, I am honing my skills in Tech Business Management, while my studies at IIM Bangalore provide a deep dive into advanced management frameworks. I am passionate about leveraging data-driven strategies to solve complex business challenges and drive digital transformation in the evolving global landscape.
                </p>
              </div>
            </section>

            <section className="space-y-6 pt-8 border-t border-border-light">
              <h2 className="text-sm font-bold tracking-[0.15em] text-muted uppercase flex items-center gap-4">
                <span className="w-8 h-[1px] bg-muted"></span>
                Current Focus Area
              </h2>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-white p-8 rounded border border-border-light shadow-sharp hover:border-accent transition-all group cursor-default">
                  <div className="w-12 h-12 rounded bg-primary/5 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                    <Target className="size-6" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-primary mb-3">Corporate Strategy</h3>
                  <p className="text-sm text-text-main/80 leading-relaxed">
                    Analyzing competitive landscapes and developing robust frameworks for sustainable growth and market entry.
                  </p>
                </div>
                <div className="bg-white p-8 rounded border border-border-light shadow-sharp hover:border-accent transition-all group cursor-default">
                  <div className="w-12 h-12 rounded bg-primary/5 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                    <TrendingUp className="size-6" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-primary mb-3">Digital Transformation</h3>
                  <p className="text-sm text-text-main/80 leading-relaxed">
                    Leveraging emerging technologies to optimize legacy operations and create new digital revenue streams.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </PageTransition>
  );
}
