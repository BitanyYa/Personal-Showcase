import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { useGetProjects } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function Projects() {
  const { data: projects, isLoading } = useGetProjects();

  if (isLoading || !projects?.length) return null;

  const sortedProjects = [...projects].sort((a, b) => {
    // Featured first, then by sortOrder
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return a.sortOrder - b.sortOrder;
  });

  return (
    <section id="projects" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">Portfolio</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              Featured Projects
            </h3>
            <p className="mt-4 text-muted-foreground">
              A selection of my recent work. Each project represents a unique challenge and solution.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="group h-full flex flex-col overflow-hidden border-border/50 hover:border-border hover:shadow-xl transition-all duration-300 bg-card rounded-2xl">
                <div className="relative h-56 overflow-hidden bg-muted">
                  {project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-muted">
                      {/* Placeholder for missing images */}
                      <span className="text-muted-foreground font-display text-xl">{project.title}</span>
                    </div>
                  )}
                  {project.featured && (
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-primary text-primary-foreground shadow-lg backdrop-blur-md">
                        Featured
                      </Badge>
                    </div>
                  )}
                  
                  {/* Overlay on hover with actions */}
                  <div className="absolute inset-0 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-foreground text-background rounded-full hover:scale-110 transition-transform shadow-lg"
                        aria-label="View source on GitHub"
                      >
                        <Github size={24} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-primary text-primary-foreground rounded-full hover:scale-110 transition-transform shadow-lg"
                        aria-label="View live demo"
                      >
                        <ExternalLink size={24} />
                      </a>
                    )}
                  </div>
                </div>

                <CardContent className="p-6 flex-1 flex flex-col">
                  <h4 className="text-xl font-bold font-display text-foreground mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-muted-foreground text-sm flex-1 mb-6 line-clamp-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="font-medium bg-secondary text-secondary-foreground">
                        {tag}
                      </Badge>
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
