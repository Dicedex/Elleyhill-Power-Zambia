
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Mail, MapPin, Phone, ArrowRight, Menu, ChevronDown, Facebook, Instagram } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { PRODUCTS } from "@/data/products";
import { ThemeToggle } from "./theme-toggle";
import { Icons } from "./icons";

const productCategories = [...Array.from(new Set(PRODUCTS.map((p) => p.category)))];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="mr-4 flex items-center gap-2">
          <Link href="/">
              <Image src="/images/logo.png" alt="Elleyhill Logo" width={180} height={180} />
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-4 text-sm font-medium">
            <Link href="/" className="text-muted-foreground transition-colors hover:text-foreground">
              Home
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground focus:outline-none">
                Products <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild>
                    <Link href="/products">All Products</Link>
                </DropdownMenuItem>
                {productCategories.map((category) => (
                  <DropdownMenuItem key={category} asChild>
                    <Link href={`/products?category=${category}`}>{category}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <Link href="/services" className="text-muted-foreground transition-colors hover:text-foreground">
              Services
            </Link>
            <Link href="/#calculator" className="text-muted-foreground transition-colors hover:text-foreground">
              Calculator
            </Link>
            <Link href="/#about" className="text-muted-foreground transition-colors hover:text-foreground">
              About
            </Link>
             <Link href="/contact" className="text-muted-foreground transition-colors hover:text-foreground">
              Contact
            </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild className="hidden md:inline-flex">
              <Link href="/contact">
                Contact Us <ArrowRight className="ml-2" />
              </Link>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open main menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <div className="flex flex-col gap-6 pt-10">
                <Link href="/" className="flex items-center gap-2">
                  <Image src="/images/logo.png" alt="Elleyhill Logo" width={150} height={150} />
                </Link>
                <nav className="flex flex-col gap-4">
                  <Link href="/" className="font-medium text-lg">Home</Link>
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="products" className="border-b-0">
                      <AccordionTrigger className="font-medium text-lg py-2 hover:no-underline">Products</AccordionTrigger>
                      <AccordionContent className="pl-4">
                        <div className="flex flex-col gap-2 pt-2">
                           <Link href="/products" className="text-muted-foreground">All Products</Link>
                          {productCategories.map((category) => (
                            <Link key={category} href={`/products?category=${category}`} className="text-muted-foreground">{category}</Link>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                  <Link href="/services" className="font-medium text-lg">Services</Link>
                  <Link href="/#calculator" className="font-medium text-lg">Calculator</Link>
                  <Link href="/#about" className="font-medium text-lg">About</Link>
                  <Link href="/contact" className="font-medium text-lg">Contact</Link>
                </nav>
                <Button asChild>
                    <Link href="/contact">
                      Contact Us <ArrowRight className="ml-2" />
                    </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
    return (
        <footer id="contact" className="border-t bg-background">
          <div className="container py-12">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div>
                    <h4 className="font-semibold text-lg mb-4">Elleyhill Power Zambia</h4>
                    <p className="text-sm text-muted-foreground">
                        Powering a Brighter, Greener Future with top-tier solar solutions.
                    </p>
                    <div className="mt-4 flex items-center gap-4">
                      <ThemeToggle />
                       <div className="flex items-center gap-3">
                            <a href="#" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                                <Facebook className="h-5 w-5" />
                                <span className="sr-only">Facebook</span>
                            </a>
                             <a href="#" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                                <Instagram className="h-5 w-5" />
                                <span className="sr-only">Instagram</span>
                            </a>
                             <a href="#" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                                <Icons.tiktok className="h-5 w-5" />
                                <span className="sr-only">TikTok</span>
                            </a>
                        </div>
                    </div>
                    <div className="mt-4 text-center md:text-left">
                        <p className="text-balance text-xs text-muted-foreground">© 2024 Elleyhill Power Zambia. All rights reserved.</p>
                          <p className="text-balance text-sm leading-loose text-muted-foreground">
                              Designed by <a href="https://webco-2003.web.app" target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-4">Webco</a>.
                          </p>
                    </div>
                </div>
                 <div>
                    <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
                     <ul className="space-y-2 text-sm">
                        <li><Link href="/#about" className="text-muted-foreground hover:text-primary">About Us</Link></li>
                        <li><Link href="/products" className="text-muted-foreground hover:text-primary">Products</Link></li>
                        <li><Link href="/services" className="text-muted-foreground hover:text-primary">Services</Link></li>
                        <li><Link href="/#calculator" className="text-muted-foreground hover:text-primary">Solar Calculator</Link></li>
                        <li><Link href="/contact" className="text-muted-foreground hover:text-primary">Contact</Link></li>
                    </ul>
                </div>
                 <div>
                    <h4 className="font-semibold text-lg mb-4">Legal & Support</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="/terms" className="text-muted-foreground hover:text-primary">Terms & Conditions</Link></li>
                        <li><Link href="/privacy" className="text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
                        <li><Link href="/warranty" className="text-muted-foreground hover:text-primary">Warranty Claims</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold text-lg mb-4">Contact Information</h4>
                    <address className="not-italic text-sm space-y-2">
                        <a href="mailto:admin@elleyhill.co.za" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                            <Mail className="h-4 w-4" />
                            <span>admin@elleyhill.co.za</span>
                        </a>
                        <a href="tel:+260974041745" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                            <Phone className="h-4 w-4" />
                            <span>+260 9740 41745</span>
                        </a>
                         <div className="flex items-start gap-2 text-muted-foreground">
                            <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                            <span>Chrislex warehouse unit 6, Roma Park Commercial (Off Zambezi Rd), Lusaka</span>
                        </div>
                    </address>
                </div>
            </div>
          </div>
        </footer>
    );
}


export function SiteLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen w-full flex flex-col bg-background">
            <SiteHeader />
            <main className="flex-grow">
                {children}
            </main>
            <SiteFooter />
        </div>
    );
}
