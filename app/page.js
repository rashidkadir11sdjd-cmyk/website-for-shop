"use client";
import React, { useState } from 'react';
import { Phone, MapPin, Wrench, Monitor, Smartphone, Cpu, Menu, X, Clock, MessageCircle, CheckCircle } from 'lucide-react';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Contact Details
  const phoneNumber = "923044225126"; // WhatsApp Format
  const displayPhone = "0304-4225126";

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      
      {/* --- NAVBAR --- */}
      <nav className="fixed w-full bg-white/95 backdrop-blur-sm shadow-md z-50">
        <div className="container mx-auto px-4 md:px-6 py-4 flex justify-between items-center">
          {/* Logo Area - NAME CHANGED */}
          <div className="flex items-center gap-2">
            <Cpu className="text-blue-600 h-8 w-8" />
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
              Qadri <span className="text-blue-600">Pc</span>
            </h1>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 font-medium text-gray-700">
            <button onClick={() => scrollToSection('home')} className="hover:text-blue-600 transition">Home</button>
            <button onClick={() => scrollToSection('services')} className="hover:text-blue-600 transition">Services</button>
            <button onClick={() => scrollToSection('pc-build')} className="hover:text-blue-600 transition">Custom PC</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-blue-600 transition">Contact</button>
          </div>

          {/* Call Button (Desktop) */}
          <div className="hidden md:block">
            <a href={`tel:${phoneNumber}`} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-bold flex items-center gap-2 transition shadow-md">
              <Phone size={18}/> Call Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-700">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 p-4 flex flex-col space-y-4 shadow-xl absolute w-full">
            <button onClick={() => scrollToSection('home')} className="text-left font-medium py-2 border-b border-gray-100">Home</button>
            <button onClick={() => scrollToSection('services')} className="text-left font-medium py-2 border-b border-gray-100">Services</button>
            <button onClick={() => scrollToSection('pc-build')} className="text-left font-medium py-2 border-b border-gray-100">Custom PC</button>
            <button onClick={() => scrollToSection('contact')} className="text-left font-medium py-2">Contact Us</button>
            <a href={`tel:${phoneNumber}`} className="bg-blue-600 text-white text-center py-3 rounded-lg font-bold">
              Call {displayPhone}
            </a>
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="home" className="relative pt-24 pb-12 md:pt-32 md:pb-24 overflow-hidden">
        {/* Background Image - New Reliable Link */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&q=80&w=1920" 
            alt="Computer Shop Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/70"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
          <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold mb-4 animate-pulse">
            Mustafabad (Lelyani) ka No.1 Tech Store
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Laptop, Mobile & <br/> <span className="text-blue-400">Gaming PC Solutions</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mb-8">
            Hum karte hain Buying, Selling aur Repairing. Chahe naya PC banwana ho ya purana laptop repair karwana ho, hum hain aapke liye.
          </p>
          <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
            <button onClick={() => scrollToSection('contact')} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg shadow-lg transition flex items-center justify-center gap-2">
              <Phone size={20}/> Contact Us
            </button>
            <a href={`https://wa.me/${phoneNumber}`} target="_blank" rel="noopener noreferrer" className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-bold text-lg shadow-lg transition flex items-center justify-center gap-2">
              <MessageCircle size={20}/> WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* --- SERVICES SECTION --- */}
      <section id="services" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Humari Services</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-4 rounded"></div>
            <p className="text-gray-600 mt-4">Ek hi chhat ke niche tamam sahuliyaat.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Service 1: Buy & Sell - NEW IMAGE */}
            <div className="group bg-gray-50 rounded-2xl p-6 hover:bg-white hover:shadow-xl transition border border-gray-100">
              <div className="h-48 overflow-hidden rounded-xl mb-6 bg-gray-200">
                <img 
                  src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800" 
                  alt="Laptop Collection" 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2"><Monitor className="text-blue-600"/> Buy & Sell</h3>
              <p className="text-gray-600">New aur Used Laptops, Computers aur Mobiles ki khareed-o-farokht munasib daam par.</p>
            </div>

            {/* Service 2: Repairing - NEW IMAGE */}
            <div className="group bg-gray-50 rounded-2xl p-6 hover:bg-white hover:shadow-xl transition border border-gray-100">
              <div className="h-48 overflow-hidden rounded-xl mb-6 bg-gray-200">
                <img 
                  src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&q=80&w=800" 
                  alt="Repairing Lab" 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2"><Wrench className="text-green-600"/> Repairing Lab</h3>
              <p className="text-gray-600">Laptop dead hai ya Mobile ki screen toot gayi? Hum har kisam ki hardware repairing karte hain.</p>
            </div>

            {/* Service 3: Custom PC - NEW IMAGE */}
            <div className="group bg-gray-50 rounded-2xl p-6 hover:bg-white hover:shadow-xl transition border border-gray-100">
              <div className="h-48 overflow-hidden rounded-xl mb-6 bg-gray-200">
                <img 
                  src="https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800" 
                  alt="Custom PC Build" 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2"><Cpu className="text-purple-600"/> Custom PC Build</h3>
              <p className="text-gray-600">Gaming, Video Editing ya Office work ke liye 0 se Computer banwayein.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- CUSTOM PC HIGHLIGHT --- */}
      <section id="pc-build" className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="md:w-1/2">
               <img 
                 src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=800" 
                 alt="Gaming PC Setup" 
                 className="rounded-2xl shadow-2xl border-2 border-blue-500"
               />
            </div>
            <div className="md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-blue-400">Apna Dream PC Banwayein!</h2>
              <p className="text-gray-300 text-lg mb-6">
                Hum jante hain ke har user ki requirement alag hoti hai. Hum apke budget mein best performance PC design karke dete hain.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3"><CheckCircle className="text-green-400"/> High-End Gaming Rigs</li>
                <li className="flex items-center gap-3"><CheckCircle className="text-green-400"/> Professional Video Editing Workstations</li>
                <li className="flex items-center gap-3"><CheckCircle className="text-green-400"/> Best Cable Management</li>
                <li className="flex items-center gap-3"><CheckCircle className="text-green-400"/> RGB & Aesthetic Builds</li>
              </ul>
              <button onClick={() => scrollToSection('contact')} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-bold transition w-full md:w-auto">
                Quote Hasil Karein
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- CONTACT & LOCATION SECTION --- */}
      <section id="contact" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">Shop Location & Contact</h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Info Card */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-blue-600 h-full">
              <h3 className="text-2xl font-bold mb-6">Contact Details</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-full text-blue-600 mt-1">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Address</h4>
                    <p className="text-gray-600">Nazd Shikah Wali Masjid, Mustafabad (Lelyani),<br/> Zillah Kasur</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-full text-green-600 mt-1">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Phone Number</h4>
                    <a href={`tel:${phoneNumber}`} className="text-gray-600 hover:text-green-600 font-medium text-lg block">
                      {displayPhone}
                    </a>
                    <a href={`https://wa.me/${phoneNumber}`} className="text-green-500 text-sm font-bold">WhatsApp Available</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-purple-100 p-3 rounded-full text-purple-600 mt-1">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Shop Timings</h4>
                    <p className="text-gray-600">Subah 08:00 AM se</p>
                    <p className="text-gray-600">Raat 10:00 PM tak</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder / Visual */}
            <div className="bg-white p-2 rounded-2xl shadow-lg h-full min-h-[300px] relative overflow-hidden group">
              {/* Map Image */}
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800" 
                alt="Location Map" 
                className="w-full h-full object-cover rounded-xl opacity-80 group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 rounded-xl">
                 <MapPin className="text-red-500 h-16 w-16 animate-bounce" />
                 <p className="text-white font-bold text-xl mt-2">Visit Qadri Pc</p>
                 <a 
                   href="https://maps.google.com" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="mt-4 bg-white text-black px-6 py-2 rounded-full font-bold hover:bg-gray-200 transition"
                 >
                   Open in Google Maps
                 </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-gray-900 text-gray-400 py-8 text-center border-t border-gray-800">
        <div className="container mx-auto px-4">
          <p className="mb-2 text-lg font-semibold text-white">Qadri Pc - Tech Solutions</p>
          <p>&copy; 2024 All Rights Reserved.</p>
          <p className="text-sm mt-4">Deals in: Laptops, Mobiles, Accessories & Repairing</p>
        </div>
      </footer>

    </div>
  );
}