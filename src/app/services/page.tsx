
import { SiteLayout } from "@/components/layout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wrench, Sun, Wind, ShieldCheck, Leaf } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: <Wrench className="h-10 w-10 text-primary" />,
    title: "Solar Panel Installation",
    description: "Expert installation of high-efficiency solar panel systems for residential, commercial, and industrial clients. We handle everything from design to commissioning."
  },
  {
    icon: <Sun className="h-10 w-10 text-primary" />,
    title: "Solar Panel Cleaning",
    description: "Maximize your system's efficiency with our professional panel cleaning service. Dirty panels can significantly reduce power output. We'll get them sparkling clean."
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: "System Maintenance & Support",
    description: "Ensure your solar investment lasts. We offer comprehensive maintenance packages and prompt support to keep your system running at peak performance."
  },
  {
    icon: <Leaf className="h-10 w-10 text-primary" />,
    title: "Energy Auditing & Consultation",
    description: "Not sure where to start? Our experts can audit your energy usage and provide a detailed consultation to design the perfect solar solution for your needs."
  }
];

export default function ServicesPage() {
  return (
    <SiteLayout>
      <div className="container py-16 md:py-24">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter">
            Our Services
          </h1>
          <p className="max-w-2xl mx-auto mt-4 text-lg text-muted-foreground">
            Providing comprehensive solar solutions to power your future.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="flex flex-col">
              <CardHeader className="items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                    {service.icon}
                </div>
                <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow text-center">
                <CardDescription>{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
            <h2 className="font-headline text-3xl font-bold">Ready to Go Solar?</h2>
            <p className="max-w-xl mx-auto mt-2 text-muted-foreground">
                Contact us today for a free consultation and quote. Let's build a sustainable energy solution together.
            </p>
            <Button size="lg" asChild className="mt-6">
                <Link href="/contact">
                    Get in Touch
                </Link>
            </Button>
        </div>
      </div>
    </SiteLayout>
  );
}
