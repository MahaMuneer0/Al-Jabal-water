import Link from "next/link";
import { Mountain, Facebook, Mail } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl">
              <Mountain className="h-6 w-6 text-primary" />
              <span className="font-headline">AL JABAL WATER</span>
            </Link>
            <p className="mt-4 text-muted-foreground text-sm">
              Think Pure , Drink Pure.
            </p>
            <div className="mt-4 flex space-x-4">
              <Link href="https://www.facebook.com/share/16hMC9LThZ/" className="text-muted-foreground hover:text-primary">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="mailto:aljabalwater6@example.com?subject=Hello&body=I want to order..."  className="text-muted-foreground hover:text-primary">
                <Mail className="h-5 w-5" />
              </Link>
            </div>
          </div>
          <div>
            <h3 className="font-semibold tracking-wider text-foreground">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="#about" className="text-muted-foreground hover:text-primary">About Us</Link></li>
              <li><Link href="#services" className="text-muted-foreground hover:text-primary">Services</Link></li>
              <li><Link href="#contact" className="text-muted-foreground hover:text-primary">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold tracking-wider text-foreground">Our Services</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><span className="text-muted-foreground">Bottled Water Delivery</span></li>
              <li><span className="text-muted-foreground">Bulk Supply for Homes</span></li>
              <li><span className="text-muted-foreground">Office & Event Supply</span></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold tracking-wider text-foreground">Contact Us</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>+92 348 0267411</li>
              <li>aljabalwater6@gmail.com </li>
              <li>AL JABAL WATER , KARACHI</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {year} AL JABAL WATER. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
