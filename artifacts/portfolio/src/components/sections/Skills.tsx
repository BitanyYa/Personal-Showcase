import { useMemo } from "react";
import { motion } from "framer-motion";
import { useGetSkills } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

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
    <section id="skills" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">Capabilities</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            My Technical Arsenal
          </h3>
          <p className="mt-4 text-muted-foreground">
            A comprehensive overview of my technical skills and proficiency levels across different domains.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {Object.entries(groupedSkills).map(([category, categorySkills]) => (
            <motion.div key={category} variants={itemVariants}>
              <Card className="h-full bg-card hover:shadow-lg transition-shadow duration-300 border-border/50">
                <CardContent className="p-6">
                  <h4 className="text-xl font-display font-semibold mb-6 pb-2 border-b border-border">
                    {category}
                  </h4>
                  <div className="space-y-6">
                    {categorySkills
                      .sort((a, b) => a.sortOrder - b.sortOrder)
                      .map((skill) => (
                        <div key={skill.id} className="space-y-2">
                          <div className="flex justify-between items-center text-sm">
                            <span className="font-medium text-foreground">{skill.name}</span>
                            <span className="text-muted-foreground">{skill.level}%</span>
                          </div>
                          <Progress value={skill.level} className="h-2" />
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
