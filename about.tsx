import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="container mx-auto px-4 py-20 max-w-3xl text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="w-24 h-24 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-8 border-4 border-background shadow-xl">
          <span className="text-4xl font-bold text-primary">W</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-8">About The Creator</h1>
        
        <div className="bg-card p-8 md:p-12 rounded-3xl border border-border shadow-lg text-left relative overflow-hidden">
          {/* Decorative quote mark */}
          <div className="absolute top-4 left-6 text-8xl text-muted/20 font-serif leading-none select-none">"</div>
          
          <p className="text-2xl md:text-3xl leading-relaxed font-medium text-foreground relative z-10 italic">
            I'm Wisdom, a fellow Jambite who got tired of paying for Jamb apps and made this website free for my fellow Jambites. God help us all.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
