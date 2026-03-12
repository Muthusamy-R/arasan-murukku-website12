/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ShoppingBag, Phone, MapPin, Mail, ChevronRight, Star, CheckCircle2, Package, Utensils, ShieldCheck, Instagram, Facebook, Twitter } from 'lucide-react';

// --- Types ---
interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
}

// --- Data ---
const PRODUCTS: Product[] = [
  {
    id: 'murukku',
    name: 'Traditional Murukku',
    description: 'Traditional crispy murukku made using carefully selected ingredients and authentic preparation methods.',
    image: 'https://gramiyum.in/wp-content/uploads/2024/10/Mullu-murukku.jpg'
  },
  {
    id: 'achu-murukku',
    name: 'Achu Murukku',
    description: 'A sweet and crunchy variety of murukku loved for its delicate texture and traditional flavor.',
    image: 'https://www.shutterstock.com/image-photo/achappam-rosette-cookies-achu-murukku-260nw-2663047037.jpg'
  },
  {
    id: 'coconut-milk-murukku',
    name: 'Coconut Milk Murukku',
    description: 'A special murukku made with coconut milk that gives it a unique aroma and rich taste.',
    image: 'https://www.indiansnackhouse.com/cdn/shop/files/Chettinad_Coconut_Milk_Thenkuzhal_Muruku_4.jpg?v=1770720891&width=1445'
  }
];

const FEATURES = [
  { icon: <Utensils className="w-6 h-6" />, text: "Authentic traditional recipes" },
  { icon: <Star className="w-6 h-6" />, text: "High quality ingredients" },
  { icon: <CheckCircle2 className="w-6 h-6" />, text: "Consistent taste and quality" },
  { icon: <ShieldCheck className="w-6 h-6" />, text: "ISO 9001:2015 certified" },
  { icon: <Package className="w-6 h-6" />, text: "Loved globally" },
];

const PROCESS_STEPS = [
  { title: "Ingredient Selection", desc: "Only carefully sourced raw materials are used to maintain quality and taste." },
  { title: "Traditional Preparation", desc: "Snacks are prepared using traditional methods to preserve authentic flavor." },
  { title: "Quality Control", desc: "Strict quality checks ensure the best taste and hygiene." },
  { title: "Packaging", desc: "Products are packed to maintain freshness and crunchiness." },
];

