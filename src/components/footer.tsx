import Link from "next/link";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/Nishanth-kalluri",
    icon: Github,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/nishanth-kalluri",
    icon: Linkedin,
  },
  {
    name: "Twitter",
    href: "https://twitter.com/nishanth_kalluri",
    icon: Twitter,
  },
  {
    name: "Email",
    href: "mailto:nishanth@example.com",
    icon: Mail,
  },
];

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="mb-4 text-lg font-semibold">Nishanth Kalluri</h3>
            <p className="text-sm text-muted-foreground">
              Software Engineer specializing in Backend, Distributed Systems, and AI
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <div className="flex flex-col gap-2 text-sm">
              <Link href="/blog" className="text-muted-foreground hover:text-foreground">
                Blog
              </Link>
              <Link href="/projects" className="text-muted-foreground hover:text-foreground">
                Projects
              </Link>
              <Link href="/experience" className="text-muted-foreground hover:text-foreground">
                Experience
              </Link>
              <Link href="/contact" className="text-muted-foreground hover:text-foreground">
                Contact
              </Link>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Connect</h3>
            <div className="flex gap-4">
              {socialLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground"
                >
                  <link.icon className="h-5 w-5" />
                  <span className="sr-only">{link.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Nishanth Kalluri. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
