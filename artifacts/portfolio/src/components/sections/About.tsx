import { motion } from "framer-motion";
import { Mail, MapPin, Github, Linkedin } from "lucide-react";
import { useGetProfile } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";

export function About() {
  const { data: profile, isLoading } = useGetProfile();

  if (isLoading || !profile) return null;

  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Image Column */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-3xl -rotate-6 scale-105 transition-transform duration-500 hover:rotate-0" />
              <img
                src={profile.avatarUrl || `${import.meta.env.BASE_URL}images/avatar.png`}
                alt={profile.name}
                className="absolute inset-0 w-full h-full object-cover rounded-3xl shadow-xl z-10 border-4 border-background"
              />
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-8">
            <h2 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">About Me</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
              Driven by curiosity, fueled by coffee.
            </h3>
            
            <div className="prose prose-lg dark:prose-invert text-muted-foreground mb-8">
              <p>{profile.bio}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {profile.location && (
                <Card className="bg-muted/50 border-none shadow-none">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="p-3 bg-background rounded-full shadow-sm text-primary">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-semibold text-foreground">{profile.location}</p>
                    </div>
                  </CardContent>
                </Card>
              )}
              
              {profile.email && (
                <Card className="bg-muted/50 border-none shadow-none hover:bg-muted transition-colors cursor-pointer" onClick={() => window.location.href = `mailto:${profile.email}`}>
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="p-3 bg-background rounded-full shadow-sm text-primary">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-semibold text-foreground truncate">{profile.email}</p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            <div className="flex gap-4 mt-8">
              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-foreground text-background font-semibold hover:bg-foreground/90 transition-colors shadow-md"
                >
                  <Github size={20} />
                  <span>GitHub</span>
                </a>
              )}
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0A66C2] text-white font-semibold hover:bg-[#0A66C2]/90 transition-colors shadow-md"
                >
                  <Linkedin size={20} />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
