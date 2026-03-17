import { useLocation } from "wouter";
import { Button } from "../components/button";
import { ArrowRight, BookOpen, Brain, Clock, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const [, navigate] = useLocation();
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background py-20 lg:py-32">
        {/* Background Image/Pattern */}
        <div className="absolute inset-0 z-0 opacity-10 dark:opacity-5">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
            alt="Hero abstract background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent to-background/90" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Updated for 2026 Syllabus
            </div>
            
            <h1 className="text-4xl md:text-6xl font-display font-extrabold leading-tight text-foreground">
              Crush Your JAMB UTME with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-400">Confidence.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience the real CBT environment before the D-day. Free, fast, and packed with high-quality past questions and explanations.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button size="lg" className="w-full sm:w-auto shadow-xl shadow-primary/20 group" onClick={() => navigate("/quiz")}>
                Start Full Mock Exam
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto" onClick={() => navigate("/study-tips")}>
                Read Study Tips
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold">Why Practice Here?</h2>
            <p className="text-muted-foreground mt-2">Built by a Jambite, for Jambites.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: BookOpen, title: "Standard Subjects", desc: "English (60q) + any 3 subjects (40q each)." },
              { icon: Clock, title: "Timed Conditions", desc: "Strict 2-hour timer to build your speed." },
              { icon: Brain, title: "Detailed Solutions", desc: "Learn from your mistakes instantly." },
              { icon: ShieldCheck, title: "100% Free Forever", desc: "No hidden fees, no premium tiers." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
