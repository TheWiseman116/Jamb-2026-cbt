import { BookOpen, Target, Clock, BrainCircuit, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function StudyTips() {
  const tips = [
    {
      icon: Target,
      title: "Master the JAMB Syllabus",
      content: "Don't read blindly. The JAMB syllabus is your blueprint. Every question is drawn from topics specified there. Focus your energy on those exact topics."
    },
    {
      icon: Clock,
      title: "Time Management is Key",
      content: "You have 120 minutes for 180 questions. That's 40 seconds per question! Don't spend 5 minutes on one math problem. Skip hard ones and return later if time permits."
    },
    {
      icon: BrainCircuit,
      title: "Understand, Don't Cram",
      content: "JAMB repeats concepts, not exact questions. If you understand the formula or grammar rule, you can answer it no matter how they twist the wording."
    },
    {
      icon: CheckCircle,
      title: "Practice Past Questions Relentlessly",
      content: "Use our free mock CBT daily. Familiarize yourself with the interface, the pressure, and the patterns of questioning. It builds immense confidence."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Study Tips for 300+</h1>
        <p className="text-xl text-muted-foreground">Proven strategies from top scorers to help you smash JAMB 2026.</p>
      </div>

      <div className="space-y-8">
        {tips.map((tip, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="flex flex-col md:flex-row gap-6 bg-card p-8 rounded-3xl shadow-sm border border-border hover:shadow-md transition-shadow"
          >
            <div className="shrink-0 w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
              <tip.icon className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-3">{tip.title}</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">{tip.content}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 p-8 bg-primary text-primary-foreground rounded-3xl text-center">
        <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-80" />
        <h2 className="text-2xl font-bold mb-2">Ready to test these tips?</h2>
        <p className="mb-6 text-primary-foreground/80">Theory is good, but practice makes perfect.</p>
        <a href="/quiz" className="inline-block bg-background text-foreground px-8 py-3 rounded-xl font-bold hover:scale-105 transition-transform shadow-lg">
          Take a Mock Test Now
        </a>
      </div>
    </div>
  );
}
