import { Github, Linkedin, Mail } from "lucide-react";
import { useGetProfile } from "@workspace/api-client-react";

export function Footer() {
  const { data: profile } = useGetProfile();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/50 border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <h2 className="font-display font-bold text-2xl mb-6">
          {profile?.name || "Portfolio"}<span className="text-primary">.</span>
        </h2>
        
        <div className="flex space-x-6 mb-8">
          {profile?.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-background border border-border text-foreground hover:border-primary hover:text-primary transition-all shadow-sm hover:shadow-md hover:-translate-y-1"
            >
              <Github size={20} />
            </a>
          )}
          {profile?.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-background border border-border text-foreground hover:border-primary hover:text-primary transition-all shadow-sm hover:shadow-md hover:-translate-y-1"
            >
              <Linkedin size={20} />
            </a>
          )}
          {profile?.email && (
            <a
              href={`mailto:${profile.email}`}
              className="p-3 rounded-full bg-background border border-border text-foreground hover:border-primary hover:text-primary transition-all shadow-sm hover:shadow-md hover:-translate-y-1"
            >
              <Mail size={20} />
            </a>
          )}
        </div>
        
        <p className="text-muted-foreground text-sm">
          &copy; {currentYear} {profile?.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
