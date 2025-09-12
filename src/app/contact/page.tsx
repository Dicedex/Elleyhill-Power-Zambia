"use client";

import { useForm } from "@formspree/react";
import { SiteLayout } from "@/components/layout";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone, User, MessageSquare, CheckCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function ContactPage() {
  // IMPORTANT: Replace with your Formspree endpoint
  const [state, handleSubmit] = useForm("YOUR_FORM_ID");

  if (state.succeeded) {
    return (
      <SiteLayout>
        <div className="container py-16 md:py-24 flex items-center justify-center">
            <Alert className="max-w-xl border-green-500">
                <CheckCircle className="h-5 w-5 text-green-500"/>
                <AlertTitle className="font-headline text-xl">Thank you for your message!</AlertTitle>
                <AlertDescription>
                    We've received your submission and will get back to you as soon as possible.
                </AlertDescription>
            </Alert>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <div className="container py-16 md:py-24">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter">
            Get In Touch
          </h1>
          <p className="max-w-2xl mx-auto mt-4 text-lg text-muted-foreground">
            We're here to help. Whether you have questions about our products,
            need a quote, or want to discuss a project, please don't hesitate to
            reach out.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 gap-y-16">
          {/* Contact Form */}
          <Card>
            <CardHeader>
              <CardTitle>Send Us a Message</CardTitle>
              <CardDescription>
                Fill out the form below and we'll get back to you as soon as
                possible.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
                    <Input
                      id="name"
                      name="name"
                      placeholder="Your Name"
                      className="pl-10"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
                    <Input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
                  <Input
                    id="phone"
                    type="tel"
                    name="phone"
                    placeholder="Phone Number (Optional)"
                    className="pl-10"
                  />
                </div>

                {/* Subject */}
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
                  <Input
                    id="subject"
                    name="subject"
                    placeholder="Subject"
                    className="pl-10"
                  />
                </div>

                {/* Message */}
                <div className="relative">
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Your Message"
                    rows={6}
                    className="pl-10"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={state.submitting}
                >
                  {state.submitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
                <CardDescription>
                  You can also reach us directly through the following channels.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <a
                  href="mailto:admin@elleyhill.co.za"
                  className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted transition-colors"
                >
                  <Mail className="h-6 w-6 text-primary" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-muted-foreground">
                      admin@elleyhill.co.za
                    </p>
                  </div>
                </a>

                <a
                  href="tel:+260974041745"
                  className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted transition-colors"
                >
                  <Phone className="h-6 w-6 text-primary" />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-muted-foreground">+260 9740 41745</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-4">
                  <MapPin className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <p className="font-semibold">Our Office</p>
                    <p className="text-muted-foreground">
                      Chrislex warehouse unit 6, Roma Park Commercial (Off
                      Zambezi Rd), Lusaka
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
