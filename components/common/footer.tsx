"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Github, Linkedin, Mail, Heart } from "lucide-react"

const socialLinks = [
  { href: "https://github.com", label: "GitHub", icon: Github },
  { href: "https://linkedin.com", label: "LinkedIn", icon: Linkedin },
  { href: "mailto:markdonaldlayon@example.com", label: "Email", icon: Mail },
]

const footerLinks = [
  { href: "/", label: "Home", isSection: false },
  { href: "#about", label: "About", isSection: true },
  { href: "#projects", label: "Projects", isSection: true },
  { href: "/blog", label: "Blog", isSection: false },
  { href: "#contact", label: "Contact", isSection: true },
]

export function Footer() {
  const currentYear = new Date().getFullYear()
  const pathname = usePathname()

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, isSection: boolean) => {
    if (isSection && pathname === "/") {
      e.preventDefault()
      const targetId = href.replace("#", "")
      const element = document.getElementById(targetId)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }
  }

  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link 
              href="/" 
              className="font-serif text-2xl font-bold tracking-tight text-foreground hover:text-accent transition-colors"
            >
              Portfolio
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Building digital experiences with clean code and thoughtful design. Let&apos;s create something amazing together.
            </p>
            {/* Social Links */}
            <div className="flex gap-3 pt-2">
              {socialLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors"
                  aria-label={link.label}
                >
                  <link.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">Navigation</h3>
            <nav className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.isSection && pathname !== "/" ? `/${link.href}` : link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.isSection)}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">Get in Touch</h3>
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                markdonaldlayon@example.com
              </p>
              <p className="text-sm text-muted-foreground">
                Philippines
              </p>
              <div className="pt-2">
                <Link
                  href={pathname === "/" ? "#contact" : "/#contact"}
                  onClick={(e) => handleNavClick(e, "#contact", true)}
                  className="inline-flex items-center text-sm font-medium text-accent hover:text-accent/80 transition-colors"
                >
                  Send a message
                  <span className="ml-1">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} Mark Donald Layon. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Made with <Heart className="h-4 w-4 text-red-500 fill-red-500" /> in Philippines
          </p>
        </div>
      </div>
    </footer>
  )
}
