export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-4">About Me</h1>
          <p className="text-lg text-muted-foreground">
            Full-stack developer and creative technologist
          </p>
        </div>

        <div className="prose dark:prose-invert max-w-none">
          <p>
            I&apos;m a full-stack developer passionate about building modern web applications
            and exploring creative technology. My work spans from game development to
            visual performance tools.
          </p>

          <h2>Skills & Technologies</h2>
          <ul>
            <li>React, Next.js, TypeScript</li>
            <li>Node.js, PostgreSQL</li>
            <li>Game development with React</li>
            <li>TouchOSC and Resolume for live performances</li>
          </ul>

          <h2>Connect</h2>
          <p>
            Find me on GitHub, Twitter, LinkedIn, and Instagram. Always open to
            interesting projects and collaborations.
          </p>
        </div>
      </div>
    </div>
  );
}
