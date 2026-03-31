import { Code2, Palette, Rocket, Users, Briefcase, GraduationCap } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const skills = [
  {
    icon: Code2,
    title: "Frontend Development",
    description: "Building responsive web applications with React, Next.js, and TypeScript.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Creating intuitive interfaces with attention to detail and user experience.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description: "Optimizing applications for speed, accessibility, and SEO visibility.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working effectively with teams using modern development workflows.",
  },
]

const technologies = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Tailwind CSS",
  "Git",
  "REST APIs",
  "PostgreSQL",
  "MongoDB",
]

const experiences = [
  {
    icon: Briefcase,
    title: "Web Developer",
    company: "Freelance",
    period: "2023 - Present",
  },
  {
    icon: GraduationCap,
    title: "Computer Science",
    company: "University",
    period: "2020 - 2024",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-sm font-semibold text-accent uppercase tracking-wide mb-3">
            About Me
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
            Passionate Developer & Designer
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            I&apos;m Mark Donald Layon, a web developer with a focus on creating beautiful, 
            functional, and user-centered digital experiences. With a strong foundation 
            in both frontend and backend technologies, I bring ideas to life through 
            clean code and thoughtful design.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto mb-16">
          {experiences.map((exp) => (
            <Card key={exp.title} className="bg-card border-border">
              <CardContent className="pt-6 flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-lg shrink-0">
                  <exp.icon className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{exp.title}</h3>
                  <p className="text-sm text-muted-foreground">{exp.company}</p>
                  <p className="text-xs text-muted-foreground mt-1">{exp.period}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="mb-16">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-8 text-center">
            What I Do
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill) => (
              <Card key={skill.title} className="bg-card border-border hover:border-accent/50 transition-colors group">
                <CardContent className="pt-6">
                  <div className="p-3 bg-accent/10 rounded-lg w-fit mb-4 group-hover:bg-accent/20 transition-colors">
                    <skill.icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{skill.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {skill.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Technologies */}
        <div className="text-center">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-6">
            Technologies I Work With
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-card border border-border rounded-full text-sm font-medium text-foreground hover:border-accent/50 hover:bg-accent/5 transition-colors cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
