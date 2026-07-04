import { Mail } from "lucide-react";
import { SiGithub, SiInstagram } from "@icons-pack/react-simple-icons";
import { LinkedinIcon } from "@/components/icons";
import { socialLinks, type SocialLink } from "@/lib/data";

const icons: Record<SocialLink["icon"], React.ComponentType<{ size?: number }>> = {
  github: SiGithub,
  linkedin: LinkedinIcon,
  instagram: SiInstagram,
  mail: Mail,
};

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-6 py-8 sm:flex-row sm:justify-between">
        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} Pedro Ladeira
        </p>

        <div className="flex items-center gap-4">
          {socialLinks.map((social) => {
            const Icon = icons[social.icon];
            return (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="rounded-md border border-border p-2 text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <Icon size={18} />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}