import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { useGetProjects } from "@workspace/api-client-react";
import { Badge } from "@/components/ui/badge";

function ProjectCard({ project, index }: {
  project: {
    id: number;
    title: string;
    description: string;
    imageUrl?: string | null;
    githubUrl?: string | null;
    liveUrl?: string | null;
    featured: boolean;
    tags: string[];
    sortOrder: number;
  };
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const shineX = useMotionValue(50);
  const shineY = useMotionValue(50);

  const x = useSpring(rawX, { stiffness: 180, damping: 22 });
  const y = useSpring(rawY, { stiffness: 180, damping: 22 });
  const scale = useSpring(1, { stiffness: 260, damping: 22 });

  const rotateX = useTransform(y, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(x, [-0.5, 0.5], ["-8deg", "8deg"]);

  const shineBackground = useTransform([shineX, shineY], ([sx, sy]) =>
    `radial-gradient(ellipse at ${sx}% ${sy}%, rgba(168,85,247,0.07) 0%, rgba(99,102,241,0.03) 40%, transparent 65%)`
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
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12, duration: 0.55 }}
      style={{ perspective: "900px" }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={() => scale.set(1.03)}
        style={{ rotateX, rotateY, scale, transformStyle: "preserve-3d" }}
        className="relative h-full flex flex-col bg-card rounded-2xl border border-border/50 overflow-hidden cursor-default"
      >
        {/* Holographic shine */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-10 rounded-2xl"
          style={{ background: shineBackground }}
        />
        {/* Glow edge */}
        <div className="absolute inset-0 rounded-2xl border border-primary/10 pointer-events-none z-10" />

        {/* Image */}
        {project.imageUrl && (
          <div
            className="h-52 relative overflow-hidden bg-muted"
            style={{ transform: "translateZ(0px)", transformStyle: "preserve-3d" }}
          >
            <img
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-out"
              style={{ transform: "scale(1.05)" }}
              loading="lazy"
            />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-card to-transparent pointer-events-none" />
          </div>
        )}

        {/* Content lifted in Z */}
        <div
          className="flex-1 flex flex-col p-6"
          style={{ transform: "translateZ(18px)", transformStyle: "preserve-3d" }}
        >
          <div className="flex justify-between items-start mb-4">
            {project.featured ? (
              <Badge className="bg-primary/20 text-primary border border-primary/30 font-medium rounded-full px-3 py-1 text-xs shadow-[0_0_12px_hsl(270_91%_65%/0.45)]">
                Featured
              </Badge>
            ) : (
              <div />
            )}
            <div className="flex gap-3 text-muted-foreground">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-all bg-secondary p-2 rounded-full hover:bg-primary/20 hover:shadow-[0_0_12px_hsl(270_91%_65%/0.4)] hover:scale-110"
                  aria-label="View source on GitHub"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Github size={17} />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-all bg-secondary p-2 rounded-full hover:bg-primary/20 hover:shadow-[0_0_12px_hsl(270_91%_65%/0.4)] hover:scale-110"
                  aria-label="View live demo"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink size={17} />
                </a>
              )}
            </div>
          </div>

          <h4
            className="text-xl font-bold font-display text-foreground mb-3 transition-colors"
            style={{ transform: "translateZ(8px)" }}
          >
            {project.title}
          </h4>

          <p className="text-muted-foreground text-[15px] font-sans flex-1 mb-6 leading-relaxed font-light">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mt-auto">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium text-primary/80 bg-primary/10 border border-primary/20 px-3 py-1 rounded-full transition-all hover:bg-primary/20 hover:border-primary/40"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const { data: projects, isLoading } = useGetProjects();
  if (isLoading || !projects?.length) return null;

  const sortedProjects = [...projects].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return a.sortOrder - b.sortOrder;
  });

  return (
    <section id="projects" className="py-24 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 text-center md:text-left">
          <div className="max-w-2xl mx-auto md:mx-0">
            <h2 className="text-sm font-display text-primary font-semibold tracking-widest uppercase mb-3 drop-shadow-[0_0_8px_rgba(168,85,247,0.3)]">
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
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
