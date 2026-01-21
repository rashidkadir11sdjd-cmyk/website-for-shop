"use client";
import React, { useState } from 'react';
import { Phone, MapPin, Wrench, Monitor, Smartphone, Cpu, Menu, X, Clock, MessageCircle, CheckCircle, User, Code } from 'lucide-react';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Contact Details
  const phoneNumber1 = "923044225126"; 
  const phoneNumber2 = "923124225126";
  const displayPhone1 = "0304-4225126";
  const displayPhone2 = "0312-4225126";
  
  // Developer Details
  const devName = "M. Mubashar Ameen";
  const devPhone = "0329-7766036";
  const devWhatsapp = "923297766036";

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
          {/* Logo Area */}
          <div className="flex items-center gap-2">
            <Cpu className="text-blue-800 h-8 w-8" />
            <div className="leading-tight">
              <h1 className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight">
                Qadri <span className="text-blue-700">Computer</span>
              </h1>
              <p className="text-xs text-blue-600 font-semibold tracking-wide">& Mobile Center</p>
            </div>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 font-medium text-gray-700">
            <button onClick={() => scrollToSection('home')} className="hover:text-blue-700 transition">Home</button>
            <button onClick={() => scrollToSection('services')} className="hover:text-blue-700 transition">Services</button>
            <button onClick={() => scrollToSection('pc-build')} className="hover:text-blue-700 transition">Custom PC</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-blue-700 transition">Contact</button>
          </div>

          {/* Call Button (Desktop) */}
          <div className="hidden md:block">
            <a href={`tel:${phoneNumber1}`} className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-2 rounded-full font-bold flex items-center gap-2 transition shadow-md">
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
            <a href={`tel:${phoneNumber1}`} className="bg-blue-700 text-white text-center py-3 rounded-lg font-bold">
              Call {displayPhone1}
            </a>
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="home" className="relative pt-28 pb-12 md:pt-40 md:pb-24 overflow-hidden bg-gray-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&q=80&w=1920" 
            alt="Computer Shop Background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/10 to-gray-900"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
          <span className="bg-yellow-500 text-black px-4 py-1 rounded-full text-sm font-bold mb-4 animate-pulse">
            Welcome to Qadri Computer & Mobile Center
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
            Complete Tech Solutions <br/> <span className="text-blue-400">Under One Roof</span>
          </h1>
          <p className="text-gray-200 text-lg md:text-xl max-w-2xl mb-8 font-light">
            Deals in: Computers, Laptops, Mobiles & Accessories. 
            <br/>Wholesale Rates par saman dastyab hai.
          </p>
          <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
            <button onClick={() => scrollToSection('contact')} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg shadow-lg transition flex items-center justify-center gap-2 border border-blue-400">
              <Phone size={20}/> Contact Us
            </button>
            <a href={`https://wa.me/${phoneNumber1}`} target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-bold text-lg shadow-lg transition flex items-center justify-center gap-2">
              <MessageCircle size={20}/> WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* --- SHOP BANNER SECTION --- */}
      <section className="py-12 bg-gray-100">
        <div className="container mx-auto px-4">
            <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Official Store Banner</h2>
            </div>
            <div className="flex justify-center">
                {/* Banner Image Container */}
                <div className="relative rounded-xl overflow-hidden shadow-2xl border-4 border-blue-800 max-w-4xl w-full">
                    <img 
                        src="/don.jpeg" 
                        alt="Qadri Computer Banner" 
                        className="w-full h-auto object-contain bg-white"
                    />
                </div>
            </div>
        </div>
      </section>

      {/* --- SERVICES SECTION --- */}
      <section id="services" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Humari Services</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-4 rounded"></div>
            <p className="text-gray-600 mt-4">Tasalli bakhash kaam, munasib daam.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Service 1: Buy & Sell */}
            <div className="group bg-gray-50 rounded-2xl p-6 hover:bg-white hover:shadow-xl transition border border-gray-100">
              <div className="h-48 overflow-hidden rounded-xl mb-6 bg-gray-200">
                <img 
                  src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800" 
                  alt="Laptop Collection" 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2"><Monitor className="text-blue-600"/> Buy & Sell</h3>
              <p className="text-gray-600">New aur Used Laptops, Computers aur Mobiles ki khareed-o-farokht wholesale rates par.</p>
            </div>

            {/* Service 2: Repairing */}
            <div className="group bg-gray-50 rounded-2xl p-6 hover:bg-white hover:shadow-xl transition border border-gray-100">
              <div className="h-48 overflow-hidden rounded-xl mb-6 bg-gray-200">
                <img 
                  src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&q=80&w=800" 
                  alt="Repairing Lab" 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2"><Wrench className="text-green-600"/> Repairing Lab</h3>
              <p className="text-gray-600">Computer, Laptop aur Mobile ki repairing ka kaam tasalli bakhash kiya jata hai.</p>
            </div>

            {/* Service 3: Accessories */}
            <div className="group bg-gray-50 rounded-2xl p-6 hover:bg-white hover:shadow-xl transition border border-gray-100">
              <div className="h-48 overflow-hidden rounded-xl mb-6 bg-gray-200">
                <img 
                  src="https://images.unsplash.com/photo-1616440347437-b1c73416efc2?auto=format&fit=crop&q=80&w=800" 
                  alt="Computer Accessories" 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2"><Cpu className="text-purple-600"/> Accessories</h3>
              <p className="text-gray-600">Tamam Computer Accessories, Bags, Chargers aur Handsfree dastyab hain.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- CUSTOM PC HIGHLIGHT --- */}
      <section id="pc-build" className="py-16 bg-blue-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-800 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-800 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="md:w-1/2">
               <img 
                 src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=800" 
                 alt="Gaming PC Setup" 
                 className="rounded-2xl shadow-2xl border-4 border-white/20"
               />
            </div>
            <div className="md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-yellow-400">Custom PC Builds</h2>
              <p className="text-blue-100 text-lg mb-6">
                Hum jante hain ke har user ki requirement alag hoti hai. Hum apke budget mein best performance PC design karke dete hain.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3"><CheckCircle className="text-yellow-400"/> Gaming & Editing Rigs</li>
                <li className="flex items-center gap-3"><CheckCircle className="text-yellow-400"/> Office & Home Computers</li>
                <li className="flex items-center gap-3"><CheckCircle className="text-yellow-400"/> Reasonable Prices</li>
              </ul>
              <button onClick={() => scrollToSection('contact')} className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-3 rounded-lg font-bold transition w-full md:w-auto">
                Get Quotation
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
            <div className="bg-white p-8 rounded-2xl shadow-lg border-l-8 border-blue-800 h-full">
              <h3 className="text-2xl font-bold mb-6 text-gray-800">Contact Details</h3>
              
              <div className="space-y-6">
                {/* Owner Name */}
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-full text-blue-800 mt-1">
                    <User size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Proprietor</h4>
                    <p className="text-xl text-blue-800 font-bold">Rashid Mohi-ud-Din Qadri</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-full text-green-700 mt-1">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Mobile Numbers</h4>
                    <a href={`tel:${phoneNumber1}`} className="text-gray-700 hover:text-green-700 font-medium text-lg block">
                      {displayPhone1}
                    </a>
                    <a href={`tel:${phoneNumber2}`} className="text-gray-700 hover:text-green-700 font-medium text-lg block">
                      {displayPhone2}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-red-100 p-3 rounded-full text-red-600 mt-1">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Address</h4>
                    <p className="text-gray-600 font-medium">Nazd Shikah Wali Masjid,<br/> Mustafabad (Lelyani), District Kasur</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white p-2 rounded-2xl shadow-lg h-full min-h-[300px] relative overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800" 
                alt="Location Map" 
                className="w-full h-full object-cover rounded-xl opacity-80 group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 rounded-xl">
                 <MapPin className="text-red-500 h-16 w-16 animate-bounce" />
                 <p className="text-white font-bold text-xl mt-2">Visit Qadri Computer Center</p>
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

      {/* --- FOOTER (WITH DEVELOPER CREDIT) --- */}
      <footer className="bg-gray-900 text-gray-400 py-10 text-center border-t border-gray-800">
        <div className="container mx-auto px-4">
          
          {/* Shop Copyright */}
          <div className="mb-8">
            <p className="mb-2 text-xl font-bold text-white tracking-wide">Qadri Computer & Mobile Center</p>
            <p className="text-sm text-gray-500">Mustafabad (Lelyani), Kasur</p>
            <p className="mt-2 text-xs text-gray-600">&copy; 2024 All Rights Reserved.</p>
          </div>

          {/* DEVELOPER CREDIT AREA */}
          <div className="border-t border-gray-800 pt-6 mt-6 max-w-md mx-auto">
            <p className="text-xs font-medium uppercase tracking-widest text-gray-600 mb-3 flex items-center justify-center gap-2">
              <Code size={14} /> Website Developed By
            </p>
            
            <div className="inline-block bg-gray-800 rounded-xl px-6 py-4 border border-gray-700 hover:border-blue-600 transition duration-300 group">
              <p className="text-lg font-bold text-blue-400 group-hover:text-blue-300 transition">
                {devName}
              </p>
              <a href={`https://wa.me/${devWhatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 mt-2 text-sm text-green-500 hover:text-green-400 font-medium transition">
                <span className="bg-green-900/20 p-1.5 rounded-full"><Phone size={14}/></span>
                {devPhone}
              </a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}