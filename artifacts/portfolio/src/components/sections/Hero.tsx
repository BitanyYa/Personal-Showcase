import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useGetProfile } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export function Hero() {
  const { data: profile, isLoading } = useGetProfile();

  if (isLoading) {
    return (
      <section className="min-h-screen flex flex-col justify-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-20">
        <div className="space-y-6 max-w-3xl">
          <Skeleton className="h-6 w-32 rounded-sm" />
          <Skeleton className="h-16 w-3/4 rounded-sm" />
          <Skeleton className="h-16 w-1/2 rounded-sm" />
          <Skeleton className="h-6 w-2/3 rounded-sm mt-6" />
          <div className="flex gap-4 mt-8">
            <Skeleton className="h-12 w-36 rounded-sm" />
            <Skeleton className="h-12 w-36 rounded-sm" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-grid-pattern">
      {/* Overlay to fade out grid at edges */}
      <div className="absolute inset-0 bg-background/50 z-0 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 border border-primary/30 bg-primary/5 text-primary font-display text-sm mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            System initialized
          </motion.div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-foreground leading-tight tracking-tight mb-6">
            Hi, I'm <span className="text-primary">Bitanya</span>
            <span className="animate-blink text-primary">_</span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-muted-foreground mb-10 max-w-2xl leading-relaxed font-sans">
            I'm a <span className="text-primary font-semibold">{profile?.title || "Developer"}</span> {profile?.location && `based in ${profile.location}`}. 
            I build sharp, scalable, and resilient digital solutions from the ground up.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 font-display">
            <Button size="lg" className="rounded-none px-8 py-6 text-base shadow-[0_0_15px_rgba(0,255,204,0.3)] bg-primary text-primary-foreground hover:bg-primary/90 group" asChild>
              <a href="#projects">
                $ execute --work
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="rounded-none px-8 py-6 text-base border-primary/50 text-primary hover:bg-primary/10 hover:text-primary transition-colors" asChild>
              <a href="#contact">$ contact --ping</a>
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-primary"
      >
        <a href="#about" aria-label="Scroll down">
          <ChevronDown size={32} />
        </a>
      </motion.div>
    </section>
  );
}
