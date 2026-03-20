import { motion } from "framer-motion";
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

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.07 } } }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-5"
        >
          {sorted.map((skill) => {
            const iconUrl = getIcon(skill.name);
            return (
              <motion.div
                key={skill.id}
                variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
                className="card-3d glow-border group flex flex-col items-center justify-center gap-4 bg-card rounded-2xl p-6 border border-border/50 cursor-default transition-all duration-300"
              >
                {iconUrl ? (
                  <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-secondary/50 p-2.5 group-hover:bg-primary/10 transition-colors">
                    <img
                      src={iconUrl}
                      alt={skill.name}
                      className="w-full h-full object-contain drop-shadow-[0_0_6px_rgba(168,85,247,0.3)] group-hover:drop-shadow-[0_0_12px_rgba(168,85,247,0.6)] transition-all"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-primary/10 text-primary font-display font-bold text-xl">
                    {skill.name.charAt(0)}
                  </div>
                )}
                <span className="text-sm font-medium text-foreground/80 group-hover:text-primary transition-colors text-center">
                  {skill.name}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
