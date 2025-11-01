import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="text-2xl font-bold">
              Woo<span className="text-blue-400">Commerce</span>
            </div>
            <p className="text-gray-400">
              Your trusted online shopping destination. Quality products, fast
              delivery, and excellent customer service.
            </p>
            <div className="flex space-x-4">
              <SocialIcon href="#" icon="📘" />
              <SocialIcon href="#" icon="📷" />
              <SocialIcon href="#" icon="🐦" />
              <SocialIcon href="#" icon="💼" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <FooterLink href="/about" text="About Us" />
              <FooterLink href="/contact" text="Contact" />
              <FooterLink href="/faq" text="FAQ" />
              <FooterLink href="/shipping" text="Shipping Info" />
              <FooterLink href="/returns" text="Returns" />
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2 text-gray-400">
              <FooterLink href="/help" text="Help Center" />
              <FooterLink href="/track-order" text="Track Order" />
              <FooterLink href="/size-guide" text="Size Guide" />
              <FooterLink href="/privacy" text="Privacy Policy" />
              <FooterLink href="/terms" text="Terms of Service" />
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              suppressHydrationWarning
            />
            <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Subscribe
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Woo commerce. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="text-gray-400 text-sm">Secure payments:</span>
            <div className="flex space-x-2">
              <PaymentIcon type="visa" />
              <PaymentIcon type="mastercard" />
              <PaymentIcon type="paypal" />
              <PaymentIcon type="applepay" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, text }: { href: string; text: string }) {
  return (
    <li>
      <Link href={href} className="hover:text-white transition-colors">
        {text}
      </Link>
    </li>
  );
}

function SocialIcon({ href, icon }: { href: string; icon: string }) {
  return (
    <Link
      href={href}
      className="text-2xl hover:text-blue-400 transition-colors"
    >
      {icon}
    </Link>
  );
}

function PaymentIcon({ type }: { type: string }) {
  const icons = {
    visa: "💳",
    mastercard: "💳",
    paypal: "🔵",
    applepay: "📱",
  };

  return <span className="text-lg">{icons[type as keyof typeof icons]}</span>;
}
