import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heading, Text } from "@/components/design/typography";

export default function TestPage() {
  return (
    <div className="min-h-screen bg-bg-1 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <Heading as="h1">Component Test Page</Heading>
        
        <section>
          <Heading as="h2" className="mb-4">Badges</Heading>
          <div className="flex flex-wrap gap-4">
            <Badge variant="default">Default</Badge>
            <Badge variant="accent">Accent</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="error">Error</Badge>
          </div>
        </section>

        <section>
          <Heading as="h2" className="mb-4">Buttons</Heading>
          <div className="flex flex-wrap gap-4">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="accent">Accent</Button>
          </div>
        </section>

        <section>
          <Heading as="h2" className="mb-4">Typography</Heading>
          <div className="space-y-4">
            <Heading as="h1">Heading 1</Heading>
            <Heading as="h2">Heading 2</Heading>
            <Heading as="h3">Heading 3</Heading>
            <Text variant="body">Body text</Text>
            <Text variant="caption">Caption text</Text>
          </div>
        </section>

        <section>
          <Heading as="h2" className="mb-4">Colors</Heading>
          <div className="grid grid-cols-4 gap-4">
            <div className="h-20 bg-primary rounded-lg flex items-center justify-center text-white">Primary</div>
            <div className="h-20 bg-secondary rounded-lg flex items-center justify-center text-white">Secondary</div>
            <div className="h-20 bg-accent rounded-lg flex items-center justify-center text-white">Accent</div>
            <div className="h-20 bg-bg-1 rounded-lg flex items-center justify-center border">BG 1</div>
          </div>
        </section>
      </div>
    </div>
  );
}

