
"use client";

import Image from "next/image";
import Link from "next/link";
import { ElleyhillCalculator } from "@/components/elleyhill-calculator";
import { Mail, MapPin, Phone, ArrowRight, Sun, Battery, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

// Define the Home component which receives search parameters
export default function Home(props: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  return (
    // Main container div with styling for minimum height and full width
    <div className="min-h-screen w-full flex flex-col bg-background">
      {/* Header section with sticky positioning, border, and background blur */}
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        {/* Container for header content with centered items */}
        <div className="container flex h-16 items-center justify-between">
          {/* Logo and potential site title section */}
          <div className="mr-4 flex items-center gap-2">
            {/* Elleyhill Logo image */}
            <Link href="/">
                <Image src="/images/logo.png" alt="Elleyhill Logo" width={180} height={180} />
            </Link>
          </div>
            <nav className="hidden md:flex items-center gap-4 text-sm font-medium">
                <Link href="/products" className="text-muted-foreground transition-colors hover:text-foreground">
                Products
                </Link>
                <a href="#calculator" className="text-muted-foreground transition-colors hover:text-foreground">
                Calculator
                </a>
                <a href="#about" className="text-muted-foreground transition-colors hover:text-foreground">
                About
                </a>
            </nav>
            <Button asChild>
                <a href="#contact">
                Contact Us <ArrowRight className="ml-2" />
                </a>
            </Button>
        </div>
      </header>
      
      {/* Main content area with flex-grow */}
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[60vh] flex items-center justify-center text-center bg-primary text-primary-foreground">
          <div className="container px-4">
            <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter">
              Powering a Brighter, Greener Future
            </h1>
            <p className="max-w-3xl mx-auto mt-4 text-lg md:text-xl">
              Elleyhill provides top-tier solar solutions, from high-efficiency panels to robust battery systems, tailored for your home and business.
            </p>
            <div className="mt-8">
              <Button size="lg" variant="secondary" onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })}>
                Estimate Your Needs <ArrowRight className="ml-2" />
              </Button>
            </div>
          </div>
        </section>

        {/* About Us Section */}
        <section id="about" className="py-16 md:py-24 bg-background">
          <div className="container grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-headline text-3xl md:text-4xl font-bold">About Elleyhill</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                At Elleyhill, we are dedicated to providing reliable and sustainable energy solutions. With years of experience in the solar industry, we specialize in designing and installing high-quality solar power systems for residential, commercial, and industrial clients. Our mission is to empower our communities with clean energy, reducing both electricity costs and carbon footprints.
              </p>
              <p className="mt-4 text-muted-foreground">
                We believe in quality and customer satisfaction, offering personalized service to ensure your solar journey is seamless and rewarding.
              </p>
            </div>
            <div className="relative h-80 rounded-lg overflow-hidden shadow-lg">
                <Image 
                    src="https://picsum.photos/600/400"
                    alt="Elleyhill team"
                    fill
                    style={{objectFit: 'cover'}}
                    data-ai-hint="company team"
                />
            </div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="py-16 md:py-24 bg-secondary">
            <div className="container">
                <div className="text-center mb-12">
                    <h2 className="font-headline text-3xl md:text-4xl font-bold">Featured Products</h2>
                    <p className="max-w-2xl mx-auto mt-4 text-lg text-secondary-foreground">
                        Explore our range of high-performance solar products designed for efficiency and durability.
                    </p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    <Card>
                        <CardHeader>
                            <div className="flex justify-center mb-4">
                                <Sun className="h-12 w-12 text-primary" />
                            </div>
                            <CardTitle className="text-center">Solar Panels</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <CardDescription className="text-center">
                                Our Tier-1 solar panels offer maximum efficiency and a 25-year performance warranty, ensuring you get the most out of every ray of sunlight.
                            </CardDescription>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <div className="flex justify-center mb-4">
                                <Battery className="h-12 w-12 text-primary" />
                            </div>
                            <CardTitle className="text-center">Battery Storage</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <CardDescription className="text-center">
                                Secure your energy independence with our advanced lithium-ion battery solutions. Store excess energy for use during outages or at night.
                            </CardDescription>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <div className="flex justify-center mb-4">
                                <Zap className="h-12 w-12 text-primary" />
                            </div>
                            <CardTitle className="text-center">Inverters</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <CardDescription className="text-center">
                                High-efficiency inverters that form the heart of your solar system, converting DC power from your panels into usable AC power for your home or business.
                            </CardDescription>
                        </CardContent>
                    </Card>
                </div>
                 <div className="text-center mt-12">
                    <Button size="lg" asChild>
                        <Link href="/products">
                            See All Products <ArrowRight className="ml-2" />
                        </Link>
                    </Button>
                </div>
            </div>
        </section>

        {/* Calculator Section */}
        <section id="calculator" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto">
            {/* Section for the main heading and description */}
            <div className="text-center mb-12">
              {/* Main heading for the page */}
              <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter">
                Your Solar Power Journey Starts Here
              </h2>
              {/* Description paragraph */}
              <p className="max-w-3xl mx-auto mt-4 text-lg text-muted-foreground">
                Easily estimate your solar energy requirements. Add your appliances, specify your needs, and get an instant, detailed report on the ideal inverter and battery setup for you.
              </p>
            </div>
            {/* Elleyhill Calculator component */}
            <ElleyhillCalculator />
          </div>
        </section>
      </main>

      {/* Footer section with padding, border-top, and responsive styling */}
      <footer id="contact" className="container py-6 md:px-8 md:py-0 border-t">
          {/* Flex container for footer content, with responsive column/row flow */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 py-10">
            {/* Copyright and developer information section */}
            <div className="text-center md:text-left">
              {/* Developer credit with link */}
              <p className="text-balance text-sm leading-loose text-muted-foreground">
                Developed by <a href="https://webco-2003.web.app" target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-4">Webco</a>.
              </p>
               {/* Copyright text */}
               <p className="text-balance text-xs text-muted-foreground">© 2024 Elleyhill Power Zambia. All rights reserved.</p>
            </div>
            {/* Contact information section */}
            <div className="flex flex-col items-center md:items-end gap-2">
                {/* Contact Information heading */}
                <h4 className="font-semibold text-sm">Contact Information</h4>
                {/* Email contact link */}
                <a href="mailto:admin@elleyhill.co.za" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <Mail className="h-4 w-4" />
                    <span>admin@elleyhill.co.za</span>
                </a>
                {/* Phone contact link */}
                <a href="tel:+260974041745" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <Phone className="h-4 w-4" />
                    <span>+260 9740 41745</span>
                </a>
                 {/* Address display */}
                 <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>Chrislex warehouse unit 6, Roma Park Commercial (Off Zambezi Rd), Lusaka</span>
                </div>
            </div>
          </div>
        </footer>
    </div>
  );
}