const GALLERY_IMAGES = [
  "https://saiinstitutes.in/wp-content/uploads/2023/07/MURUKKU.gif",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpzx0P9DPCSq0JIUQnM426OqDJ18ijrrPTqw&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuCG-SA8YhsgLd0EYZzzsWGb2SSL4n2qV5Xw&s",
  "https://www.indiansnackhouse.com/cdn/shop/files/Butter_Murukku_Sticks.webp?v=1770720430",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDThiaBArbIb0HttcdAmYT9anlu-Ngof5Syw&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCyXoplDaxkqPYJMe9-p7i_VCe2PJm2st9IA&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqr-uVPZI8DXAPd5KDqbf2_rIF2uQM78dDkw&s"
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md py-3 shadow-md' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <img 
            src="https://img.freepik.com/premium-vector/letter-crown-logo-royal-crown-logo-spa-yoga-beauty-fashion-star-elegant-luxury-sign_752325-724.jpg" 
            alt="Arasan Murukku Logo" 
            className="w-10 h-10 rounded-full object-cover"
            referrerPolicy="no-referrer"
          />
          <span className={`text-2xl font-serif font-bold ${scrolled ? 'text-brand-brown' : 'text-brand-brown'}`}>Arasan Murukku</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-medium">
          {['About', 'Products', 'Process', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-brand-red transition-colors">{item}</a>
          ))}
          <a href="#order" className="bg-brand-red text-white px-6 py-2 rounded-full hover:bg-brand-brown transition-all shadow-lg hover:shadow-brand-red/20">Order Now</a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl py-6 flex flex-col items-center gap-4 md:hidden"
          >
            {['About', 'Products', 'Process', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsOpen(false)} className="text-lg font-medium">{item}</a>
            ))}
            <a href="#order" onClick={() => setIsOpen(false)} className="bg-brand-red text-white px-8 py-3 rounded-full">Order Now</a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1621510456681-23a21dcb5698?auto=format&fit=crop&q=80&w=1200" 
        className="w-full h-full object-cover opacity-20"
        alt="Background"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-cream/50 via-transparent to-brand-cream"></div>
    </div>
    
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="inline-block px-4 py-1 bg-brand-yellow/20 text-brand-brown rounded-full text-sm font-bold mb-6 tracking-wider uppercase">Traditional Thoothukudi Snacks</span>
        <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6">
          Authentic Taste of <span className="text-brand-red italic">Traditional</span> Murukku
        </h1>
        <p className="text-xl text-brand-brown/80 mb-10 max-w-lg leading-relaxed">
          Experience the crispy, handcrafted snacks from Thoothukudi that everyone loves. Preserving heritage in every bite.
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="#order" className="bg-brand-red text-white px-8 py-4 rounded-full text-lg font-bold shadow-xl hover:bg-brand-brown transition-all flex items-center gap-2 group">
            Order Now <ChevronRight className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#products" className="bg-white text-brand-brown border border-brand-brown/10 px-8 py-4 rounded-full text-lg font-bold shadow-lg hover:bg-brand-yellow/10 transition-all">
            Explore Products
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, type: 'spring' }}
        className="relative"
      >
        <div className="absolute -inset-4 bg-brand-yellow rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <img 
          src="https://images.slurrp.com/webstories/wp-content/uploads/2024/09/Achappam_ambient.webp" 
          alt="Traditional South Indian Achchu Murukku" 
          className="relative z-10 rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl z-20 hidden md:block">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-2 rounded-full text-green-600"><ShieldCheck /></div>
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase">Certified Quality</p>
              <p className="font-bold">ISO 9001:2015</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="section-padding bg-white">
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative"
      >
        <img 
          src="https://www.nagercoilchips.com/cdn/shop/files/Acchu-Murukku_380x380.jpg?v=1772280982" 
          alt="Traditional Snack Making" 
          className="rounded-3xl shadow-2xl"
          referrerPolicy="no-referrer"
        />
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-yellow/10 rounded-full -z-10"></div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-4xl font-serif font-bold mb-8 leading-tight">
          A Legacy of Taste <br />
          <span className="text-brand-red italic">Since Decades</span>
        </h2>
        <div className="space-y-6 text-lg text-brand-brown/80 leading-relaxed">
          <p>
            Arasan Murukku is one of the leading traditional snack producers offering authentic murukku with unmatched flavor and quality. The secret of our success lies in carefully sourced ingredients, consistent quality control, and dedication to preserving traditional recipes.
          </p>
          <p>
            We pride ourselves on delivering snacks that combine tradition, taste, and trust. Our commitment to quality and hygiene ensures every bite is crispy, delicious, and satisfying.
          </p>
        </div>
        
        <div className="grid grid-cols-2 gap-6 mt-10">
          <div className="p-4 border-l-4 border-brand-red bg-brand-cream">
            <p className="text-3xl font-bold text-brand-red">100%</p>
            <p className="text-sm font-medium">Natural Ingredients</p>
          </div>
          <div className="p-4 border-l-4 border-brand-yellow bg-brand-cream">
            <p className="text-3xl font-bold text-brand-yellow">ISO</p>
            <p className="text-sm font-medium">9001:2015 Certified</p>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const Products = () => (
  <section id="products" className="section-padding bg-brand-cream">
    <div className="max-w-7xl mx-auto text-center mb-16">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-serif font-bold mb-4"
      >
        Our Special <span className="text-brand-red italic">Snacks</span>
      </motion.h2>
      <p className="text-brand-brown/60 max-w-2xl mx-auto">Handcrafted with love using traditional recipes passed down through generations.</p>
    </div>

    <div className="grid md:grid-cols-3 gap-8">
      {PRODUCTS.map((product, idx) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1 }}
          className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all group"
        >
          <div className="h-64 overflow-hidden relative">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 right-4 bg-brand-yellow text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Best Seller</div>
          </div>
          <div className="p-8">
            <h3 className="text-2xl font-serif font-bold mb-3">{product.name}</h3>
            <p className="text-brand-brown/70 mb-6 leading-relaxed">{product.description}</p>
            <a href="#order" className="text-brand-red font-bold flex items-center gap-2 hover:gap-3 transition-all">
              Order Now <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

const WhyChooseUs = () => (
  <section className="section-padding bg-brand-brown text-white relative overflow-hidden">
    <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
    <div className="max-w-7xl mx-auto relative z-10">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-serif font-bold mb-8">Why Choose <span className="text-brand-yellow italic">Arasan Murukku?</span></h2>
          <div className="space-y-6">
            {FEATURES.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-brand-yellow">
                  {feature.icon}
                </div>
                <span className="text-xl font-medium">{feature.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="bg-white/5 backdrop-blur-lg p-10 rounded-3xl border border-white/10">
          <div className="flex gap-1 mb-6">
            {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-6 h-6 fill-brand-yellow text-brand-yellow" />)}
          </div>
          <p className="text-2xl font-serif italic mb-8 leading-relaxed">
            "The crunchiest and most authentic murukku I've ever had. It reminds me of my grandmother's cooking. Truly the best from Thoothukudi!"
          </p>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-brand-yellow/20 overflow-hidden">
               <img src="https://picsum.photos/seed/user1/100/100" alt="Customer" referrerPolicy="no-referrer" />
            </div>
            <div>
              <p className="font-bold">Rajesh Kumar</p>
              <p className="text-sm text-white/60">Verified Customer</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Process = () => (
  <section id="process" className="section-padding bg-white">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-serif font-bold mb-4">Our <span className="text-brand-red italic">Process</span></h2>
        <p className="text-brand-brown/60">How we ensure the perfect crunch in every bite.</p>
      </div>
      
      <div className="grid md:grid-cols-4 gap-8">
        {PROCESS_STEPS.map((step, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="text-center group"
          >
            <div className="w-20 h-20 bg-brand-cream rounded-full flex items-center justify-center text-brand-red text-3xl font-serif font-bold mx-auto mb-6 group-hover:bg-brand-red group-hover:text-white transition-all duration-500 shadow-lg">
              0{idx + 1}
            </div>
            <h3 className="text-xl font-bold mb-3">{step.title}</h3>
            <p className="text-brand-brown/70 text-sm leading-relaxed">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Gallery = () => (
  <section className="py-20 bg-brand-cream overflow-hidden">
    <div className="flex gap-4 animate-scroll whitespace-nowrap">
      {[...GALLERY_IMAGES, ...GALLERY_IMAGES].map((src, idx) => (
        <div key={idx} className="w-80 h-80 flex-shrink-0 rounded-2xl overflow-hidden shadow-xl">
          <img 
            src={src} 
            alt={`Gallery ${idx}`} 
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
        </div>
      ))}
    </div>
    <style>{`
      @keyframes scroll {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      .animate-scroll {
        animation: scroll 40s linear infinite;
      }
    `}</style>
  </section>
);

const OrderForm = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => setStatus('success'), 1500);
  };

  return (
    <section id="order" className="section-padding bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="bg-brand-cream rounded-3xl p-8 md:p-12 shadow-2xl border border-brand-yellow/10">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-serif font-bold mb-4">Place Your <span className="text-brand-red italic">Order</span></h2>
            <p className="text-brand-brown/60">Fill in the details below and we'll get back to you for confirmation.</p>
          </div>

          {status === 'success' ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Order Received!</h3>
              <p className="text-brand-brown/70 mb-8">Thank you for choosing Arasan Murukku. We will contact you shortly.</p>
              <button onClick={() => setStatus('idle')} className="text-brand-red font-bold underline">Place another order</button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-brand-brown/60">Name</label>
                <input required type="text" className="w-full px-4 py-3 rounded-xl border border-brand-brown/10 focus:ring-2 focus:ring-brand-red outline-none transition-all" placeholder="Your Name" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-brand-brown/60">Phone Number</label>
                <input required type="tel" className="w-full px-4 py-3 rounded-xl border border-brand-brown/10 focus:ring-2 focus:ring-brand-red outline-none transition-all" placeholder="+91 XXXXX XXXXX" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-brand-brown/60">Email</label>
                <input required type="email" className="w-full px-4 py-3 rounded-xl border border-brand-brown/10 focus:ring-2 focus:ring-brand-red outline-none transition-all" placeholder="your@email.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-brand-brown/60">Product Selection</label>
                <select className="w-full px-4 py-3 rounded-xl border border-brand-brown/10 focus:ring-2 focus:ring-brand-red outline-none transition-all bg-white">
                  <option>Traditional Murukku</option>
                  <option>Achu Murukku</option>
                  <option>Coconut Milk Murukku</option>
                  <option>Mixed Combo Pack</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-brand-brown/60">Order Quantity</label>
                <input required type="text" className="w-full px-4 py-3 rounded-xl border border-brand-brown/10 focus:ring-2 focus:ring-brand-red outline-none transition-all" placeholder="e.g., 500g, 1kg, 5 packs" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-bold uppercase tracking-wider text-brand-brown/60">Message / Delivery Details</label>
                <textarea required rows={3} className="w-full px-4 py-3 rounded-xl border border-brand-brown/10 focus:ring-2 focus:ring-brand-red outline-none transition-all" placeholder="Full Address with Pincode and any specific instructions"></textarea>
              </div>
              <button 
                disabled={status === 'submitting'}
                className="md:col-span-2 bg-brand-red text-white py-4 rounded-xl font-bold text-lg shadow-xl hover:bg-brand-brown transition-all disabled:opacity-50"
              >
                {status === 'submitting' ? 'Processing...' : 'Place Order Now'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section id="contact" className="section-padding bg-brand-cream">
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
      <div>
        <h2 className="text-4xl font-serif font-bold mb-8">Get in <span className="text-brand-red italic">Touch</span></h2>
        <div className="space-y-8">
          <div className="flex gap-6">
            <div className="w-14 h-14 bg-white rounded-2xl shadow-lg flex items-center justify-center text-brand-red flex-shrink-0">
              <MapPin />
            </div>
            <div>
              <h4 className="font-bold text-lg mb-1">Our Location</h4>
              <p className="text-brand-brown/70 leading-relaxed">
                53, Ettayapuram Road Extension,<br />
                Near Thilak Hotel,<br />
                Thoothukudi, Tamil Nadu, India
              </p>
            </div>
          </div>
          
          <div className="flex gap-6">
            <div className="w-14 h-14 bg-white rounded-2xl shadow-lg flex items-center justify-center text-brand-red flex-shrink-0">
              <Phone />
            </div>
            <div>
              <h4 className="font-bold text-lg mb-1">Call Us</h4>
              <p className="text-brand-brown/70">+91 98945 13410</p>
              <p className="text-brand-brown/70">+91 98421 47262</p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="w-14 h-14 bg-white rounded-2xl shadow-lg flex items-center justify-center text-brand-red flex-shrink-0">
              <Mail />
            </div>
            <div>
              <h4 className="font-bold text-lg mb-1">Email Us</h4>
              <p className="text-brand-brown/70">no1.arasan@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="rounded-3xl overflow-hidden shadow-2xl h-[400px] border-8 border-white">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3943.513524388373!2d78.1348!3d8.8123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b03f09000000001%3A0x0!2zOMKwNDgnNDQuMyJOIDc4wrAwOCcwNS4zIkU!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy"
          title="Arasan Murukku Location"
        ></iframe>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-brand-brown text-white pt-20 pb-10 px-6">
    <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-16">
      <div className="col-span-2">
        <div className="flex items-center gap-2 mb-6">
          <img 
            src="https://img.freepik.com/premium-vector/letter-crown-logo-royal-crown-logo-spa-yoga-beauty-fashion-star-elegant-luxury-sign_752325-724.jpg" 
            alt="Arasan Murukku Logo" 
            className="w-12 h-12 rounded-full object-cover"
            referrerPolicy="no-referrer"
          />
          <span className="text-3xl font-serif font-bold">Arasan Murukku</span>
        </div>
        <p className="text-white/60 max-w-md leading-relaxed mb-8">
          Preserving the authentic flavors of Tamil Nadu since decades. We bring you the finest, crunchiest, and most traditional snacks from Thoothukudi to your doorstep.
        </p>
        <div className="flex gap-4">
          <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-red transition-all"><Instagram size={20} /></a>
          <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-red transition-all"><Facebook size={20} /></a>
          <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-red transition-all"><Twitter size={20} /></a>
        </div>
      </div>
      
      <div>
        <h4 className="font-bold text-lg mb-6">Quick Links</h4>
        <ul className="space-y-4 text-white/60">
          <li><a href="#about" className="hover:text-brand-yellow transition-all">About Us</a></li>
          <li><a href="#products" className="hover:text-brand-yellow transition-all">Our Products</a></li>
          <li><a href="#process" className="hover:text-brand-yellow transition-all">Our Process</a></li>
          <li><a href="#order" className="hover:text-brand-yellow transition-all">Order Now</a></li>
        </ul>
      </div>

      <div>
        <h4 className="font-bold text-lg mb-6">Contact Info</h4>
        <ul className="space-y-4 text-white/60">
          <li className="flex gap-3"><MapPin size={18} className="text-brand-yellow flex-shrink-0" /> 53, Ettayapuram Road, Thoothukudi</li>
          <li className="flex gap-3"><Phone size={18} className="text-brand-yellow flex-shrink-0" /> +91 98945 13410</li>
          <li className="flex gap-3"><Mail size={18} className="text-brand-yellow flex-shrink-0" /> no1.arasan@gmail.com</li>
        </ul>
      </div>
    </div>
    
    <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 text-center text-white/40 text-sm">
      <p>&copy; {new Date().getFullYear()} Arasan Murukku. All rights reserved. ISO 9001:2015 Certified.</p>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Products />
      <WhyChooseUs />
      <Process />
      <Gallery />
      <OrderForm />
      <Contact />
      <Footer />
    </div>
  );
}
