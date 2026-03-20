import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, MotionValue } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useGetProfile } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

const FLOATING_TECHS = [
  { name: "React",       icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",          x: "72%", y: "18%", depth: 1 },
  { name: "Node.js",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",         x: "83%", y: "42%", depth: 2 },
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg", x: "65%", y: "60%", depth: 1.5 },
  { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg", x: "78%", y: "75%", depth: 1 },
  { name: "Git",        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",               x: "58%", y: "30%", depth: 2.5 },
];

function FloatingTech({
  tech, index, springX, springY,
}: {
  tech: typeof FLOATING_TECHS[number];
  index: number;
  springX: MotionValue<number>;
  springY: MotionValue<number>;
}) {
  const dx = tech.depth * 6;
  const dy = tech.depth * 4;
  const x = useTransform(springX, [0, 1], [-dx, dx]);
  const y = useTransform(springY, [0, 1], [-dy, dy]);

  return (
    <motion.div
      style={{ position: "absolute", left: tech.x, top: tech.y }}
      animate={{ y: [0, -10, 0], rotateZ: [0, index % 2 === 0 ? 3 : -3, 0] }}
      transition={{ duration: 4 + index * 0.8, repeat: Infinity, ease: "easeInOut", delay: index * 0.5 }}
    >
      <motion.div
        style={{ x, y }}
        className="flex items-center gap-2 bg-card/80 backdrop-blur-md border border-white/8 rounded-xl px-3 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.3),0_0_0_1px_rgba(168,85,247,0.1)]"
      >
        <img src={tech.icon} alt={tech.name} className="w-6 h-6 object-contain" loading="lazy" />
        <span className="text-xs font-medium text-foreground/70 whitespace-nowrap">{tech.name}</span>
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const { data: profile, isLoading } = useGetProfile();
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const contentX = useTransform(springX, [0, 1], [-10, 10]);
  const contentY = useTransform(springY, [0, 1], [-8, 8]);
  const bgOrb1X  = useTransform(springX, [0, 1], [-40, 40]);
  const bgOrb1Y  = useTransform(springY, [0, 1], [-30, 30]);
  const bgOrb2X  = useTransform(springX, [0, 1], [30, -30]);
  const bgOrb2Y  = useTransform(springY, [0, 1], [20, -20]);

  useEffect(() => { setMounted(true); }, []);

  function handleMouseMove(e: React.MouseEvent) {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  }

  if (isLoading || !mounted) {
    return (
      <section className="min-h-screen flex flex-col justify-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-20">
        <div className="space-y-6 max-w-3xl">
          <Skeleton className="h-6 w-32 rounded-full" />
          <Skeleton className="h-16 w-3/4 rounded-2xl" />
          <Skeleton className="h-6 w-2/3 rounded-full mt-6" />
          <div className="flex gap-4 mt-8">
            <Skeleton className="h-14 w-40 rounded-full" />
            <Skeleton className="h-14 w-40 rounded-full" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.15] pointer-events-none" />

      {/* Parallax orbs */}
      <motion.div style={{ x: bgOrb1X, y: bgOrb1Y }}
        className="absolute top-1/4 -left-1/4 w-[700px] h-[700px] rounded-full blur-[100px] pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-full bg-[radial-gradient(circle,hsl(270_91%_65%/0.45)_0%,transparent_70%)] rounded-full"
        />
      </motion.div>
      <motion.div style={{ x: bgOrb2X, y: bgOrb2Y }}
        className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] rounded-full blur-[100px] pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.38, 0.2] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-full bg-[radial-gradient(circle,hsl(220_80%_55%/0.35)_0%,transparent_70%)] rounded-full"
        />
      </motion.div>

      {/* Floating tech badges */}
      <div className="absolute inset-0 hidden lg:block pointer-events-none">
        {FLOATING_TECHS.map((tech, i) => (
          <FloatingTech key={tech.name} tech={tech} index={i} springX={springX} springY={springY} />
        ))}
      </div>

      {/* Main content with parallax */}
      <motion.div
        style={{ x: contentX, y: contentY }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center lg:text-left"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mx-auto lg:mx-0"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm border border-primary/20 shadow-[0_0_20px_hsl(270_91%_65%/0.15)]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            {profile?.title || "Junior Full-Stack Developer"}
            {profile?.location && ` · ${profile.location}`}
          </motion.div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-foreground leading-[1.05] tracking-tight mb-6">
            Hi, I'm{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-violet-400 to-blue-400 drop-shadow-[0_0_20px_rgba(168,85,247,0.4)]">
              Bitanya
            </span>
          </h1>

          <p className="text-xl sm:text-2xl text-muted-foreground mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
            I craft elegant, scalable, and beautifully engineered digital experiences from the ground up.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button size="lg" className="rounded-full px-8 py-6 text-base font-semibold shadow-[0_0_30px_hsl(270_91%_65%/0.35)] bg-primary text-white hover:bg-primary/90 hover:shadow-[0_0_45px_hsl(270_91%_65%/0.5)] transition-all group" asChild>
              <a href="#projects">
                View My Work
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 py-6 text-base border-white/10 text-foreground hover:bg-white/5 hover:border-primary/30 hover:text-primary transition-all backdrop-blur-sm" asChild>
              <a href="#contact">Get in Touch</a>
            </Button>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground/50 hover:text-primary transition-colors z-20"
      >
        <motion.a
          href="#about"
          aria-label="Scroll down"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={28} strokeWidth={1.5} />
        </motion.a>
      </motion.div>
    </section>
  );
}
