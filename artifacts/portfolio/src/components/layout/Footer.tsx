import { Github, Linkedin, Mail } from "lucide-react";
import { useGetProfile } from "@workspace/api-client-react";

export function Footer() {
  const { data: profile } = useGetProfile();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border/50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-display font-bold text-xl tracking-tight text-primary drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]">Bitanya</span>
          <p className="text-muted-foreground text-sm font-sans font-light">
            &copy; {currentYear} Bitanya Wondimagegn. All rights reserved.
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          {profile?.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-card hover:text-primary hover:shadow-[0_0_0_2px_hsl(270_91%_65%),0_0_15px_hsl(270_91%_65%/0.5)] transition-all"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
          )}
          {profile?.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-card hover:text-primary hover:shadow-[0_0_0_2px_hsl(270_91%_65%),0_0_15px_hsl(270_91%_65%/0.5)] transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
          )}
          {profile?.email && (
            <a
              href={`mailto:${profile.email}`}
              className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-card hover:text-primary hover:shadow-[0_0_0_2px_hsl(270_91%_65%),0_0_15px_hsl(270_91%_65%/0.5)] transition-all"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
