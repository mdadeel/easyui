import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@easyui/react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@easyui/react";

export default function CarouselExample() {
  return (
    <Carousel label="Feature highlights">
      <CarouselContent>
        <CarouselItem>
          <Card>
            <CardHeader>
              <CardTitle>Lightning Fast</CardTitle>
              <CardDescription>Optimized for performance with minimal overhead</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Built on native browser APIs with zero runtime dependencies for animations.</p>
            </CardContent>
          </Card>
        </CarouselItem>
        <CarouselItem>
          <Card>
            <CardHeader>
              <CardTitle>Fully Accessible</CardTitle>
              <CardDescription>WCAG 2.1 AA compliant out of the box</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Semantic HTML, keyboard navigation, and screen reader support built in.</p>
            </CardContent>
          </Card>
        </CarouselItem>
        <CarouselItem>
          <Card>
            <CardHeader>
              <CardTitle>Themeable Design</CardTitle>
              <CardDescription>CSS custom properties for complete customization</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Adapt to any brand with design tokens — no CSS-in-JS required.</p>
            </CardContent>
          </Card>
        </CarouselItem>
        <CarouselItem>
          <Card>
            <CardHeader>
              <CardTitle>TypeScript Native</CardTitle>
              <CardDescription>Full type inference and strict mode compatible</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Catch bugs at compile time with precise component prop types.</p>
            </CardContent>
          </Card>
        </CarouselItem>
        <CarouselItem>
          <Card>
            <CardHeader>
              <CardTitle>Composable API</CardTitle>
              <CardDescription>shadcn-style composition for maximum flexibility</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Compose Carousel, CarouselContent, CarouselItem, Previous, Next as needed.</p>
            </CardContent>
          </Card>
        </CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}