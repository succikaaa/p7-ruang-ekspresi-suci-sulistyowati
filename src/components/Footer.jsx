import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'
import logoWhite from '../assets/images/logo-white.png'

function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Info */}
          <div className="md:col-span-1">
            <div className="mb-4">
              <img 
                src={logoWhite} 
                alt="Ruang Ekspresi Logo" 
                className="h-16 w-auto"
              />
            </div>
            <p className="text-blue-200 text-sm leading-relaxed">
              Wadah kreatif bagi kompetitif untuk mahasiswa yang ingin berkembang melalui kolaborasi dan pembelajaran
            </p>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <FaMapMarkerAlt className="text-blue-300" />
                <span>Jl. Ringroad Selatan, Tamanan, Yogyakarta</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaPhone className="text-blue-300" />
                <span>+62 274 55555</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaEnvelope className="text-blue-300" />
                <span>info@ruangekspresi.uad.ac.id</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-blue-200">
              <li><a href="#" className="hover:text-white transition">Home</a></li>
              <li><a href="#" className="hover:text-white transition">About</a></li>
              <li><a href="#" className="hover:text-white transition">Program</a></li>
              <li><a href="#" className="hover:text-white transition">Project</a></li>
              <li><a href="#" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-bold text-lg mb-4">Programs</h3>
            <ul className="space-y-2 text-sm text-blue-200">
              <li><a href="#" className="hover:text-white transition">Career Talks</a></li>
              <li><a href="#" className="hover:text-white transition">Live Classes</a></li>
              <li><a href="#" className="hover:text-white transition">Project Work</a></li>
              <li><a href="#" className="hover:text-white transition">Mentoring</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-bold text-lg mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-blue-800 rounded-lg flex items-center justify-center hover:bg-blue-700 transition">
                <span>FB</span>
              </a>
              <a href="#" className="w-10 h-10 bg-blue-800 rounded-lg flex items-center justify-center hover:bg-blue-700 transition">
                <span>IG</span>
              </a>
              <a href="#" className="w-10 h-10 bg-blue-800 rounded-lg flex items-center justify-center hover:bg-blue-700 transition">
                <span>TW</span>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-blue-800 mt-8 pt-6 text-center text-sm text-blue-200">
          <p>© 2025 Ruang Ekspresi | All Rights Reserved</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer