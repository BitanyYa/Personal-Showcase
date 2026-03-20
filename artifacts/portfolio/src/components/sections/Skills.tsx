import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useGetSkills } from "@workspace/api-client-react";

const SKILL_ICONS: Record<string, string> = {
  "javascript":   "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  "typescript":   "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
  "react":        "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  "node.js":      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
  "nodejs":       "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
  "postgresql":   "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
  "mongodb":      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
  "git":          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
  "docker":       "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
  "aws":          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg",
  "html/css":     "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
  "graphql":      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/graphql/graphql-plain.svg",
  "figma":        "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
  "jest":         "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jest/jest-plain.svg",
  "express":      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
  "webrtc":       "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/chrome/chrome-original.svg",
  "rest apis":    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/swagger/swagger-original.svg",
};

function getIcon(name: string): string | null {
  return SKILL_ICONS[name.toLowerCase()] ?? null;
}

function SkillCard({ skill, index }: { skill: { id: number; name: string; sortOrder: number }; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const iconUrl = getIcon(skill.name);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const shineX = useMotionValue(50);
  const shineY = useMotionValue(50);

  const x = useSpring(rawX, { stiffness: 200, damping: 20 });
  const y = useSpring(rawY, { stiffness: 200, damping: 20 });

  const rotateX = useTransform(y, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(x, [-0.5, 0.5], ["-12deg", "12deg"]);
  const scale = useSpring(1, { stiffness: 300, damping: 20 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(px);
    rawY.set(py);
    shineX.set(((e.clientX - rect.left) / rect.width) * 100);
    shineY.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  function handleMouseLeave() {
    rawX.set(0);
    rawY.set(0);
    shineX.set(50);
    shineY.set(50);
    scale.set(1);
  }

  function handleMouseEnter() {
    scale.set(1.06);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      style={{ perspective: "800px" }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleMouseEnter}
        style={{
          rotateX,
          rotateY,
          scale,
          transformStyle: "preserve-3d",
        }}
        className="relative flex flex-col items-center justify-center gap-4 bg-card rounded-2xl p-6 border border-border/50 cursor-default overflow-hidden"
      >
        {/* Holographic shine overlay */}
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: useTransform(
              [shineX, shineY],
              ([sx, sy]) =>
                `radial-gradient(circle at ${sx}% ${sy}%, rgba(168,85,247,0.18) 0%, rgba(99,102,241,0.08) 40%, transparent 70%)`
            ),
          }}
        />

        {/* Glow border pulse */}
        <div className="absolute inset-0 rounded-2xl border border-primary/20 pointer-events-none" />

        {/* Icon — lifted in Z space */}
        <div
          style={{ transform: "translateZ(24px)", transformStyle: "preserve-3d" }}
          className="w-14 h-14 flex items-center justify-center rounded-xl bg-secondary/60 p-2.5"
        >
          {iconUrl ? (
            <img
              src={iconUrl}
              alt={skill.name}
              className="w-full h-full object-contain drop-shadow-[0_0_8px_rgba(168,85,247,0.45)]"
              loading="lazy"
            />
          ) : (
            <span className="text-primary font-display font-bold text-xl">
              {skill.name.charAt(0)}
            </span>
          )}
        </div>

        {/* Label — slightly elevated */}
        <span
          style={{ transform: "translateZ(14px)" }}
          className="text-sm font-medium text-foreground/80 text-center"
        >
          {skill.name}
        </span>
      </motion.div>
    </motion.div>
  );
}

export function Skills() {
  const { data: skills, isLoading } = useGetSkills();

  if (isLoading || !skills?.length) return null;

  const sorted = [...skills].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <section id="skills" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="text-sm font-display text-primary font-semibold tracking-widest uppercase mb-3 drop-shadow-[0_0_8px_rgba(168,85,247,0.4)]">
            Proficiencies
          </h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            Core Technology Stack
          </h3>
          <p className="mt-4 text-muted-foreground max-w-xl text-lg font-light mx-auto">
            The languages, frameworks, and tools I build with every day.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
          {sorted.map((skill, i) => (
            <SkillCard key={skill.id} skill={skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
