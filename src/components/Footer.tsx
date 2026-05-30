const Footer = () => (
  <footer className="bg-foreground text-background mt-20">
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-3 gap-8">
        <div>
          <div className="mb-3">
            <img src="/Logo bg .png" alt="The Scrub House" className="h-40 md:h-48 w-auto" />
          </div>
          <p className="text-sm opacity-70 leading-relaxed">Premium medical scrubs designed for healthcare professionals who demand comfort and style.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm opacity-70">
            <li>Shop All</li>
            <li>Tops</li>
            <li>Bottoms</li>
            <li>Sets</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Support</h4>
          <ul className="space-y-2 text-sm opacity-70">
            <li>Size Guide</li>
            <li>Shipping & Returns</li>
            <li>Contact Us</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-background/20 mt-8 pt-6 text-center text-sm opacity-50">
        © 2026 The Scrub House. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
