"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Droplets, ShieldCheck, Truck, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";


const phone = '923480267411';
const message = encodeURIComponent('Hi, I want to order water.');
const url = `https://wa.me/${phone}?text=${message}`;

const services = [
  {
    icon: <Droplets className="h-10 w-10 text-primary" />,
    title: "Bottled Water Delivery",
    description: "Conveniently delivered to your doorstep, perfect for families and small offices.",
  },
  {
    icon: <Truck className="h-10 w-10 text-primary" />,
    title: "Free Delivery",
    description: "fast and free 24 hour delivery right to your doorstep ",
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: "Quality Assured",
    description: "Our water goes through rigorous purification to ensure the highest quality.",
  },
];

const testimonials = [
  {
    name: "Aisha Ahmed",
    title: "Office Manager",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2",
    text: "AL JABAL WATER has been our trusted partner for years. Their delivery is always on time, and the water quality is exceptional. Highly recommended!",
  },
  {
    name: "Yusuf Ibrahim",
    title: "Homeowner",
    avatar: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2",
    text: "The convenience of having pure, clean water delivered to my home is fantastic. The customer service is friendly and professional.",
  },
  {
    name: "Fatima Khan",
    title: "Event Planner",
    avatar: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2",
    text: "For all our events, we rely on Al Jabal's bulk supply. They are reliable, and their team is always a pleasure to work with.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center text-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
           <Image
            src="/images/banner.jpg"
            alt="Al jabal water"
            fill
            className="object-cover"
            priority
          /> 
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative z-10 p-4">
          <h1 className="text-4xl md:text-7xl font-bold tracking-tight text-white drop-shadow-lg font-headline">AL JABAL WATER</h1>
          <p className="mt-4 text-lg md:text-2xl max-w-2xl mx-auto">Think Pure , Drink Pure</p>
          <Button asChild size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href={url} target="_blank">Order Now</Link>
          </Button>
        </div>
      </section>

      {/* Intro Section */}
      <section id="intro" className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground font-headline">Welcome to Al Jabal Water</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                At AL JABAL WATER, we are dedicated to providing our community with the purest mineral water, sourced from pristine mountain springs. Our mission is to deliver health and hydration to every home and business with a commitment to quality, reliability, and unparalleled customer service.
              </p>
              {/* <Button asChild variant="link" className="p-0 mt-4 text-primary h-auto">
                <Link href="/about">Learn More About Us &rarr;</Link>
              </Button> */}
            </div>
            <div className="order-1 md:order-2 rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/waterglass.jpg"
                alt="Water pouring into a glass"
                width={600}
                height={450}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Our Services</h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            We offer a range of services to meet your hydration needs, whether at home, in the office, or for your special events.
          </p>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto bg-background rounded-full p-4 w-fit">
                    {service.icon}
                  </div>
                  <CardTitle className="mt-4">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center font-headline">What Our Customers Say</h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.name} className="flex flex-col">
                <CardContent className="pt-6 flex-grow">
                  <div className="flex text-accent mb-2">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-yellow-400" />)}
                  </div>
                  <p className="text-muted-foreground italic">{testimonial.text}</p>
                </CardContent>
                <CardHeader className="flex-row items-center gap-4">
                  <Avatar>
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-base">{testimonial.name}</CardTitle>
                    <CardDescription>{testimonial.title}</CardDescription>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section  id ="contact" className="py-16 md:py-24 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Ready for Pure Hydration?</h2>
          <p className="mt-4 max-w-xl mx-auto text-muted-foreground">
            Get started today with our reliable and refreshing water delivery service.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href={url}>Contact Us Now</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
