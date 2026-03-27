'use client';

import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const slideImages = [
  "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1200&q=80",
  "https://images.unsplash.com/photo-1578575437130-527eed3abbec?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1200&q=80",
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1200&q=80"
];

export default function HomeUI() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showProgress, setShowProgress] = useState(false);

  // 1. Hero Slideshow Logic
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideImages.length);
    }, 6000);
    return () => clearInterval(slideInterval);
  }, []);

  // 2. Back to Top Logic & Scroll Progress Ring
  useEffect(() => {
    const handleScroll = () => {
      const scrollPx = document.documentElement.scrollTop || document.body.scrollTop;
      const winHeightPx = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      
      const pct = Math.min(Math.max((scrollPx / winHeightPx) * 100, 0), 100);
      
      setScrollProgress(pct);
      setShowProgress(scrollPx > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getGradient = () => {
    if (scrollProgress <= 33.33) {
      return `conic-gradient(#00A859 ${scrollProgress}%, transparent 0)`;
    } else if (scrollProgress <= 66.66) {
      return `conic-gradient(#00A859 33.33%, #FFFFFF 33.33% ${scrollProgress}%, transparent 0)`;
    } else {
      return `conic-gradient(#00A859 33.33%, #FFFFFF 33.33% 66.66%, #D92A1C 66.66% ${scrollProgress}%, transparent 0)`;
    }
  };

  return (
    <>
      <Header />
      
      <main>
        {/* --- HERO SECTION --- */}
        <section className="relative min-h-screen bg-gov-black overflow-hidden flex flex-col justify-center pt-32 pb-16">
          <div id="hero-slideshow" className="absolute inset-0 w-full h-full z-0">
            {slideImages.map((src, idx) => (
              <div key={idx} className={`slide ${idx === currentSlide ? 'active' : ''}`}>
                <img src={src} alt={`Slide ${idx + 1}`} className="w-full h-full object-cover opacity-70" />
              </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-b from-gov-black/80 via-gov-black/50 to-gov-black z-10"></div>
          </div>

          <div className="relative z-20 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-12">
            <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight drop-shadow-2xl">
              Embassy of Somaliland <br /> <span className="text-gov-green">in Tel Aviv</span>
            </h1>
            
            <p className="text-lg text-gray-300 max-w-3xl mx-auto font-bold leading-relaxed mb-16 drop-shadow-lg">
              Exercising sovereign jurisdiction to facilitate streamlined consular services, ratify foreign direct investment, and broadcast official state communiqués between the Republic of Somaliland and the State of Israel.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center pb-12">
              <button className="w-full sm:w-auto bg-gov-green text-white px-8 py-4 rounded-sm font-bold uppercase tracking-wide hover:bg-green-700 transition border border-green-800 shadow-xl flex items-center justify-center">
                <i className="fa-solid fa-passport mr-2"></i> E-Visa Portal
              </button>
              <button className="w-full sm:w-auto bg-white text-gov-black px-8 py-4 rounded-sm font-bold uppercase tracking-wide hover:bg-gray-200 transition shadow-xl flex items-center justify-center">
                <i className="fa-solid fa-newspaper mr-2"></i> Explore News
              </button>
              <button className="w-full sm:w-auto bg-gov-red text-white px-8 py-4 rounded-sm font-bold uppercase tracking-wide hover:bg-red-800 transition border border-red-900 shadow-xl flex items-center justify-center">
                <i className="fa-solid fa-calendar-check mr-2"></i> Appointments
              </button>
            </div>
          </div>
        </section>

        <div className="tricolor-divider relative z-40">
          <div className="c-green"></div><div className="c-white"></div><div className="c-red"></div>
        </div>

        {/* --- CONSULAR SERVICES GRID --- */}
        <section className="py-16 bg-gov-charcoal border-b border-gray-800 relative z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <a href="#" className="bg-gov-gray border border-gray-700 p-6 rounded-lg hover-lift group flex flex-col justify-between h-full">
                <div>
                  <i className="fa-solid fa-plane-arrival text-2xl text-gov-green mb-4"></i>
                  <h3 className="font-serif text-lg text-white mb-2">Electronic Travel Auth (ETA)</h3>
                  <p className="text-xs text-gray-400">Secure entry authorization for international travelers.</p>
                </div>
                <i className="fa-solid fa-arrow-right mt-6 text-gray-600 group-hover:text-gov-green transition-colors"></i>
              </a>

              <a href="#" className="bg-gov-gray border border-gray-700 p-6 rounded-lg hover-lift group flex flex-col justify-between h-full">
                <div>
                  <i className="fa-solid fa-id-card text-2xl text-gov-red mb-4"></i>
                  <h3 className="font-serif text-lg text-white mb-2">Passports</h3>
                  <p className="text-xs text-gray-400">Apply for new or replacement Somaliland Passports.</p>
                </div>
                <i className="fa-solid fa-arrow-right mt-6 text-gray-600 group-hover:text-gov-red transition-colors"></i>
              </a>

              <a href="#" className="bg-gov-gray border border-gray-700 p-6 rounded-lg hover-lift group flex flex-col justify-between h-full">
                <div>
                  <i className="fa-solid fa-file-signature text-2xl text-white mb-4"></i>
                  <h3 className="font-serif text-lg text-white mb-2">Legalization</h3>
                  <p className="text-xs text-gray-400">Authentication of civil and corporate state documents.</p>
                </div>
                <i className="fa-solid fa-arrow-right mt-6 text-gray-600 group-hover:text-white transition-colors"></i>
              </a>

              <a href="#" className="bg-gov-gray border border-gray-700 p-6 rounded-lg hover-lift group flex flex-col justify-between h-full">
                <div>
                  <i className="fa-solid fa-scale-balanced text-2xl text-gov-green mb-4"></i>
                  <h3 className="font-serif text-lg text-white mb-2">Trade Registry</h3>
                  <p className="text-xs text-gray-400">Submit petitions for bilateral commercial operations.</p>
                </div>
                <i className="fa-solid fa-arrow-right mt-6 text-gray-600 group-hover:text-gov-green transition-colors"></i>
              </a>

              <a href="#" className="bg-gov-gray border border-gray-700 p-6 rounded-lg hover-lift group flex flex-col justify-between h-full">
                <div>
                  <i className="fa-solid fa-handshake-angle text-2xl text-gov-red mb-4"></i>
                  <h3 className="font-serif text-lg text-white mb-2">Consular Aid</h3>
                  <p className="text-xs text-gray-400">Emergency repatriation and citizen welfare services.</p>
                </div>
                <i className="fa-solid fa-arrow-right mt-6 text-gray-600 group-hover:text-gov-red transition-colors"></i>
              </a>
            </div>
          </div>
        </section>

        {/* --- GUIDING PRINCIPLES --- */}
        <section className="py-16 bg-gov-black border-b border-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-xs text-gov-white font-bold tracking-widest uppercase mb-2">Our Mandate</h2>
              <h3 className="text-4xl font-serif text-white">Guiding Principles</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="group relative rounded-xl overflow-hidden h-[400px] hover-lift">
                <img src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1200&q=80" className="img-portrait absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-30 transition-opacity duration-500" alt="Mission" />
                <div className="absolute inset-0 bg-gradient-to-t from-gov-black via-gov-black/60 to-transparent"></div>
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <i className="fa-solid fa-bullseye text-3xl text-gov-green mb-4"></i>
                  <h4 className="text-2xl font-serif text-white mb-3">Our Mission</h4>
                  <p className="text-gray-300 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0 line-clamp-3">
                    To actively promote and protect the national interests of Somaliland within the State of Israel, fostering resilient partnerships in trade, technology, and mutual security.
                  </p>
                  <button className="bg-gov-green/20 border border-gov-green text-white hover:bg-gov-green px-5 py-2.5 rounded text-xs font-bold uppercase tracking-wider w-max transition">Read More</button>
                </div>
              </div>

              <div className="group relative rounded-xl overflow-hidden h-[400px] hover-lift">
                <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1200&q=80" className="img-portrait absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-30 transition-opacity duration-500" alt="Vision" />
                <div className="absolute inset-0 bg-gradient-to-t from-gov-black via-gov-black/60 to-transparent"></div>
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <i className="fa-solid fa-eye text-3xl text-white mb-4"></i>
                  <h4 className="text-2xl font-serif text-white mb-3">Our Vision</h4>
                  <p className="text-gray-300 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0 line-clamp-3">
                    Envisioning a future defined by deeply integrated diplomatic channels, where shared innovation between our peoples drives enduring peace and unprecedented economic prosperity.
                  </p>
                  <button className="bg-white/10 border border-white text-white hover:bg-white hover:text-black px-5 py-2.5 rounded text-xs font-bold uppercase tracking-wider w-max transition">Read More</button>
                </div>
              </div>

              <div className="group relative rounded-xl overflow-hidden h-[400px] hover-lift">
                <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1200&q=80" className="img-portrait absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-30 transition-opacity duration-500" alt="Values" />
                <div className="absolute inset-0 bg-gradient-to-t from-gov-black via-gov-black/60 to-transparent"></div>
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <i className="fa-solid fa-scale-balanced text-3xl text-gov-red mb-4"></i>
                  <h4 className="text-2xl font-serif text-white mb-3">Core Values</h4>
                  <p className="text-gray-300 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0 line-clamp-3">
                    Guided by integrity, transparency, and the unwavering commitment to democratic principles, we serve our citizens abroad while building bridges of cultural understanding.
                  </p>
                  <button className="bg-gov-red/20 border border-gov-red text-white hover:bg-gov-red px-5 py-2.5 rounded text-xs font-bold uppercase tracking-wider w-max transition">Read More</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- AMBASSADOR DESK --- */}
        <section className="py-16 bg-gov-black border-b border-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-16 items-center">
              <div className="w-full md:w-1/3 relative ambassador-wrapper cursor-pointer">
                <div className="absolute inset-0 bg-gov-green translate-x-4 translate-y-4 rounded-lg transition-transform duration-500 group-hover:translate-x-6 group-hover:translate-y-6"></div>
                <img src="https://apanews.net/wp-content/uploads/2026/02/new-somaliland-amb-to-israel-1.jpg" alt="H.E. Dr. Mohamed Hagi" className="relative z-10 w-full h-[500px] object-cover rounded-lg shadow-2xl object-top ambassador-img" />
              </div>
              <div className="w-full md:w-2/3">
                <h2 className="text-xs text-gov-green font-bold tracking-widest uppercase mb-2"><i className="fa-solid fa-pen-nib mr-2"></i> The Ambassador's Desk</h2>
                <h3 className="text-4xl font-serif text-white mb-6">A Message from the Head of Mission</h3>
                
                <div className="ambassador-quote bg-[#1a1a1a] rounded-r-xl border-l-4 border-gov-green p-8 shadow-inner mb-8">
                  <p className="text-gray-200 text-xl font-serif italic leading-relaxed">
                    "Following the historic mutual recognition of our nations, it is my profound honor to serve as the first Ambassador of the Republic of Somaliland to the State of Israel. Our mission is to forge an unbreakable bond centered on mutual prosperity. Drawing from my tenure as representative to Taiwan and as a Presidential advisor, I am committed to advancing our strategic partnership with a dedicated focus on cutting-edge agricultural technology, shared security frameworks, and robust global trade."
                  </p>
                </div>

                <div className="border-l-2 border-gov-red pl-4">
                  <h4 className="font-serif text-white text-xl">H.E. Dr. Mohamed Hagi</h4>
                  <p className="text-sm text-gray-400 uppercase tracking-widest mt-1">Ambassador Extraordinary and Plenipotentiary</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="tricolor-divider">
          <div className="c-green"></div><div className="c-white"></div><div className="c-red"></div>
        </div>

        {/* --- STRATEGIC PARTNERSHIP --- */}
        <section className="py-16 bg-gov-charcoal border-b border-gray-800 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-gov-black to-transparent opacity-50 z-0"></div>
          <div className="absolute right-[-10%] top-[-20%] text-[300px] text-gray-900/20 z-0"><i className="fa-solid fa-globe"></i></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-xs text-gov-red font-bold tracking-widest uppercase mb-2"><i className="fa-solid fa-handshake mr-2"></i> Strategic Partnership</h2>
              <h3 className="text-4xl font-serif text-white mb-4">Somaliland-Israel Ties</h3>
              <div className="h-1 w-24 bg-gov-green mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gov-gray border border-gray-700 p-8 rounded-lg">
                <i className="fa-solid fa-seedling text-3xl text-gov-green mb-6"></i>
                <h4 className="font-serif text-xl text-white mb-4">Agri-Tech & Innovation</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Fostering joint initiatives to implement advanced Israeli agricultural technology in the Horn of Africa. Sharing expertise in drought-resistant crop cultivation to ensure food security.
                </p>
              </div>
              <div className="bg-gov-gray border border-gray-700 p-8 rounded-lg">
                <i className="fa-solid fa-water text-3xl text-white mb-6"></i>
                <h4 className="font-serif text-xl text-white mb-4">Water Management & Health</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Collaborating on state-of-the-art desalination, water conservation infrastructures, and public health systems. Leveraging shared knowledge to manage vital natural resources.
                </p>
              </div>
              <div className="bg-gov-gray border border-gray-700 p-8 rounded-lg">
                <i className="fa-solid fa-anchor text-3xl text-gov-red mb-6"></i>
                <h4 className="font-serif text-xl text-white mb-4">Red Sea Security</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Establishing critical dialogue on regional stability, maritime security, and safe passage along the strategic Gulf of Aden corridor, vital for international commerce.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* --- DISCOVER SOMALILAND GRID --- */}
        <section className="py-16 bg-gov-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16 border-l-4 border-gov-green pl-6 max-w-4xl">
              <h2 className="text-5xl font-serif text-white mb-6">Discover Somaliland</h2>
              <p className="text-gray-300 text-lg font-light leading-relaxed">
                Somaliland, officially the Republic of Somaliland, is a sovereign democratic state in the Horn of Africa. Its capital and largest city is Hargeisa. Characterized by its remarkable stability, democratic governance, and strategic coastline along the Gulf of Aden, Somaliland represents a beacon of economic potential and peace in the region.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="group relative rounded-xl overflow-hidden h-80 hover-lift group-hover:zoom">
                <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1200&q=80" className="img-portrait absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500" alt="Trade" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <i className="fa-solid fa-building-columns text-2xl text-white mb-3"></i>
                  <h3 className="text-2xl font-serif text-white mb-4">Trade & Investment</h3>
                  <button className="bg-gov-green hover:bg-green-700 text-white px-5 py-2 rounded text-xs font-bold uppercase tracking-wider w-max transition">Explore</button>
                </div>
              </div>

              <div className="group relative rounded-xl overflow-hidden h-80 hover-lift group-hover:zoom">
                <img src="https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1200&q=80" className="img-portrait absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500" alt="Tourism" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <i className="fa-solid fa-paw text-2xl text-white mb-3"></i>
                  <h3 className="text-2xl font-serif text-white mb-4">Tourism & Wildlife</h3>
                  <button className="bg-white hover:bg-gray-200 text-black px-5 py-2 rounded text-xs font-bold uppercase tracking-wider w-max transition">Explore</button>
                </div>
              </div>

              <div className="group relative rounded-xl overflow-hidden h-80 hover-lift group-hover:zoom">
                <img src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1200&q=80" className="img-portrait absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500" alt="Culture" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <i className="fa-solid fa-masks-theater text-2xl text-white mb-3"></i>
                  <h3 className="text-2xl font-serif text-white mb-4">Culture</h3>
                  <button className="bg-gov-red hover:bg-red-800 text-white px-5 py-2 rounded text-xs font-bold uppercase tracking-wider w-max transition">Explore</button>
                </div>
              </div>

              <div className="group relative rounded-xl overflow-hidden h-80 hover-lift group-hover:zoom">
                <img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1200&q=80" className="img-portrait absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500" alt="Education" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <i className="fa-solid fa-book-open text-2xl text-white mb-3"></i>
                  <h3 className="text-2xl font-serif text-white mb-4">Education</h3>
                  <button className="bg-transparent border border-white hover:bg-white hover:text-black text-white px-5 py-2 rounded text-xs font-bold uppercase tracking-wider w-max transition">Explore</button>
                </div>
              </div>

              <div className="group relative rounded-xl overflow-hidden h-80 hover-lift group-hover:zoom">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1200&q=80" className="img-portrait absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500" alt="Sports" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <i className="fa-solid fa-medal text-2xl text-white mb-3"></i>
                  <h3 className="text-2xl font-serif text-white mb-4">Sports</h3>
                  <button className="bg-transparent border border-white hover:bg-white hover:text-black text-white px-5 py-2 rounded text-xs font-bold uppercase tracking-wider w-max transition">Explore</button>
                </div>
              </div>

              <div className="group relative rounded-xl overflow-hidden h-80 hover-lift group-hover:zoom">
                <img src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1200&q=80" className="img-portrait absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500" alt="BETA" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <i className="fa-solid fa-microchip text-2xl text-gov-green mb-3"></i>
                  <h3 className="text-2xl font-serif text-white mb-4">The BETA Plan</h3>
                  <button className="bg-gov-green hover:bg-green-700 text-white px-5 py-2 rounded text-xs font-bold uppercase tracking-wider w-max transition">Explore</button>
                </div>
              </div>

              <div className="group relative rounded-xl overflow-hidden h-80 hover-lift group-hover:zoom">
                <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1200&q=80" className="img-portrait absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500" alt="Infrastructure" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <i className="fa-solid fa-road text-2xl text-white mb-3"></i>
                  <h3 className="text-2xl font-serif text-white mb-4">Infrastructure & Ports</h3>
                  <button className="bg-white hover:bg-gray-200 text-black px-5 py-2 rounded text-xs font-bold uppercase tracking-wider w-max transition">Explore</button>
                </div>
              </div>

              <div className="group relative rounded-xl overflow-hidden h-80 hover-lift group-hover:zoom">
                <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1200&q=80" className="img-portrait absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500" alt="Technology" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <i className="fa-solid fa-network-wired text-2xl text-white mb-3"></i>
                  <h3 className="text-2xl font-serif text-white mb-4">Technology & Innovation</h3>
                  <button className="bg-gov-red hover:bg-red-800 text-white px-5 py-2 rounded text-xs font-bold uppercase tracking-wider w-max transition">Explore</button>
                </div>
              </div>

              <div className="group relative rounded-xl overflow-hidden h-80 hover-lift group-hover:zoom">
                <img src="https://images.unsplash.com/photo-1586771107445-d3ca888129ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1200&q=80" className="img-portrait absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500" alt="Agriculture" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <i className="fa-solid fa-leaf text-2xl text-gov-green mb-3"></i>
                  <h3 className="text-2xl font-serif text-white mb-4">Agriculture & Resources</h3>
                  <button className="bg-gov-green hover:bg-green-700 text-white px-5 py-2 rounded text-xs font-bold uppercase tracking-wider w-max transition">Explore</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- A JOURNEY THROUGH TIME --- */}
        <section className="py-20 bg-gov-black border-t border-gray-900 overflow-hidden relative">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0,100 C30,50 70,50 100,0 L100,100 Z" fill="#00A859"></path>
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-xs text-white font-bold tracking-widest uppercase mb-2">A Journey Through Time</h2>
              <h3 className="text-5xl font-serif text-white mb-4">A Shared History</h3>
              <div className="h-1 w-24 bg-gov-red mx-auto"></div>
            </div>

            <div className="space-y-24">
              <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="w-full md:w-1/2 relative group">
                  <div className="absolute inset-0 bg-gov-gray translate-x-3 translate-y-3 rounded border border-gray-800"></div>
                  <img src="https://www.thenationalnews.com/resizer/v2/IMFDHMQJYFAPFLOI3K4GC4ZXKU?smart=true&auth=a2094e96982c586094633d2d9b9187cfd5002555d7e63f30308e6d0d358dfcb0&width=812&height=456" alt="Historical Roots" className="relative z-10 w-full h-[500px] object-cover rounded shadow-2xl filter grayscale hover:grayscale-0 transition duration-700" />
                </div>
                <div className="w-full md:w-1/2 md:pl-10">
                  <span className="text-gov-green font-serif text-xl italic mb-2 block">19th & 20th Centuries</span>
                  <h4 className="text-3xl font-serif text-white mb-6">Foundational Narratives</h4>
                  <p className="text-gray-400 leading-relaxed mb-6 text-lg font-light">
                    Long before formal diplomatic ties, the Horn of Africa served as a historic crossroads for ancient maritime trade routes connecting the Mediterranean to the East. Somaliland’s strategic harbors were pivotal. Historical records trace commercial and cultural exchanges that laid the quiet groundwork for mutual respect between diverse peoples navigating the complexities of regional independence and self-determination.
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row-reverse items-center gap-12">
                <div className="w-full md:w-1/2 relative group">
                  <div className="absolute inset-0 bg-gov-charcoal -translate-x-3 translate-y-3 rounded border border-gray-800"></div>
                  <img src="https://www.geeska.com/sites/default/files/styles/main_664x374/public/2025-12/news%20cover%209.2.jpg.webp?itok=hpOyR28W" alt="Modern Diplomacy" className="relative z-10 w-full h-[500px] object-cover rounded shadow-2xl filter contrast-125 transition duration-700" />
                </div>
                <div className="w-full md:w-1/2 md:pr-10">
                  <span className="text-gov-white font-serif text-xl italic mb-2 block">Present Day</span>
                  <h4 className="text-3xl font-serif text-white mb-6">Modern Dawn of Diplomacy</h4>
                  <p className="text-gray-400 leading-relaxed mb-6 text-lg font-light">
                    Today, that ancient spirit of exchange has formalized into a dynamic alliance. Driven by shared values of democratic resilience and technological ambition, the establishment of the Embassy marks a new epoch. From pioneering agricultural joint ventures to intelligence sharing for maritime security, the modern narrative of Somaliland and Israel is being written as an artistic blend of heritage and cutting-edge statecraft.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
      
      <Footer />

      {/* --- SCROLL TO TOP PROGRESS RING --- */}
      <div 
        id="progress-container" 
        className={`fixed bottom-8 right-8 w-14 h-14 rounded-full z-50 transition-opacity duration-300 shadow-2xl ${showProgress ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        style={{ background: getGradient() }}
      >
        <button onClick={scrollToTop} aria-label="Back to top" className="absolute inset-1 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-900 transition outline-none">
          <i className="fa-solid fa-arrow-up"></i>
        </button>
      </div>
    </>
  );
}