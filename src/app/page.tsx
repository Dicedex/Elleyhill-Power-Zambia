
"use client";

import Image from "next/image";
import { ElleyhillCalculator } from "@/components/elleyhill-calculator";
import { Mail, MapPin, Phone } from "lucide-react";

// Define the Home component which receives search parameters
export default function Home(props: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  return (
    // Main container div with styling for minimum height and full width
    <div className="min-h-screen w-full flex flex-col">
      {/* Header section with sticky positioning, border, and background blur */}
      <header className="sticky top-0 z-10 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        {/* Container for header content with centered items */}
        <div className="container flex h-16 items-center">
          {/* Logo and potential site title section */}
          <div className="mr-4 flex items-center gap-2">
            {/* Elleyhill Logo image */}
            <Image src="/images/logo.png" alt="Elleyhill Logo" width={180} height={180} />
            {/* Placeholder for a text span, currently empty */}
            <span className="font-headline text-xl font-bold"> </span>
          </div>
        </div>
      </header>
      {/* Main content area with padding, margin auto for centering, and flex-grow */}
      <main className="container mx-auto py-8 px-4 flex-grow">
        {/* Section for the main heading and description */}
        <section className="text-center mb-12">
          {/* Main heading for the page */}
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter">
            Your Solar Power Journey Starts Here
          </h1>
          {/* Description paragraph */}
          <p className="max-w-3xl mx-auto mt-4 text-lg text-muted-foreground">
            Easily estimate your solar energy requirements. Add your appliances, specify your needs, and get an instant, detailed report on the ideal inverter and battery setup for you.
          </p>
        </section>
        {/* Elleyhill Calculator component */}
        <ElleyhillCalculator />
      </main>
      {/* Footer section with padding, border-top, and responsive styling */}
      <footer className="container py-6 md:px-8 md:py-0 border-t">
          {/* Flex container for footer content, with responsive column/row flow */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 py-10">
            {/* Copyright and developer information section */}
            <div className="text-center md:text-left">
              {/* Developer credit with link */}
              <p className="text-balance text-sm leading-loose text-muted-foreground">
                Developed by <a href="https://webco-2003.web.app" target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-4">Webco</a>.
              </p>
               {/* Copyright text */}
               <p className="text-balance text-xs text-muted-foreground">© 2024 Elleyhill. All rights reserved.</p>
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
