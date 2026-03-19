import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { useGetProjects } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function Projects() {
  const { data: projects, isLoading } = useGetProjects();

  if (isLoading || !projects?.length) return null;

  const sortedProjects = [...projects].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return a.sortOrder - b.sortOrder;
  });

  return (
    <section id="projects" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 text-center md:text-left">
          <div className="max-w-2xl mx-auto md:mx-0">
            <h2 className="text-sm font-display text-primary font-semibold tracking-widest uppercase mb-3">
              Portfolio
            </h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              Selected Work
            </h3>
            <p className="mt-4 text-muted-foreground font-sans text-lg font-light">
              Highlighting recent projects, products, and applications.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Card className="group h-full flex flex-col border border-border/50 border-t-4 border-t-transparent hover:border-t-primary shadow-sm hover:shadow-lg transition-all duration-300 bg-card rounded-2xl overflow-hidden">
                {project.imageUrl && (
                  <div className="overflow-hidden border-b border-border/50 h-52 relative bg-muted">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-in-out"
                    />
                  </div>
                )}
                <CardHeader className="p-6 pb-2">
                  <div className="flex justify-between items-start mb-4">
                    {project.featured ? (
                      <Badge className="bg-primary/10 text-primary border-transparent font-medium rounded-full px-3 py-1 text-xs">
                        Featured
                      </Badge>
                    ) : (
                      <div />
                    )}
                    <div className="flex gap-4 text-muted-foreground">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-primary transition-colors bg-muted p-2 rounded-full hover:bg-primary/10"
                          aria-label="View source on GitHub"
                        >
                          <Github size={18} />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-primary transition-colors bg-muted p-2 rounded-full hover:bg-primary/10"
                          aria-label="View live demo"
                        >
                          <ExternalLink size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                  <h4 className="text-xl font-bold font-display text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h4>
                </CardHeader>

                <CardContent className="p-6 pt-2 flex-1 flex flex-col">
                  <p className="text-muted-foreground text-[15px] font-sans flex-1 mb-6 leading-relaxed font-light">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs font-medium text-foreground/70 bg-secondary px-3 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
