
import Image from "next/image";
import { PRODUCTS } from "@/data/products";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ProductsPage() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="mr-4 flex items-center gap-2">
            <Link href="/">
                <Image src="/images/logo.png" alt="Elleyhill Logo" width={180} height={180} />
            </Link>
          </div>
          <nav className="hidden md:flex items-center gap-4 text-sm font-medium">
            <Link href="/products" className="text-primary font-bold">
              Products
            </Link>
            <Link href="/#calculator" className="text-muted-foreground transition-colors hover:text-foreground">
              Calculator
            </Link>
            <Link href="/#about" className="text-muted-foreground transition-colors hover:text-foreground">
              About
            </Link>
          </nav>
          <Button asChild>
            <Link href="/#contact">
              Contact Us <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </header>

      <main className="flex-grow py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter">
              Our Products
            </h1>
            <p className="max-w-2xl mx-auto mt-4 text-lg text-muted-foreground">
              Discover our comprehensive range of high-quality solar and power backup solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.map((product) => (
              <Card key={product.name} className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg">
                <div className="relative h-56 w-full">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    style={{ objectFit: 'cover' }}
                    data-ai-hint={product.aiHint}
                  />
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle>{product.name}</CardTitle>
                    <Badge variant="secondary">{product.category}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col">
                  <CardDescription className="flex-grow">{product.description}</CardDescription>
                  <div className="mt-4">
                    <h4 className="font-semibold mb-2 text-sm">Key Features:</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      {product.features.map((feature, i) => (
                        <li key={i}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

        <footer className="container py-6 md:px-8 md:py-0 border-t">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 py-10">
            <div className="text-center md:text-left">
              <p className="text-balance text-sm leading-loose text-muted-foreground">
                Developed by <a href="https://webco-2003.web.app" target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-4">Webco</a>.
              </p>
               <p className="text-balance text-xs text-muted-foreground">© 2024 Elleyhill Power Zambia. All rights reserved.</p>
            </div>
            <div className="flex flex-col items-center md:items-end gap-2">
                <h4 className="font-semibold text-sm">Contact Information</h4>
                <a href="mailto:admin@elleyhill.co.za" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <span className="lucide lucide-mail h-4 w-4"></span>
                    <span>admin@elleyhill.co.za</span>
                </a>
                <a href="tel:+260974041745" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <span className="lucide lucide-phone h-4 w-4"></span>
                    <span>+260 9740 41745</span>
                </a>
                 <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="lucide lucide-map-pin h-4 w-4"></span>
                    <span>Chrislex warehouse unit 6, Roma Park Commercial (Off Zambezi Rd), Lusaka</span>
                </div>
            </div>
          </div>
        </footer>
    </div>
  );
}
