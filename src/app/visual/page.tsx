export default function VisualPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-4">Visual Work</h1>
          <p className="text-lg text-muted-foreground">
            Creative technology, TouchOSC controllers, Resolume, and live performance work.
          </p>
        </div>

        <div className="prose dark:prose-invert max-w-none">
          <p>
            Explore my visual performance work, including TouchOSC controllers for live shows,
            Resolume color pickers, and interactive installations.
          </p>
          <p className="text-muted-foreground">
            Follow my visual work on{" "}
            <a
              href="https://twitter.com/sage_visual"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              @sage_visual
            </a>{" "}
            and{" "}
            <a
              href="https://instagram.com/sageguy_"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              @sageguy_
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
