import { motion } from "framer-motion";
import { Mail, MapPin, Github, Linkedin, ArrowRight } from "lucide-react";
import { useGetProfile } from "@workspace/api-client-react";
import { useCard3D } from "@/hooks/use-card-3d";

function Card3D({ children, className = "", strength = 10 }: { children: React.ReactNode; className?: string; strength?: number }) {
  const { ref, rotateX, rotateY, scale, shineBackground, onMouseMove, onMouseLeave, onMouseEnter } = useCard3D(strength);
  return (
    <motion.div style={{ perspective: "900px" }}>
      <motion.div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        onMouseEnter={onMouseEnter}
        style={{ rotateX, rotateY, scale, transformStyle: "preserve-3d" }}
        className={`relative overflow-hidden ${className}`}
      >
        <motion.div className="absolute inset-0 rounded-2xl pointer-events-none z-10" style={{ background: shineBackground }} />
        {children}
      </motion.div>
    </motion.div>
  );
}

export function About() {
  const { data: profile, isLoading } = useGetProfile();
  if (isLoading || !profile) return null;

  return (
    <section id="about" className="py-28 bg-secondary/10 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-16"
        >
          <h2 className="text-xs font-semibold tracking-[0.3em] text-primary uppercase mb-3">About Me</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            Driven by curiosity,<br className="hidden md:block" /> fueled by logic.
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Bio card */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
            >
              <Card3D className="bg-card/80 backdrop-blur-sm border border-white/5 rounded-2xl p-8 md:p-10" strength={6}>
                <div style={{ transform: "translateZ(12px)" }}>
                  <p className="text-foreground/80 font-sans leading-relaxed text-lg font-light">{profile.bio}</p>
                </div>
              </Card3D>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {profile.location && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.1 }}
                >
                  <Card3D className="bg-card/80 backdrop-blur-sm border border-white/5 rounded-2xl">
                    <div className="p-6 flex items-center gap-4" style={{ transform: "translateZ(10px)" }}>
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 shadow-[0_0_20px_hsl(270_91%_65%/0.15)]">
                        <MapPin size={20} />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-widest mb-0.5">Location</p>
                        <p className="font-medium text-foreground">{profile.location}</p>
                      </div>
                    </div>
                  </Card3D>
                </motion.div>
              )}

              {profile.email && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.15 }}
                >
                  <Card3D className="bg-card/80 backdrop-blur-sm border border-white/5 rounded-2xl cursor-pointer group"
                    strength={10}>
                    <div
                      className="p-6 flex items-center gap-4"
                      style={{ transform: "translateZ(10px)" }}
                      onClick={() => window.location.href = `mailto:${profile.email}`}
                    >
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-[0_0_20px_hsl(270_91%_65%/0.15)]">
                        <Mail size={20} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground uppercase tracking-widest mb-0.5">Email</p>
                        <p className="font-medium text-foreground truncate">{profile.email}</p>
                      </div>
                    </div>
                  </Card3D>
                </motion.div>
              )}
            </div>
          </div>

          {/* Connect card */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
            >
              <Card3D className="bg-card/80 backdrop-blur-sm border border-white/5 rounded-2xl p-8" strength={7}>
                <div style={{ transform: "translateZ(14px)" }}>
                  <h4 className="font-display text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-6">Connect</h4>
                  <div className="flex flex-col gap-3">
                    {profile.github && (
                      <a
                        href={profile.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between px-5 py-3.5 bg-secondary/60 rounded-xl text-foreground hover:bg-primary/15 hover:text-primary hover:shadow-[0_0_20px_hsl(270_91%_65%/0.2)] border border-transparent hover:border-primary/20 transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <Github size={18} />
                          <span className="font-medium text-sm">GitHub</span>
                        </div>
                        <ArrowRight size={16} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      </a>
                    )}
                    {profile.linkedin && (
                      <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between px-5 py-3.5 bg-secondary/60 rounded-xl text-foreground hover:bg-primary/15 hover:text-primary hover:shadow-[0_0_20px_hsl(270_91%_65%/0.2)] border border-transparent hover:border-primary/20 transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <Linkedin size={18} />
                          <span className="font-medium text-sm">LinkedIn</span>
                        </div>
                        <ArrowRight size={16} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      </a>
                    )}
                  </div>
                </div>
              </Card3D>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
