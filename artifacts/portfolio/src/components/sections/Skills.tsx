import { motion } from "framer-motion";
import { useGetSkills } from "@workspace/api-client-react";
import { useCard3D } from "@/hooks/use-card-3d";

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
const CATEGORY_ACCENT: Record<string, string> = {
  Frontend: "text-indigo-400",
  Backend:  "text-purple-400",
  Database: "text-emerald-400",
  Tools:    "text-amber-400",
};

function SkillCard({ name, index }: { name: string; index: number }) {
  const { ref, rotateX, rotateY, scale, shineBackground, onMouseMove, onMouseLeave, onMouseEnter } = useCard3D(14);
  const iconUrl = SKILL_ICONS[name.toLowerCase()];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.04, duration: 0.35 }}
      style={{ perspective: "700px" }}
    >
      <motion.div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        onMouseEnter={onMouseEnter}
        style={{ rotateX, rotateY, scale, transformStyle: "preserve-3d" }}
        className="relative flex flex-col items-center justify-center gap-3 bg-card/70 backdrop-blur-sm rounded-2xl p-5 border border-white/5 cursor-default overflow-hidden"
      >
        <motion.div className="absolute inset-0 rounded-2xl pointer-events-none" style={{ background: shineBackground }} />

        <div style={{ transform: "translateZ(20px)", transformStyle: "preserve-3d" }}
          className="w-12 h-12 flex items-center justify-center">
          {iconUrl ? (
            <img src={iconUrl} alt={name} className="w-full h-full object-contain drop-shadow-[0_2px_8px_rgba(168,85,247,0.4)]" loading="lazy" />
          ) : (
            <span className="text-primary font-bold text-xl">{name.charAt(0)}</span>
          )}
        </div>

        <span style={{ transform: "translateZ(10px)" }} className="text-xs font-medium text-foreground/70 text-center leading-tight">
          {name}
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
    <section id="skills" className="py-28 bg-background relative overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-xs font-semibold tracking-[0.3em] text-primary uppercase mb-3">Proficiencies</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground">Core Technology Stack</h3>
          <p className="mt-4 text-muted-foreground max-w-md text-base font-light mx-auto">
            The languages, frameworks, and tools I build with every day.
          </p>
        </motion.div>

        <div className="space-y-14">
          {CATEGORY_ORDER.filter(cat => grouped[cat]?.length).map((category, catIdx) => {
            const categorySkills = [...(grouped[category] ?? [])].sort((a, b) => a.sortOrder - b.sortOrder);
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIdx * 0.08, duration: 0.5 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <span className={`text-xs font-semibold tracking-[0.25em] uppercase ${CATEGORY_ACCENT[category] ?? "text-primary"}`}>
                    {category}
                  </span>
                  <div className="flex-1 h-px bg-gradient-to-r from-border/60 to-transparent" />
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
                  {categorySkills.map((skill, i) => (
                    <SkillCard key={skill.id} name={skill.name} index={i} />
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
