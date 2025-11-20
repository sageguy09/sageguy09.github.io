"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ArrowRight, Code, Palette, Cpu } from "lucide-react";
import { siteConfig } from "@/config/site";

const projects = [
  {
    title: "5-In-A-Row",
    description: "Strategic board game with AI opponent. Built with React and game logic validation.",
    icon: Code,
    tags: ["React", "TypeScript", "Game Logic"],
    href: "/projects/5-in-a-row",
  },
  {
    title: "Euchre500",
    description: "Card game tracker with multiplayer support. Full-stack application.",
    icon: Code,
    tags: ["Full-stack", "React", "Node.js"],
    href: "/projects/euchre500",
  },
  {
    title: "Pintrecipe",
    description: "Modern recipe web app with search and organization features.",
    icon: Code,
    tags: ["Next.js", "PostgreSQL", "Prisma"],
    href: "/projects/pintrecipe",
  },
];

const features = [
  {
    title: "Full-stack Development",
    description: "Building modern web applications with React, Next.js, and TypeScript.",
    icon: Code,
  },
  {
    title: "Visual Work",
    description: "Creative technology with TouchOSC, Resolume, and interactive performances.",
    icon: Palette,
  },
  {
    title: "Micro Tech",
    description: "Experiments and explorations in code, hardware, and creative tools.",
    icon: Cpu,
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-24 md:py-32">
        <div className="flex flex-col items-center text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              Full-stack Developer
              <br />
              <span className="text-primary">Creative Technologist</span>
            </h1>
            <p className="mx-auto max-w-[700px] text-lg text-muted-foreground sm:text-xl">
              Building modern web applications, interactive experiences, and exploring the
              intersection of code and creativity.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/projects">
              <Button size="lg">
                View Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline">
                About Me
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="relative overflow-hidden">
              <CardHeader>
                <feature.icon className="h-10 w-10 text-primary mb-4" />
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">Featured Projects</h2>
            <p className="text-muted-foreground">
              A selection of my recent work in web development and game creation.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <Card key={project.title} className="flex flex-col hover:shadow-lg transition-shadow">
                <CardHeader>
                  <project.icon className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-end">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="flex justify-center">
            <Link href="/projects">
              <Button variant="outline">
                View All Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="flex flex-col items-center text-center space-y-4">
            <h2 className="text-3xl font-bold tracking-tight">Let&apos;s Connect</h2>
            <p className="max-w-[600px] text-muted-foreground">
              Interested in collaborating or want to chat about tech, games, or creative coding?
            </p>
            <div className="flex gap-4">
              <Link href={siteConfig.links.github} target="_blank">
                <Button>GitHub</Button>
              </Link>
              <Link href={siteConfig.links.twitter} target="_blank">
                <Button variant="outline">Twitter</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
