export default function MicroTechPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-4">Micro Tech</h1>
          <p className="text-lg text-muted-foreground">
            Small projects, experiments, and explorations in code and hardware.
          </p>
        </div>

        <div className="prose dark:prose-invert max-w-none">
          <h2>Featured Projects</h2>
          <ul>
            <li>
              <a
                href="https://github.com/sageguy09/touchosc-resolume-color-pick"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                TouchOSC Resolume Color Picker
              </a>{" "}
              - Collection of TouchOSC controllers for Resolume
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
