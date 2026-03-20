import { useMemo } from "react";
import { motion } from "framer-motion";
import { useGetSkills } from "@workspace/api-client-react";

export function Skills() {
  const { data: skills, isLoading } = useGetSkills();

  const groupedSkills = useMemo(() => {
    if (!skills) return {};
    return skills.reduce((acc, skill) => {
      if (!acc[skill.category]) acc[skill.category] = [];
      acc[skill.category].push(skill);
      return acc;
    }, {} as Record<string, typeof skills>);
  }, [skills]);

  if (isLoading || !skills?.length) return null;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="skills" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center md:text-left">
          <h2 className="text-sm font-display text-primary font-semibold tracking-widest uppercase mb-3 drop-shadow-[0_0_8px_rgba(168,85,247,0.3)]">
            Expertise
          </h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            Technical Arsenal
          </h3>
          <p className="mt-4 text-muted-foreground font-sans max-w-2xl text-lg font-light mx-auto md:mx-0">
            The languages, frameworks, and tools I use to craft polished applications.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {Object.entries(groupedSkills).map(([category, categorySkills]) => (
            <motion.div key={category} variants={itemVariants} className="h-full">
              <div className="card-3d glow-border h-full flex flex-col bg-card rounded-2xl p-8">
                <h4 className="text-xl font-display font-semibold text-foreground mb-6 pb-4 border-b border-border/50">
                  {category}
                </h4>
                <div className="flex flex-wrap gap-3">
                  {categorySkills
                    .sort((a, b) => a.sortOrder - b.sortOrder)
                    .map((skill) => (
                      <div 
                        key={skill.id} 
                        className="px-4 py-2 bg-secondary text-primary font-medium font-sans text-sm rounded-full border border-primary/30 transition-all hover:scale-105 hover:shadow-[0_0_15px_hsl(270_91%_65%/0.4)] hover:bg-primary/10 hover:border-primary/60 cursor-default"
                      >
                        {skill.name}
                      </div>
                    ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
