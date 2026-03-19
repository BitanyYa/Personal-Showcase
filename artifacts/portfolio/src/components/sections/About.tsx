import { motion } from "framer-motion";
import { Mail, MapPin, Github, Linkedin, ArrowRight } from "lucide-react";
import { useGetProfile } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";

export function About() {
  const { data: profile, isLoading } = useGetProfile();

  if (isLoading || !profile) return null;

  return (
    <section id="about" className="py-24 bg-secondary/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-12"
        >
          {/* Header */}
          <div className="text-center md:text-left">
            <h2 className="text-sm font-display text-primary font-semibold tracking-widest uppercase mb-3">
              About Me
            </h2>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground">
              Driven by curiosity, <br className="hidden md:block"/> fueled by logic.
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Content Column */}
            <div className="lg:col-span-8">
              <Card className="bg-card border border-border/50 rounded-2xl shadow-sm mb-8 overflow-hidden">
                <CardContent className="p-8 md:p-10">
                  <div className="prose prose-lg text-foreground/80 font-light">
                    <p className="font-sans leading-relaxed text-lg">{profile.bio}</p>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {profile.location && (
                  <Card className="bg-card border border-border/50 rounded-2xl shadow-sm">
                    <CardContent className="p-6 flex items-center gap-5">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <MapPin size={22} />
                      </div>
                      <div>
                        <p className="text-sm font-display text-muted-foreground uppercase tracking-wide">Location</p>
                        <p className="font-sans font-medium text-foreground">{profile.location}</p>
                      </div>
                    </CardContent>
                  </Card>
                )}
                
                {profile.email && (
                  <Card 
                    className="bg-card border border-border/50 rounded-2xl shadow-sm hover:border-primary/30 hover:shadow-md transition-all cursor-pointer group" 
                    onClick={() => window.location.href = `mailto:${profile.email}`}
                  >
                    <CardContent className="p-6 flex items-center gap-5">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <Mail size={22} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-display text-muted-foreground uppercase tracking-wide">Email</p>
                        <p className="font-sans font-medium text-foreground truncate">{profile.email}</p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>

            {/* Social Links Column */}
            <div className="lg:col-span-4 flex flex-col gap-6 bg-card border border-border/50 rounded-2xl p-8 shadow-sm">
              <h4 className="font-display text-lg font-semibold text-foreground mb-2">Connect</h4>
              
              <div className="flex flex-col gap-4">
                {profile.github && (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-6 py-4 bg-muted/50 rounded-xl text-foreground font-medium hover:bg-primary hover:text-primary-foreground transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <Github size={20} />
                      <span>GitHub</span>
                    </div>
                    <ArrowRight size={18} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </a>
                )}
                {profile.linkedin && (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-6 py-4 bg-muted/50 rounded-xl text-foreground font-medium hover:bg-primary hover:text-primary-foreground transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <Linkedin size={20} />
                      <span>LinkedIn</span>
                    </div>
                    <ArrowRight size={18} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
