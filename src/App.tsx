//updated file

import { useState, type ReactNode } from "react";
import { ChevronDown, Facebook, Instagram, Twitter, ShoppingCart, Mail, Phone, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

// =============================
// Types
// =============================
type Product = {
  name: string;
  price?: string;
  link?: string;
  img: string;
  tip?: string;
};

type BlogPost = {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  content: string;
  videoUrl?: string;
};

type Page = "home" | "shop" | "retailer-login" | "retailer" | "blog" | "contact";

// =============================
// Demo Data
// =============================
const foundationProducts: Product[] = [
  { name: "Maybelline Fit Me Matte+Poreless", price: "₹549", link: "#", img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&h=200&fit=crop", tip: "Apply in thin layers for natural finish." },
  { name: "Lakmé 9 to 5 Primer + Matte", price: "₹475", link: "#", img: "https://images.unsplash.com/photo-1617897903246-719242758050?w=300&h=200&fit=crop", tip: "Warm product on hand before blending." },
];

const lipstickProducts: Product[] = [
  { name: "Maybelline SuperStay Matte Ink", price: "₹699", link: "#", img: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=300&h=200&fit=crop", tip: "Exfoliate lips before applying." },
  { name: "Lakmé Forever Matte Liquid", price: "₹349", link: "#", img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&h=200&fit=crop", tip: "Use lip liner for precision." },
];

const blogPosts: BlogPost[] = [
  { id: "1", title: "Understanding Your Undertone", category: "Tips & Tutorials, Color Cosmetics", excerpt: "What undertone am I? It's one of the most common questions people ask when shopping for makeup.", image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&h=400&fit=crop", content: "Choosing the right foundation shade isn't just about going lighter or darker; it's about understanding your skin's undertone." },
  { id: "2", title: "Nude Muse Featured in Vogue", category: "In the Press", excerpt: "Nude Muse is revolutionizing shade-matching.", image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&h=400&fit=crop", content: "Vogue highlighted our AI-driven approach to shade-matching." },
  { id: "3", title: "Retailer Partnerships", category: "Retailer Partnerships", excerpt: "Learn how Nude Muse collaborates with global retailers.", image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&h=400&fit=crop", content: "Our partnerships ensure customers get accurate matches both online and in-store." },
  { id: "4", title: "Foundation Buying Tips", category: "Skin Care", excerpt: "Find your perfect foundation online.", image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&h=400&fit=crop", content: "Always check undertones, swatches, and real skin photos." },
  { id: "2", title: "Nude Muse Featured in Vogue", category: "In the Press", excerpt: "Nude Muse is revolutionizing shade-matching.", image: "https://img.freepik.com/premium-photo/makeup-brushes-portrait-happy-woman-with-smile-face-products-self-care-studio-background-facial-model-closeup-beautiful-girl-smiling-with-beauty-cosmetics-natural-glowing-skincare_590464-161338.jpg", content: "Vogue highlighted our AI-driven approach to shade-matching." },
  { id: "7", title: "Seasonal Skin Care Routine", category: "Skin Care, Tips & Tutorials", excerpt: "Adapt your skincare routine with changing seasons for optimal results.", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=400&fit=crop", content: "Winter dryness and summer humidity require different approaches to skin care and makeup." },
  { id: "8", title: "Virtual Try-On Technology", category: "Retailer Partnerships,Color Cosmetics", excerpt: "Experience our cutting-edge virtual try-on feature for instant results.", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop", content: "Our AR technology allows you to try products in real-time before purchasing." },
  { id: "9", title: "Global Expansion Announcement", category: "Retailer Partnerships", excerpt: "Nude Muse now available in 15 new countries worldwide.", image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop", content: "We're excited to bring our shade-matching technology to beauty enthusiasts across the globe." },
  { id: "10", title: "Makeup for Different Skin Types", category: "Tips & Tutorials, Skin Care", excerpt: "Customize your makeup routine based on your unique skin type.", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&h=400&fit=crop", content: "From oily to dry skin, learn which products work best for your complexion." },
  { id: "11", title: "Behind the Scenes: Our Lab", category: "In the Press", excerpt: "Take a virtual tour of our color research laboratory.", image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&h=400&fit=crop", content: "See how our team of scientists and makeup artists work together to perfect shade matching." },
  { id: "12", title: "Celebrity Makeup Artist Collaboration", category: "Color Cosmetics, Tips & Tutorials", excerpt: "Exclusive tips from top celebrity makeup artists using Nude Muse.", image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=400&fit=crop", content: "Learn professional techniques and product recommendations from industry experts." },
  { id: "13", title: "The Future of Beauty Retail", category: "Tips & Tutorials,In the Press", excerpt: "How AI is transforming the way we shop for cosmetics.", image: "https://plugins-media.makeupar.com/smb/blog/post/2022-12-30/d46fd635-7e5b-4431-ba8c-676e5fe734c8.jpg", content: "Explore the next generation of beauty shopping experiences powered by technology." },
  { id: "14", title: "Skincare-Makeup Hybrid Products", category: "Retailer Partnerships, Skin Care", excerpt: "The rise of products that treat skin while providing coverage.", image: "https://beautywaymag.com/wp-content/uploads/2021/02/clay-mask-on-pink-bakground-skincare-product-1024x682.jpg", content: "Discover the latest innovations in multifunctional beauty products." },
];
// =============================
// Shared Layout
// =============================
function Layout({ children, onNavigate }: { children: ReactNode; onNavigate: (page: Page) => void }) {
  return (
    <div className="bg-[#f8f5f2] text-gray-800 font-serif min-h-screen">
      <header className="flex justify-between items-center px-4 md:px-10 py-4 bg-white border-b sticky top-0 z-50">
        <div className="flex gap-2 md:gap-4">
          <a href="#" className="border rounded-full p-2 text-gray-600 hover:text-[#f2856d]"><Facebook className="w-4 h-4" /></a>
          <a href="#" className="border rounded-full p-2 text-gray-600 hover:text-[#f2856d]"><Twitter className="w-4 h-4" /></a>
          <a href="#" className="border rounded-full p-2 text-gray-600 hover:text-[#f2856d]"><Instagram className="w-4 h-4" /></a>
        </div>
        <h1 className="text-xl md:text-2xl font-light tracking-widest select-none"><span className="mr-1">NUDE</span><span className="italic text-[#f2856d]">muse</span></h1>
        <button onClick={() => onNavigate("retailer-login")} className="flex items-center gap-2 font-semibold hover:text-[#f2856d] text-sm md:text-base">FOR RETAILERS <ShoppingCart className="w-4 h-4 md:w-5 md:h-5 text-[#f2856d]" /></button>
      </header>

      <nav className="flex items-center justify-center gap-4 md:gap-10 py-4 md:py-6 bg-white shadow-sm relative z-10 flex-wrap px-4">
        <button onClick={() => onNavigate("home")} className="uppercase tracking-wider hover:text-[#f2856d] text-sm">Home</button>
        <button onClick={() => onNavigate("shop")} className="uppercase tracking-wider flex items-center gap-1 hover:text-[#f2856d] text-sm">Shop <ChevronDown className="w-4 h-4" /></button>
        <button onClick={() => onNavigate("retailer-login")} className="uppercase tracking-wider hover:text-[#f2856d] text-sm">For Retailers</button>
        <button onClick={() => onNavigate("blog")} className="uppercase tracking-wider hover:text-[#f2856d] text-sm">Blog</button>
        <button onClick={() => onNavigate("contact")} className="uppercase tracking-wider hover:text-[#f2856d] text-sm">Contact Us</button>
      </nav>

      <main>{children}</main>

      <footer className="bg-[#1c1a2c] text-white p-6 md:p-10 mt-10 md:mt-20">
        <div className="flex items-center justify-between gap-6 flex-wrap">
          <p className="text-sm text-gray-300">© 2012 - 2025 NUDE MUSE • All rights reserved</p>
          <div className="flex gap-3">
            <a href="#" className="border rounded-full p-2 text-gray-300 hover:text-[#f2856d]"><Facebook className="w-4 h-4" /></a>
            <a href="#" className="border rounded-full p-2 text-gray-300 hover:text-[#f2856d]"><Twitter className="w-4 h-4" /></a>
            <a href="#" className="border rounded-full p-2 text-gray-300 hover:text-[#f2856d]"><Instagram className="w-4 h-4" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// =============================
// Pages
// =============================
function HomePage({ goToShop }: { goToShop: () => void }) {
  const [email, setEmail] = useState("");
  const [shopOpen, setShopOpen] = useState(false);

  const handleSubscribe = () => {
    if (email) {
      alert(`Subscribed with: ${email}`);
      setEmail("");
    } else {
      alert("Please enter a valid email address");
    }
  };

  return (
    <div className="bg-[#f8f5f2] text-gray-800 font-serif">
      {/* Hero Section */}
      <section className="grid md:grid-cols-2 gap-6 p-6 md:p-10 bg-[#f2dfd9] items-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-3xl md:text-4xl font-light mb-3 leading-snug">Find the <span className="italic font-semibold">right</span> foundation shade for your skin</h2>
          <img src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=400&fit=crop" alt="foundation" className="rounded-xl shadow-md w-full my-6" />
          <Button onClick={goToShop} className="bg-[#f2856d] hover:bg-[#e8745f] rounded-xl px-6 py-3">Find Your Perfect Shade & Try It On Now!</Button>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h2 className="text-3xl md:text-4xl font-light mb-3 leading-snug">Find lipstick colors that compliment you <span className="italic font-semibold">perfectly</span></h2>
          <img src="https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600&h=400&fit=crop" alt="lipsticks" className="rounded-xl shadow-md w-full my-6" />
          <Button onClick={goToShop} className="bg-[#f2856d] hover:bg-[#e8745f] rounded-xl px-6 py-3">Find My Colors & Try It On Now!</Button>
        </motion.div>
      </section>

      {/* Partner Logos + How it Works */}
      <section className="p-10 md:p-16 bg-white text-center">
        <div className="flex flex-wrap justify-center gap-6 md:gap-10 mb-8 md:mb-12">
          <img src="https://crystalpng.com/wp-content/uploads/2025/01/new-yellow-Walmart-logo.png" alt="Walmart" className="h-8 md:h-10" />
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz1n6Wd3vDuSpk9UsJ-CXu2CbqQq7cXHcO_g&s" alt="ELF" className="h-8 md:h-10" />
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAwkLcpiaTMy5beY4ELe-Rki3FnRM98p-FRA&s" alt="Harvey Nichols" className="h-8 md:h-10" />
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLfARzFCSZsg165mq5IXnWohQCph9PSVHEDg&s" alt="Iconic London" className="h-8 md:h-10" />
        </div>

        <h2 className="text-2xl md:text-3xl font-semibold mb-8 md:mb-12">How to find your perfect shade</h2>
        <div className="grid md:grid-cols-3 gap-8 md:gap-10">
          <div>
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" alt="quiz icon" className="mx-auto mb-4 rounded-full" />
            <h3 className="font-bold mb-3 text-lg">Complete our quiz</h3>
            <p className="text-gray-600 max-w-xs mx-auto">Looking for the perfect foundation shade or the perfect lip color? Complete our quiz by entering your existing foundation shade or answering a few questions.</p>
          </div>

          <div>
            <img src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=100&h=100&fit=crop" alt="science icon" className="mx-auto mb-4 rounded-full" />
            <h3 className="font-bold mb-3 text-lg">Discover your match</h3>
            <p className="text-gray-600 max-w-xs mx-auto">Using our scientific colour analysis, we find your precise match in other brands based on the information gathered in our shade quiz.</p>
          </div>

          <div>
            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h-100&fit=crop&crop=face" alt="shopping icon" className="mx-auto mb-4 rounded-full" />
            <h3 className="font-bold mb-3 text-lg">Buy with confidence</h3>
            <p className="text-gray-600 max-w-xs mx-auto">Now that you know exactly what colour you need in a specific product, you can make a confident purchase online!</p>
          </div>
        </div>

        <div className="mt-8 md:mt-10 flex flex-col md:flex-row justify-center gap-4 md:gap-6">
          <Button onClick={goToShop} className="bg-[#f2856d] hover:bg-[#e8745f] px-6 py-3 rounded-xl">Find your perfect foundation shade</Button>
          <Button onClick={goToShop} className="bg-[#f2856d] hover:bg-[#e8745f] px-6 py-3 rounded-xl">Find your perfect lip color</Button>
        </div>
      </section>

      {/* Customers Benefit Section */}
      <section className="p-10 md:p-16 bg-[#f4c3b5] grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div>
          <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=600&fit=crop" alt="mobile app demo" className="rounded-xl shadow-lg mx-auto" />
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-light mb-6 leading-snug">Customers benefit by having access to an accurate, reliable tool <span className="italic font-semibold">without leaving your website.</span></h2>
          <div className="space-y-6 text-left">
            <div>
              <h3 className="font-semibold">Find the right foundation shade for their skin:</h3>
              <ul className="list-disc list-inside text-gray-700 pl-4 mt-2">
                <li>Use our brand-to-brand matching tool</li>
                <li>Take our skin-to-brand matching quiz</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Find lipstick colours that compliment them perfectly.</h3>
              <p className="mt-2">We make personalised lip colour recommendations based on their unique skintone.</p>
            </div>
            <div>
              <h3 className="font-semibold">Try before they buy with a virtual try-on tool.</h3>
            </div>
            <div>
              <h3 className="font-semibold">Find new looks with our virtual make-up artist.</h3>
            </div>
          </div>
          <Button className="mt-6 md:mt-8 bg-[#f2856d] hover:bg-[#e8745f] px-6 md:px-8 py-3 rounded-xl">Request a Demo Now</Button>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-[#1c1a2c] text-white p-10 md:p-16 text-center">
        <h2 className="text-2xl md:text-3xl font-semibold text-[#f2856d] mb-6 md:mb-8">What our amazing partners say about us</h2>
        <blockquote className="italic max-w-2xl mx-auto leading-relaxed text-sm md:text-base">
          "Our customers can now confidently buy foundation online without worrying about the wrong shade. This tool has increased confidence, reduced returns, and boosted conversions."
        </blockquote>
        <p className="mt-4 md:mt-6 font-semibold">— Nova Jane Ward, Founder and CEO Fitcover</p>
        <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=250&fit=crop&crop=face" alt="testimonial" className="mx-auto mt-6 md:mt-8 rounded-lg shadow-lg" />
      </section>

      {/* For Retailers Section */}
      <section className="p-10 md:p-16 bg-[#fcefe8] text-center">
        <h2 className="text-2xl md:text-3xl font-light mb-2">For Retailers</h2>
        <p className="mb-6 max-w-2xl mx-auto text-lg">Overcome the barriers to selling foundation online.</p>
        <Button className="bg-[#f2856d] hover:bg-[#e8745f] px-6 md:px-8 py-3 rounded-xl">Learn More</Button>
      </section>

      {/* Science Section */}
      <section className="p-10 md:p-20 bg-white text-center">
        <h2 className="text-2xl md:text-3xl font-light mb-6 leading-snug">Match to any brand, using the latest scientific technology</h2>
        <p className="max-w-3xl mx-auto mb-6 md:mb-8 text-gray-700 text-sm md:text-base">
          Nude Muse is the world's first scientifically and mathematically derived foundation shade matching tool. If you're looking to purchase a new foundation, use our matching tool to match your existing foundation shade or allow us to help you find your correct shade by answering an online questionnaire. Our tool will match your current shade to any brand. You can then buy new products online from your favourite retailer, with confidence, knowing that the colour you select will be a perfect match – not an expensive and time-consuming mistake.
        </p>
      </section>

      {/* Subscribe Section */}
      <section className="bg-[#1c1a2c] text-white p-10 md:p-16">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">Subscribe</h2>
            <p className="mb-6 max-w-lg">For all the latest news, tips, trends and exclusives, be sure to sign up to receive the latest straight to your inbox.</p>
            <div className="flex flex-col md:flex-row gap-3 max-w-md">
              <Input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-3 rounded-lg text-black"
              />
              <Button onClick={handleSubscribe} className="bg-[#f2856d] hover:bg-[#e8745f] px-6 py-3 rounded-xl">Subscribe</Button>
            </div>
            <p className="text-sm text-gray-400 mt-3">By clicking subscribe you agree to our <a href="#" className="underline">terms</a> and <a href="#" className="underline">privacy policy</a>.</p>
          </div>

          {/* Footer Navigation */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div>
              <h3 className="uppercase font-semibold mb-3">Discover</h3>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white">How it works</a></li>
                <li><a href="#" className="hover:text-white">Retailers</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Contact us</a></li>
              </ul>
            </div>

            <div>
              <h3 className="uppercase font-semibold mb-3">Shop by Brand</h3>
              <ul className="space-y-2 text-gray-300">
                <li>MAC</li>
                <li>Nars</li>
                <li>HUDA BEAUTY</li>
                <li>L'oreal</li>
                <li>Maybelline</li>
                <li>Estée Lauder</li>
              </ul>
            </div>

            <div>
              <h3 className="uppercase font-semibold mb-3">Shop by Retailer</h3>
              <ul className="space-y-2 text-gray-300">
                <li>Harvey Nichols</li>
                <li>Fitcover</li>
                <li>House of Fraser</li>
                <li>David Jones</li>
                <li>Lottie London</li>
                <li>Iconic London</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center mt-8 md:mt-12 border-t border-gray-700 pt-6 text-gray-400 text-sm">
          <p>© 2012 - 2025 Nude Muse · All rights reserved · <a href="#" className="underline">Terms of Service</a> · <a href="#" className="underline">Privacy Policy</a></p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="hover:text-white"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="hover:text-white"><Twitter className="w-5 h-5" /></a>
          </div>
        </div>
      </section>
    </div>
  );
}

function ShopPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"foundation" | "lipsticks">("foundation");

  // Lots of Indian products
  const products: Record<"foundation" | "lipsticks", Product[]> = {
     foundation: [
      { name: "Lakme Absolute Argan Oil Serum Foundation", price: "₹899", link: "https://www.lakmeindia.com", img: "https://cdn.grofers.com/app/assets/products/sliding_images/jpeg/7ae620e2-3d67-41c1-83c0-e7c356beff67.jpg?ts=1718886274" },
      { name: "Maybelline Fit Me Matte+Poreless", price: "₹549", link: "https://www.nykaa.com", img: "https://tse1.mm.bing.net/th/id/OIP.VEOB33riR8A6kkQEu3yuAwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
      { name: "L’Oréal Paris Infallible 24H Fresh Wear", price: "₹1,199", link: "https://www.amazon.in", img: "https://cdn.nicehair.dk/products/69132/loreal-paris-cosmetics-true-match-foundation-30-ml-8n-cappuccino-1.jpg" },
      { name: "Nykaa SkinShield Anti-Pollution", price: "₹799", link: "https://www.nykaa.com", img: "https://images-static.nykaa.com/media/catalog/product/tr:h-800,w-800,cm-pad_resize/3/5/35f92daNYKAC00000174_1.jpg" },
      { name: "Sugar Ace Of Face Foundation Stick", price: "₹999", link: "https://in.sugarcosmetics.com", img: "https://images-static.nykaa.com/media/catalog/product/f/0/f0d2f358904320758301_1.jpg" },
      { name: "Colorbar 24H Weightless Liquid", price: "₹999", link: "https://www.colorbarcosmetics.com", img: "https://www.jiomart.com/images/product/600x600/938909/colorbar-full-cover-makeup-foundation-stick-fcms001-9-gm-prod-938909-3-202111141058.jpg" },
      { name: "Faces Canada Ultime Pro Second Skin", price: "₹899", link: "https://www.facescanada.com", img: "https://media6.ppl-media.com/tr:h-750,w-750,c-at_max,dpr-2/static/img/product/360499/faces-canada-flawless-matte-foundation-absolute-ivory-012-30ml_3_display_1696834915_c77843f8.jpg" },
      { name: "Kay Beauty Hydrating Foundation", price: "₹1,200", link: "https://www.nykaa.com/brands/kay-beauty", img: "https://images-static.nykaa.com/media/catalog/product/tr:h-800,w-800,cm-pad_resize/f/f/ff1ec448904330902527_1.jpg" },
      { name: "Huda Beauty #FauxFilter Foundation", price: "₹3,300", link: "https://www.nykaa.com", img: "https://tse4.mm.bing.net/th/id/OIP.u8Ng__3vXhWQefTnrX5a3AHaHJ?rs=1&pid=ImgDetMain&o=7&rm=3" },
      { name: "MAC Studio Fix Fluid SPF 15", price: "₹2,900", link: "https://www.maccosmetics.in", img: "https://th.bing.com/th/id/R.5654f1ea00d62d548c161016b8643f38?rik=KBjQJlA01DvgIQ&riu=http%3a%2f%2fvivalahighstreet.com%2fwp-content%2fuploads%2f2012%2f01%2fmac-studio-fix-fluid-spf-15-nw-45-or-47.jpg&ehk=HPwKNeS8weAl1u4OvCg7iWPvxXQpnenBfmuDyBYiP8M%3d&risl=&pid=ImgRaw&r=0" },
      { name: "Revlon ColorStay Foundation", price: "₹1,200", link: "https://www.revlon.com", img: "https://i5.walmartimages.com/seo/Revlon-ColorStay-Liquid-Foundation-Makeup-Normal-Dry-Skin-SPF-20-392-Sun-Beige-1-fl-oz_2255082c-e7d0-4a0d-8af0-c06a3c8436a5.de16f0782fcb0ec51f0953a429c1d372.jpeg" },
      { name: "Estee Lauder Double Wear Stay-in-Place", price: "₹4,300", link: "https://www.esteelauder.in", img: "https://tse3.mm.bing.net/th/id/OIP.bxA--4XDZfTPq5DW22a37AHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
    ],
    lipsticks: [
      { name: "Lakme 9 to 5 Primer+Matte", price: "₹499", link: "https://www.lakmeindia.com", img: "https://images-static.nykaa.com/media/catalog/product/2/8/2807eca24859_H_8901030794773.jpg" },
      { name: "Nykaa So Matte! Mini", price: "₹239", link: "https://www.nykaa.com", img: "https://n1.sdlcdn.com/imgs/f/9/h/ELEGANCIO-Nykaa-So-Matte-Lipstick-SDL578151934-1-b4f61.jpg" },
      { name: "Maybelline SuperStay Matte Ink", price: "₹699", link: "https://www.nykaa.com", img: "https://th.bing.com/th/id/R.b7466566749486633596d51f7279c098?rik=vweeiXS8i2B6lQ&riu=http%3a%2f%2fshopsuki.ph%2fcdn%2fshop%2fproducts%2fmaybelline-health-and-beauty-artist-maybelline-superstay-matte-ink-lipstick-asjp-artist-16361109061764_1024x.jpg%3fv%3d1703233924&ehk=a24EpHLiEdTk2Uo%2f9NTCpV6JTfD0eztB431wvjtmKGc%3d&risl=&pid=ImgRaw&r=0" },
      { name: "Sugar Matte As Hell Crayon", price: "₹849", link: "https://in.sugarcosmetics.com", img: "https://5.imimg.com/data5/ECOM/Default/2023/3/296416664/HG/XN/RM/187260486/01-15stephanieplum-plummauve-500x500.jpg" },
      { name: "Colorbar Velvet Matte", price: "₹349", link: "https://www.colorbarcosmetics.com", img: "https://images-static.nykaa.com/media/catalog/product/tr:h-800,w-800,cm-pad_resize/6/2/62ede9bCB_8904052458487_1.jpg" },
      { name: "Faces Canada Weightless Creme", price: "₹299", link: "https://www.facescanada.com", img: "https://tse3.mm.bing.net/th/id/OIP.KNEnrAp86acklwDX58KeAAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
      { name: "Kay Beauty Matteinee", price: "₹799", link: "https://www.nykaa.com/brands/kay-beauty", img: "https://images-static.nykaa.com/media/catalog/product/f/9/f9072608904330900165_2.jpg" },
      { name: "L’Oréal Rouge Signature", price: "₹650", link: "https://www.amazon.in", img: "https://tse2.mm.bing.net/th/id/OIP.LCNumQ9mWcBS04dj0gZLzAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
      { name: "MAC Retro Matte Lipstick", price: "₹1,700", link: "https://www.maccosmetics.in", img: "https://m.media-amazon.com/images/I/61c7CAhYLML.jpg" },
      { name: "Huda Beauty Power Bullet Matte", price: "₹2,250", link: "https://www.nykaa.com", img: "https://images-static.nykaa.com/media/catalog/product/h/u/huda-beauty-power-bullet-matte-lipstick---third-date.jpg" },
      { name: "Revlon Super Lustrous Lipstick", price: "₹699", link: "https://www.revlon.com", img: "https://th.bing.com/th/id/R.eee350be7faa2ca8927e9abfac7c679d?rik=CmXLqbx%2b7hUqSQ&riu=http%3a%2f%2frevlon.co.in%2fcdn%2fshop%2ffiles%2fAfterGlow_1.jpg%3fv%3d1711435230&ehk=wTKyQJqBcQk%2bLg%2f7dirm88hvgrgfS2HT%2bXCKMpSGAs4%3d&risl=&pid=ImgRaw&r=0" },
      { name: "Estee Lauder Pure Color Envy Sculpting Lipstick", price: "₹3,300", link: "https://www.esteelauder.in", img: "https://tse2.mm.bing.net/th/id/OIP.IplbrayYd4Z7fV1HTIIN4AHaFY?rs=1&pid=ImgDetMain&o=7&rm=3" },
    ],
  };

  const filteredProducts = (category: "foundation" | "lipsticks"): Product[] => {
    return products[category].filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  };

  return (
    <section className="bg-white p-12">
      {/* Search & Category Switch */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
        <div className="flex gap-3 items-center w-full md:w-1/2">
          <Input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-3 rounded-lg"
          />
        </div>
        <div className="flex items-center gap-3">
          {/* Option (select) for switching categories */}
          <select
            aria-label="Choose category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as "foundation" | "lipsticks")}
            className="px-3 py-2 border rounded-lg bg-white"
          >
            <option value="foundation">Foundation</option>
            <option value="lipsticks">Lipsticks</option>
          </select>
          {/* Quick toggle buttons */}
          <Button onClick={() => setSelectedCategory("foundation")} className={selectedCategory === "foundation" ? "bg-[#f2856d] text-white" : "bg-gray-200"}>Foundation</Button>
          <Button onClick={() => setSelectedCategory("lipsticks")} className={selectedCategory === "lipsticks" ? "bg-[#f2856d] text-white" : "bg-gray-200"}>Lipsticks</Button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredProducts(selectedCategory).map((item, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <img src={item.img} alt={item.name} className="rounded-lg mb-4 w-full h-56 object-cover" />
              <h3 className="font-semibold mb-1">{item.name}</h3>
              <p className="text-gray-600 mb-4">{item.price}</p>
              <a href={item.link} target="_blank" rel="noopener noreferrer">
                <Button className="bg-[#f2856d] hover:bg-[#e8745f] w-full">Buy Now</Button>
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function RetailerLoginPage({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple validation - in a real app, you would verify against a backend
    if (email && password) {
      onLogin();
    }
  };

  return (
    <section className="p-6 md:p-10 max-w-md mx-auto text-center">
      <h2 className="text-xl md:text-2xl font-light mb-4">Retailer Login</h2>
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow space-y-4"
      >
        <div>
          <label className="block text-sm font-medium text-left">Email</label>
          <input 
            type="email" 
            className="w-full border p-2 rounded" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-left">Password</label>
          <input 
            type="password" 
            className="w-full border p-2 rounded" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
          />
        </div>
        <Button type="submit" className="w-full bg-[#f2856d] hover:bg-[#e8745f] rounded-xl">Login</Button>
      </form>
    </section>
  );
}

function RetailerPage() {
  return (
    <section className="p-6 md:p-10 text-center">
      <h2 className="text-xl md:text-2xl font-light">Welcome Retailer</h2>
      <p className="mt-4 text-gray-600">Access exclusive retailer resources and learn how Nude Muse collaborates with partners worldwide.</p>
      <Button className="mt-6 bg-[#f2856d] hover:bg-[#e8745f] rounded-xl">Retailer Dashboard</Button>
    </section>
  );
}

function BlogPage() {
  const categories = ["All", "Color Cosmetics", "In the Press", "Retailer Partnerships", "Skin Care", "Tips & Tutorials"];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts = activeCategory === "All" ? blogPosts : blogPosts.filter(p => p.category.includes(activeCategory));

  return (
    <section className="p-6 md:p-10">
      <h2 className="text-2xl md:text-3xl font-light text-center mb-8">Our Blog</h2>

      <div className="flex justify-center gap-4 md:gap-6 mb-10 text-sm font-medium uppercase tracking-wider flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`pb-1 border-b-2 ${activeCategory === cat ? "border-[#f2856d] text-[#f2856d]" : "border-transparent text-gray-500 hover:text-[#f2856d]"}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {filteredPosts.map((post) => (
          <Card key={post.id} className="rounded-xl overflow-hidden shadow-md hover:shadow-lg transition">
            <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
            <CardContent className="p-5">
              <span className="text-xs uppercase tracking-wider text-[#f2856d]">{post.category}</span>
              <h3 className="text-xl font-semibold mt-2 mb-2">{post.title}</h3>
              <p className="text-sm text-gray-600 mb-4">{post.excerpt}</p>
              <Button variant="outline" className="rounded-xl border-[#f2856d] text-[#f2856d] hover:bg-[#f2856d] hover:text-white">Read More</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    mobile: "",
    enquiry: "",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would submit this data to a backend
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({
      name: "",
      email: "",
      company: "",
      mobile: "",
      enquiry: "",
      message: ""
    });
  };

  return (
    <>
      <section className="p-6 md:p-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        <div className="bg-[#fcb7a9] p-6 md:p-10 rounded-xl text-left">
          <h2 className="text-2xl md:text-3xl font-light mb-4">Want to know more or have an enquiry?</h2>
          <p className="text-gray-700 mb-4">We're here to help you with product details, partnerships, and support. Reach out and our team will get back to you shortly.</p>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#1c1a2c]" /> gayatrijha045@gmail.com</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#1c1a2c]" /> support@nudemuse.com</li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#1c1a2c]" /> +91 98765 43210</li>
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#1c1a2c]" /> Mumbai, India</li>
          </ul>
          <div className="mt-6 text-sm text-gray-800 space-y-1">
            <p><strong>Business Hours:</strong> Mon–Fri, 9:00 AM – 6:00 PM IST</p>
            <p><strong>Response Time:</strong> We typically reply within 24–48 hours.</p>
            <p><strong>About This Site:</strong> Nude Muse is an educational demo inspired by shade-matching tools, showcasing a modern React UI with category-based blog, product cards, and a responsive contact form.</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-xl shadow-md text-left space-y-4">
          <div>
            <label className="block text-sm font-medium">Name*</label>
            <input 
              type="text" 
              name="name"
              className="w-full border p-2 rounded" 
              value={formData.name}
              onChange={handleChange}
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Email*</label>
            <input 
              type="email" 
              name="email"
              className="w-full border p-2 rounded" 
              value={formData.email}
              onChange={handleChange}
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Company</label>
            <input 
              type="text" 
              name="company"
              className="w-full border p-2 rounded" 
              value={formData.company}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Mobile</label>
            <input 
              type="tel" 
              name="mobile"
              className="w-full border p-2 rounded" 
              value={formData.mobile}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Enquiry*</label>
            <select 
              name="enquiry"
              className="w-full border p-2 rounded" 
              value={formData.enquiry}
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="General">General</option>
              <option value="Partnership">Partnership</option>
              <option value="Support">Support</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium">Message*</label>
            <textarea 
              name="message"
              className="w-full border p-2 rounded" 
              rows={4} 
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>
          <Button type="submit" className="bg-[#f2856d] hover:bg-[#e8745f] rounded-xl w-full">Submit</Button>
        </form>
      </section>

      {/* Call-to-action section */}
      <section className="bg-[#1c1a2c] text-white p-6 md:p-10 mt-10 rounded-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <h3 className="text-xl md:text-2xl font-light">Find your perfect match today!</h3>
        <Button className="bg-white text-[#1c1a2c] hover:bg-gray-200 rounded-xl">Start Now</Button>
      </section>
    </>
  );
}

// =============================
// App
// =============================
export default function App() {
  const [page, setPage] = useState<Page>("home");

  return (
    <Layout onNavigate={setPage}>
      {page === "home" && <HomePage goToShop={() => setPage("shop")} />}
      {page === "shop" && <ShopPage />}
      {page === "retailer-login" && <RetailerLoginPage onLogin={() => setPage("retailer")} />}
      {page === "retailer" && <RetailerPage />}
      {page === "blog" && <BlogPage />}
      {page === "contact" && <ContactPage />}
    </Layout>
  );
}

// =============================
// Runtime Assertions (tests)
// =============================
console.assert(typeof Layout === "function", "Layout should be defined");
console.assert(typeof HomePage === "function", "HomePage should be defined");
console.assert(typeof ShopPage === "function", "ShopPage should be defined");
console.assert(typeof RetailerLoginPage === "function", "RetailerLoginPage should be defined");
console.assert(typeof RetailerPage === "function", "RetailerPage should be defined");
console.assert(typeof BlogPage === "function", "BlogPage should be defined");
console.assert(typeof ContactPage === "function", "ContactPage should be defined");

console.assert(Array.isArray(foundationProducts) && foundationProducts.length >= 2, "foundationProducts should be seeded");
console.assert(Array.isArray(lipstickProducts) && lipstickProducts.length >= 2, "lipstickProducts should be seeded");
console.assert(Array.isArray(blogPosts) && blogPosts.length >= 4, "blogPosts should contain at least 4 posts");

const __pages: Page[] = ["home", "shop", "retailer-login", "retailer", "blog", "contact"];
console.assert(__pages.includes("retailer-login"), "Page union should include 'retailer-login'");

