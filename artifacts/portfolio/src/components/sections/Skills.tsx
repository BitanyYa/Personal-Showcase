import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useGetSkills } from "@workspace/api-client-react";

const SKILL_ICONS: Record<string, string> = {
  "javascript":  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  "typescript":  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
  "react":       "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  "html":        "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
  "css":         "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
  "node.js":     "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
  "java":        "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  "c#":          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg",
  "rest apis":   "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/swagger/swagger-original.svg",
  "postgresql":  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
  "mongodb":     "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
  "mysql":       "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
  "git":         "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
  "postman":     "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg",
  "figma":       "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
};

const CATEGORY_ORDER = ["Frontend", "Backend", "Database", "Tools"];

const CATEGORY_COLORS: Record<string, { glow: string; border: string; label: string }> = {
  Frontend:  { glow: "rgba(99,102,241,0.35)",  border: "rgba(99,102,241,0.4)",  label: "text-indigo-400"  },
  Backend:   { glow: "rgba(168,85,247,0.35)",  border: "rgba(168,85,247,0.4)",  label: "text-purple-400"  },
  Database:  { glow: "rgba(34,197,94,0.25)",   border: "rgba(34,197,94,0.35)",  label: "text-emerald-400" },
  Tools:     { glow: "rgba(251,191,36,0.2)",   border: "rgba(251,191,36,0.3)",  label: "text-amber-400"   },
};

function SkillCard({
  skill,
  index,
  glowColor,
}: {
  skill: { id: number; name: string };
  index: number;
  glowColor: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const iconUrl = SKILL_ICONS[skill.name.toLowerCase()];

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const shineX = useMotionValue(50);
  const shineY = useMotionValue(50);

  const x = useSpring(rawX, { stiffness: 220, damping: 22 });
  const y = useSpring(rawY, { stiffness: 220, damping: 22 });
  const scale = useSpring(1, { stiffness: 300, damping: 22 });

  const rotateX = useTransform(y, [-0.5, 0.5], ["14deg", "-14deg"]);
  const rotateY = useTransform(x, [-0.5, 0.5], ["-14deg", "14deg"]);

  const shineBackground = useTransform([shineX, shineY], ([sx, sy]) =>
    `radial-gradient(circle at ${sx}% ${sy}%, ${glowColor} 0%, transparent 65%)`
  );

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
    shineX.set(((e.clientX - rect.left) / rect.width) * 100);
    shineY.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  function handleMouseLeave() {
    rawX.set(0); rawY.set(0);
    shineX.set(50); shineY.set(50);
    scale.set(1);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      style={{ perspective: "700px" }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={() => scale.set(1.07)}
        style={{ rotateX, rotateY, scale, transformStyle: "preserve-3d" }}
        className="relative flex flex-col items-center justify-center gap-3 bg-card rounded-xl p-5 border border-border/50 cursor-default overflow-hidden"
      >
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-xl"
          style={{ background: shineBackground }}
        />
        <div className="absolute inset-0 rounded-xl border border-white/5 pointer-events-none" />

        <div
          style={{ transform: "translateZ(20px)", transformStyle: "preserve-3d" }}
          className="w-12 h-12 flex items-center justify-center rounded-lg bg-secondary/60 p-2"
        >
          {iconUrl ? (
            <img src={iconUrl} alt={skill.name} className="w-full h-full object-contain" loading="lazy" />
          ) : (
            <span className="text-primary font-bold text-lg">{skill.name.charAt(0)}</span>
          )}
        </div>

        <span
          style={{ transform: "translateZ(12px)" }}
          className="text-xs font-medium text-foreground/75 text-center leading-tight"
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

  const grouped = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, typeof skills>);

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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CATEGORY_ORDER.filter((cat) => grouped[cat]?.length).map((category, catIdx) => {
            const col = CATEGORY_COLORS[category] ?? CATEGORY_COLORS.Tools;
            const categorySkills = [...(grouped[category] ?? [])].sort((a, b) => a.sortOrder - b.sortOrder);

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIdx * 0.1, duration: 0.5 }}
                className="bg-card/60 rounded-2xl p-6 border backdrop-blur-sm"
                style={{ borderColor: col.border, boxShadow: `0 0 30px ${col.glow}` }}
              >
                <h4 className={`text-xs font-semibold tracking-widest uppercase mb-5 ${col.label}`}>
                  {category}
                </h4>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {categorySkills.map((skill, i) => (
                    <SkillCard key={skill.id} skill={skill} index={i} glowColor={col.glow} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
