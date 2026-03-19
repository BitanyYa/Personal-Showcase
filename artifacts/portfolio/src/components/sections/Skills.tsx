import { useMemo } from "react";
import { motion } from "framer-motion";
import { useGetSkills } from "@workspace/api-client-react";
import { Terminal } from "lucide-react";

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
    <section id="skills" className="py-24 bg-muted/20 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-sm font-display text-primary uppercase tracking-wider mb-2 flex items-center gap-2">
            <Terminal size={16} /> ~/skills
          </h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            Technical Stack
          </h3>
          <p className="mt-4 text-muted-foreground font-sans max-w-2xl">
            Libraries, frameworks, and tools I use to build robust applications.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
        >
          {Object.entries(groupedSkills).map(([category, categorySkills]) => (
            <motion.div key={category} variants={itemVariants}>
              <div className="h-full flex flex-col">
                <h4 className="text-lg font-display text-primary mb-4 flex items-center gap-2">
                  <span className="opacity-70">//</span> {category.toLowerCase()}
                </h4>
                <div className="flex flex-wrap gap-3">
                  {categorySkills
                    .sort((a, b) => a.sortOrder - b.sortOrder)
                    .map((skill) => (
                      <div 
                        key={skill.id} 
                        className="px-4 py-2 bg-card border border-primary/40 text-foreground font-sans text-sm hover:bg-primary/10 hover:border-primary transition-colors cursor-default"
                        style={{ clipPath: "polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)" }}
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
