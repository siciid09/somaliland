export default function Footer() {
  return (
    <>
      <footer className="bg-gov-charcoal text-white pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
          <div className="bg-[#0a0a0a] border border-gray-800 p-8 rounded-lg mb-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
            <div className="md:w-1/2 border-l-4 border-gov-green pl-6">
              <h3 className="text-2xl font-serif text-white mb-2">Our Mission Goal</h3>
              <p className="text-gray-400 italic font-light">"It is our goal to further Somaliland - Israel relations for the benefit of the citizens of our great nations."</p>
            </div>
            <div className="md:w-1/2 w-full">
              <h4 className="font-bold uppercase tracking-widest text-xs mb-3 text-white">Never miss an update.</h4>
              <p className="text-sm text-gray-500 mb-4">Subscribe to receive regular updates and our monthly diplomatic newsletter.</p>
              <div className="flex w-full">
                <input type="email" placeholder="Enter your email address" className="bg-gov-black border border-gray-700 text-white px-4 py-3 w-full rounded-l-sm focus:outline-none focus:border-gov-green transition text-sm" />
                <button className="bg-gov-green hover:bg-green-700 text-white px-6 font-bold uppercase tracking-wider text-xs rounded-r-sm transition">Subscribe</button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <img src="https://upload.wikimedia.org/wikipedia/commons/4/4d/Flag_of_Somaliland.svg" alt="Flag" className="h-6 w-10 rounded-sm" />
                <h4 className="font-serif text-xl font-bold">Embassy Chancery</h4>
              </div>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">Official administrative headquarters executing the foreign policy and consular directives of the state.</p>
              <div className="space-y-3 text-sm text-gray-300">
                <p className="flex items-start"><i className="fa-solid fa-building-flag w-6 mt-1 text-gov-green"></i> <span>123 Diplomatic Row,<br />Tel Aviv, Israel 61000</span></p>
                <p className="flex items-center hover:text-white transition cursor-pointer"><i className="fa-solid fa-envelope w-6 text-white"></i> info@somalilandisrael.com</p>
                <p className="flex items-center"><i className="fa-solid fa-phone w-6 text-gov-red"></i> +972 3 XXX XXXX</p>
              </div>
              
              <div className="mt-8">
                <h5 className="font-bold uppercase tracking-widest text-xs mb-4 text-gray-500">Follow Us On</h5>
                <div className="flex space-x-4">
                  <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gov-green transition"><i className="fa-brands fa-twitter"></i></a>
                  <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-white hover:text-black transition"><i className="fa-brands fa-linkedin-in"></i></a>
                  <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gov-red transition"><i className="fa-brands fa-youtube"></i></a>
                </div>
              </div>
            </div>

            <div>
              <h5 className="font-bold uppercase tracking-widest text-sm mb-6 text-gray-200 border-b border-gray-800 pb-3">Consular Affairs & Enquiries</h5>
              <ul className="space-y-4 text-sm text-gray-400 mb-6">
                <li><a href="#" className="hover:text-white hover:pl-2 transition-all block">Electronic Travel Authorization</a></li>
                <li><a href="#" className="hover:text-white hover:pl-2 transition-all block">Passport Issuance & Renewal</a></li>
                <li><a href="#" className="hover:text-white hover:pl-2 transition-all block">Document Legalization</a></li>
                <li><a href="#" className="hover:text-white hover:pl-2 transition-all block">Citizen Repatriation Services</a></li>
                <li><a href="#" className="hover:text-white hover:pl-2 transition-all block">Schedule an Audience</a></li>
                <li><a href="mailto:immigration@somalilandisrael.com" className="hover:text-white transition-all block text-gov-green font-semibold mt-4">immigration@somalilandisrael.com</a></li>
                <li><i className="fa-solid fa-phone text-xs mr-2"></i> +972 3 XXX 1234 ext 223</li>
              </ul>
              
              <div className="bg-[#111] border border-gray-800 p-4 rounded text-xs text-gray-500 leading-relaxed mb-4 mt-6">
                <p className="mb-2">We wish to notify our esteemed clients that all our consular staff are busy in the morning hours serving clients at the counters. We are therefore unable to answer your telephone calls.</p>
                <p>The best and quickest way to reach us is via email or check our website under consular services.</p>
              </div>
              <div className="border-l-2 border-gov-red pl-3 text-xs text-red-400 italic">
                Threatening, abusive or violent behaviour either face to face, over the phone or in correspondence will not be tolerated.
              </div>
            </div>

            <div>
              <h5 className="font-bold uppercase tracking-widest text-sm mb-6 text-gray-200 border-b border-gray-800 pb-3">State Ministries</h5>
              <ul className="space-y-4 text-sm text-gray-400 mb-8">
                <li><a href="#" className="hover:text-white hover:pl-2 transition-all block">Ministry of Foreign Affairs</a></li>
                <li><a href="#" className="hover:text-white hover:pl-2 transition-all block">Ministry of Interior</a></li>
                <li><a href="#" className="hover:text-white hover:pl-2 transition-all block">Ministry of Commerce & Trade</a></li>
                <li><a href="#" className="hover:text-white hover:pl-2 transition-all block">Ministry of Information</a></li>
                <li><a href="#" className="hover:text-white hover:pl-2 transition-all block">The Attorney General's Office</a></li>
              </ul>

              <h5 className="font-bold uppercase tracking-widest text-sm mb-6 text-gray-200 border-b border-gray-800 pb-3 mt-8">Quick Links</h5>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white hover:pl-2 transition-all block">News & Events</a></li>
                <li><a href="#" className="hover:text-white hover:pl-2 transition-all block">About Somaliland</a></li>
                <li><a href="#" className="hover:text-white hover:pl-2 transition-all block">FAQ</a></li>
                <li><a href="#" className="hover:text-white hover:pl-2 transition-all block">Staff Login</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold uppercase tracking-widest text-sm mb-6 text-gray-200 border-b border-gray-800 pb-3">Operational Hours</h5>
              
              <div className="mb-6">
                <p className="text-white font-bold text-sm mb-2"><i className="fa-solid fa-id-card text-gov-green mr-2"></i> Passport & ID</p>
                <p className="text-sm text-gray-400 flex justify-between"><span>Monday - Friday</span> <span>09:30 - 12:30</span></p>
                <p className="text-xs text-gov-red mt-1 font-semibold italic">(Appointment Only)</p>
              </div>

              <div className="mb-6">
                <p className="text-white font-bold text-sm mb-2"><i className="fa-solid fa-building-flag text-white mr-2"></i> Chancery Hours</p>
                <p className="text-sm text-gray-400 flex justify-between mb-1"><span>Mon - Thu</span> <span>0800 - 1500 hrs</span></p>
                <p className="text-sm text-gray-400 flex justify-between mb-1"><span>Friday</span> <span className="text-gov-red font-bold">State Holiday</span></p>
                <p className="text-sm text-gray-400 flex justify-between"><span>Sat - Sun</span> <span>0900 - 1300 hrs</span></p>
              </div>

              <div>
                <p className="text-white font-bold text-sm mb-2"><i className="fa-solid fa-phone text-gray-400 mr-2"></i> Consular Calling Hours</p>
                <p className="text-sm text-gray-400 flex justify-between"><span>Monday - Friday</span> <span>14:30 - 16:00</span></p>
              </div>
            </div>

          </div>
        </div>
      </footer>

      <footer className="bg-[#020202] text-gray-600 py-6 border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; 2026 Embassy of the Republic of Somaliland to the State of Israel. somalilandisrael.com</p>
          <div className="flex flex-wrap justify-center space-x-4 md:space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-300 transition">Security & Protocol</a>
            <a href="#" className="hover:text-gray-300 transition">Privacy Protocol</a>
            <a href="#" className="hover:text-gray-300 transition">Terms of Jurisdiction</a>
            <a href="#" className="hover:text-gray-300 transition">Terms & Conditions</a>
            <a href="#" className="hover:text-gray-300 transition">GDPR Policy</a>
            <a href="#" className="hover:text-gray-300 transition">Cookies Policy</a>
            <a href="#" className="hover:text-gray-300 transition">Give Feedback</a>
          </div>
        </div>
      </footer>
    </>
  );
}