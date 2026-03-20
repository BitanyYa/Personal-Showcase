import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { useGetProfile } from "@workspace/api-client-react";

export function Footer() {
  const { data: profile } = useGetProfile();
  const currentYear = new Date().getFullYear();

  const socials = [
    { icon: Github, href: profile?.github, label: "GitHub" },
    { icon: Linkedin, href: profile?.linkedin, label: "LinkedIn" },
    { icon: Mail, href: profile?.email ? `mailto:${profile.email}` : undefined, label: "Email" },
  ].filter((s) => s.href);

  return (
    <footer className="relative bg-background border-t border-white/5 py-12 overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[100px] bg-primary/5 blur-[60px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        <div className="flex flex-col items-center md:items-start gap-1.5">
          <span className="font-display font-bold text-xl text-primary drop-shadow-[0_0_10px_rgba(168,85,247,0.4)]">
            Bitanya
          </span>
          <p className="text-muted-foreground/60 text-xs font-light">
            &copy; {currentYear} Bitanya Wondimagegn. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {socials.map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target={label !== "Email" ? "_blank" : undefined}
              rel={label !== "Email" ? "noopener noreferrer" : undefined}
              aria-label={label}
              whileHover={{ scale: 1.15, rotateZ: 5 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="w-10 h-10 rounded-xl bg-secondary/60 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 hover:shadow-[0_0_20px_hsl(270_91%_65%/0.3),0_0_0_1px_hsl(270_91%_65%/0.3)] transition-colors duration-200"
            >
              <Icon size={17} />
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
}
