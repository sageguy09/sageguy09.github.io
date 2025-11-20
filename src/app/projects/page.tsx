import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function ProjectsPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-4">Projects</h1>
          <p className="text-lg text-muted-foreground">
            A collection of my web development, game creation, and creative technology projects.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i}>
              <CardHeader>
                <CardTitle>Project {i}</CardTitle>
                <CardDescription>Project description coming soon...</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
