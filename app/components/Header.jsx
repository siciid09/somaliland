'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-[100] flex flex-col shadow-2xl">
      <div className="bg-gov-gray text-gray-300 text-center py-1.5 text-[10px] font-bold tracking-widest uppercase border-b border-gray-800 flex justify-center items-center">
        <i className="fa-solid fa-building-flag mr-2 text-gov-green"></i> Official Web Portal of the Diplomatic Mission of the Republic of Somaliland
      </div>

      <nav className="w-full bg-gov-black/95 backdrop-blur-md border-b border-gray-800 transition-all relative z-50">
        <div className="tricolor-divider">
          <div className="c-green"></div><div className="c-white"></div><div className="c-red"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            <Link href="/" className="flex items-center space-x-4">
              <img src="https://upload.wikimedia.org/wikipedia/commons/4/4d/Flag_of_Somaliland.svg" alt="Somaliland" className="h-8 w-12 shadow-sm rounded-sm" />
              <div className="h-8 w-px bg-gray-700"></div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-xl tracking-wide uppercase text-white">Embassy of Somaliland</span>
                <span className="text-[10px] text-gray-400 tracking-widest uppercase">To the State of Israel</span>
              </div>
            </Link>

            <div className="hidden md:flex items-center space-x-6">
              <Link href="/design" className="text-gray-300 hover:text-white text-sm font-semibold tracking-wide transition">Design Strategy</Link>
              <Link href="/seo" className="text-gray-300 hover:text-white text-sm font-semibold tracking-wide transition">SEO Metrics</Link>
              
              {/* Tight Hover Dropdown 1 */}
              <div className="relative group py-8">
                <button className="text-gray-300 group-hover:text-white text-sm font-semibold tracking-wide transition flex items-center">
                  Consular Directives <i className="fa-solid fa-chevron-down ml-2 text-[10px] group-hover:rotate-180 transition-transform"></i>
                </button>
                <div className="absolute top-[80px] -left-4 w-56 bg-gov-charcoal border border-gray-800 rounded-lg shadow-2xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <a href="#" className="block px-4 py-3 text-sm text-gray-300 hover:bg-gray-800 hover:text-white border-l-2 border-transparent hover:border-gov-green transition">Electronic Travel Auth (ETA)</a>
                  <a href="#" className="block px-4 py-3 text-sm text-gray-300 hover:bg-gray-800 hover:text-white border-l-2 border-transparent hover:border-gov-green transition">Passport Issuance</a>
                  <a href="#" className="block px-4 py-3 text-sm text-gray-300 hover:bg-gray-800 hover:text-white border-l-2 border-transparent hover:border-gov-green transition">Document Legalization</a>
                </div>
              </div>

              {/* Tight Hover Dropdown 2 */}
              <div className="relative group py-8">
                <button className="text-gray-300 group-hover:text-white text-sm font-semibold tracking-wide transition flex items-center">
                  Bilateral Accords <i className="fa-solid fa-chevron-down ml-2 text-[10px] group-hover:rotate-180 transition-transform"></i>
                </button>
                <div className="absolute top-[80px] left-1/2 -translate-x-1/2 w-[500px] bg-gov-charcoal border border-gray-800 rounded-lg shadow-2xl p-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 flex gap-6">
                  <div className="w-1/2 border-r border-gray-700 pr-6">
                    <h4 className="font-serif text-white mb-4 border-b border-gray-700 pb-2">Economic Policy</h4>
                    <a href="#" className="block py-2 text-sm text-gray-400 hover:text-gov-green transition">Trade & Investment Protocols</a>
                    <a href="#" className="block py-2 text-sm text-gray-400 hover:text-gov-green transition">The BETA Plan 2026</a>
                  </div>
                  <div className="w-1/2">
                    <h4 className="font-serif text-white mb-4 border-b border-gray-700 pb-2">Cultural Exchange</h4>
                    <a href="#" className="block py-2 text-sm text-gray-400 hover:text-white transition">Educational Visas</a>
                    <a href="#" className="block py-2 text-sm text-gray-400 hover:text-white transition">Tourism & Heritage</a>
                  </div>
                </div>
              </div>
            </div>

            <button className="hidden md:flex bg-gov-red text-white px-6 py-2.5 rounded-sm text-sm font-bold uppercase tracking-wider hover:bg-red-800 transition shadow-lg border border-red-900 items-center">
              <i className="fa-solid fa-shield-halved mr-2"></i> Citizen Portal
            </button>

            <button onClick={() => setIsMenuOpen(true)} className="md:hidden text-gray-300 hover:text-white focus:outline-none">
              <i className="fa-solid fa-bars text-2xl"></i>
            </button>
          </div>
        </div>
      </nav>

      {/* Modern Blurred Backdrop Overlay for Mobile */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 transition-opacity md:hidden"
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}

      {/* Mobile Sidebar */}
      <div className={`fixed top-0 right-0 h-full w-72 bg-gov-charcoal border-l border-gray-800 z-50 transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} pt-6 px-6 pb-6 overflow-y-auto shadow-2xl`}>
        <div className="flex justify-between items-center mb-8 border-b border-gray-800 pb-4">
          <span className="text-white font-serif text-lg">Menu</span>
          <button onClick={() => setIsMenuOpen(false)} className="text-gray-400 hover:text-white focus:outline-none">
            <i className="fa-solid fa-xmark text-2xl"></i>
          </button>
        </div>

        <Link href="/design" onClick={() => setIsMenuOpen(false)} className="block py-3 text-gray-300 hover:text-white text-sm font-semibold tracking-wide border-b border-gray-800">Design Strategy</Link>
        <Link href="/seo" onClick={() => setIsMenuOpen(false)} className="block py-3 text-gray-300 hover:text-white text-sm font-semibold tracking-wide border-b border-gray-800">SEO Metrics</Link>
        
        <div className="py-3 border-b border-gray-800 mt-4">
          <span className="block text-gray-500 text-xs font-bold uppercase tracking-widest mb-2">Consular Directives</span>
          <a href="#" className="block py-2 pl-4 text-sm text-gray-300 hover:text-gov-green">Electronic Travel Auth</a>
          <a href="#" className="block py-2 pl-4 text-sm text-gray-300 hover:text-gov-green">Passport Issuance</a>
          <a href="#" className="block py-2 pl-4 text-sm text-gray-300 hover:text-gov-green">Document Legalization</a>
        </div>

        <button className="w-full bg-gov-red text-white px-4 py-3 mt-8 rounded-sm text-sm font-bold uppercase tracking-wider hover:bg-red-800 transition flex items-center justify-center">
          <i className="fa-solid fa-shield-halved mr-2"></i> Citizen Portal
        </button>
      </div>
    </header>
  );
}