
"use client";

import { GreenrichCalculator } from "@/components/greenrich-calculator";

export default function Home(props: {}) {
  return (
    <div className="min-h-screen w-full">
      <header className="sticky top-0 z-10 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center">
          <div className="mr-4 flex items-center">
            <span className="font-headline text-xl font-bold">Greenrich Calculator</span>
          </div>
        </div>
      </header>
      <main className="container mx-auto py-8 px-4">
        <section className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter">
            Your Solar Power Journey Starts Here
          </h1>
          <p className="max-w-3xl mx-auto mt-4 text-lg text-muted-foreground">
            Easily estimate your solar energy requirements. Add your appliances, specify your needs, and get an instant, detailed report on the ideal inverter and battery setup for you.
          </p>
        </section>
        <GreenrichCalculator />
      </main>
      <footer className="container py-6 md:px-8 md:py-0">
          <div className="flex flex-col items-center justify-center gap-4 py-10 md:h-24 md:flex-row">
            <p className="text-balance text-center text-sm leading-loose text-muted-foreground">
              Developed by <a href="https://webco-2003.web.app" target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-4">Webco</a>. © 2024 All rights reserved.
            </p>
          </div>
        </footer>
    </div>
  );
}
