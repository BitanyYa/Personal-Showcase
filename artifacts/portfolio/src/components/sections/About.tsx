import { motion } from "framer-motion";
import { Mail, MapPin, Github, Linkedin, Terminal } from "lucide-react";
import { useGetProfile } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";

export function About() {
  const { data: profile, isLoading } = useGetProfile();

  if (isLoading || !profile) return null;

  return (
    <section id="about" className="py-24 bg-background relative border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-12"
        >
          {/* Header */}
          <div>
            <h2 className="text-sm font-display text-primary uppercase tracking-wider mb-2 flex items-center gap-2">
              <Terminal size={16} /> ~/about
            </h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              Driven by curiosity, fueled by logic.
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Content Column */}
            <div className="lg:col-span-8">
              <Card className="bg-card border-l-4 border-l-primary border-t-0 border-r-0 border-b-0 rounded-none shadow-none mb-8 p-6">
                <CardContent className="p-0">
                  <div className="prose prose-lg dark:prose-invert text-muted-foreground">
                    <p className="font-sans leading-relaxed">{profile.bio}</p>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {profile.location && (
                  <Card className="bg-muted/50 border border-border rounded-none shadow-none">
                    <CardContent className="p-4 flex items-center gap-4">
                      <div className="text-primary font-display">
                        <MapPin size={20} />
                      </div>
                      <div>
                        <p className="text-xs font-display text-muted-foreground uppercase">Location</p>
                        <p className="font-sans font-medium text-foreground">{profile.location}</p>
                      </div>
                    </CardContent>
                  </Card>
                )}
                
                {profile.email && (
                  <Card className="bg-muted/50 border border-border rounded-none shadow-none hover:border-primary/50 transition-colors cursor-pointer group" onClick={() => window.location.href = `mailto:${profile.email}`}>
                    <CardContent className="p-4 flex items-center gap-4">
                      <div className="text-primary font-display group-hover:animate-pulse">
                        <Mail size={20} />
                      </div>
                      <div>
                        <p className="text-xs font-display text-muted-foreground uppercase">Email</p>
                        <p className="font-sans font-medium text-foreground truncate">{profile.email}</p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>

            {/* Social Links Column */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <h4 className="font-display text-sm text-primary mb-2">// Network Links</h4>
              
              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-3 border border-border bg-card text-foreground font-display text-sm hover:border-primary hover:shadow-[0_0_10px_rgba(0,255,204,0.2)] transition-all group"
                >
                  <Github size={18} className="text-primary" />
                  <span>github.com/Bitanya</span>
                </a>
              )}
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-3 border border-border bg-card text-foreground font-display text-sm hover:border-primary hover:shadow-[0_0_10px_rgba(0,255,204,0.2)] transition-all group"
                >
                  <Linkedin size={18} className="text-primary" />
                  <span>linkedin.com/in/Bitanya</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
