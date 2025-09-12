
"use client";

import { useState } from "react";
import { SiteLayout } from "@/components/layout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSendMessage = () => {
    let body = `Name: ${name}\nEmail: ${email}`;
    if (phone) {
      body += `\nPhone: ${phone}`;
    }
    body += `\n\nMessage:\n${message}`;
    
    const mailtoLink = `mailto:ezzy@greenrich.co.za?subject=${encodeURIComponent(
      `[Contact Form] ${subject}`
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
  };


  return (
    <SiteLayout>
      <div className="container py-16 md:py-24">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter">
            Get In Touch
          </h1>
          <p className="max-w-2xl mx-auto mt-4 text-lg text-muted-foreground">
            We're here to help. Whether you have questions about our products, need a quote, or want to discuss a project, please don't hesitate to reach out.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <Card>
            <CardHeader>
              <CardTitle>Send Us a Message</CardTitle>
              <CardDescription>Fill out the form below and we'll get back to you as soon as possible.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} />
                  <Input type="email" placeholder="Your Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                 <Input type="tel" placeholder="Phone Number (Optional)" value={phone} onChange={(e) => setPhone(e.target.value)} />
                <Input placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
                <Textarea placeholder="Your Message" rows={6} value={message} onChange={(e) => setMessage(e.target.value)} />
                <Button onClick={handleSendMessage} size="lg" className="w-full">Send Message</Button>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
                <CardDescription>You can also reach us directly through the following channels.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <a href="mailto:admin@elleyhill.co.za" className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted transition-colors">
                  <Mail className="h-6 w-6 text-primary" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-muted-foreground">admin@elleyhill.co.za</p>
                  </div>
                </a>
                <a href="tel:+260974041745" className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted transition-colors">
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
                    <p className="text-muted-foreground">Chrislex warehouse unit 6, Roma Park Commercial (Off Zambezi Rd), Lusaka</p>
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
