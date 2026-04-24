import Link from 'next/link';
import { Share2, Send, Camera, Users, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-3xl font-bold tracking-tighter">JCC</span>
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed">
              Janakpur Community College is dedicated to providing affordable, quality, and career-oriented education with practical and technical learning approaches.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-secondary transition-colors"><Share2 size={20} /></a>
              <a href="#" className="hover:text-secondary transition-colors"><Send size={20} /></a>
              <a href="#" className="hover:text-secondary transition-colors"><Camera size={20} /></a>
              <a href="#" className="hover:text-secondary transition-colors"><Users size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 border-b-2 border-secondary pb-2 inline-block">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/courses" className="text-gray-300 hover:text-white transition-colors">Our Programs</Link></li>
              <li><Link href="/admissions" className="text-gray-300 hover:text-white transition-colors">Admissions</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-xl font-bold mb-6 border-b-2 border-secondary pb-2 inline-block">Our Programs</h3>
            <ul className="space-y-4">
              <li><Link href="/courses#bit" className="text-gray-300 hover:text-white transition-colors">BIT</Link></li>
              <li><Link href="/courses#ag" className="text-gray-300 hover:text-white transition-colors">B.Sc. Agriculture</Link></li>
              <li><Link href="/courses#bsw" className="text-gray-300 hover:text-white transition-colors">BSW</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6 border-b-2 border-secondary pb-2 inline-block">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-secondary shrink-0" size={20} />
                <span className="text-gray-300 text-sm">Ramanand Chowk, Janakpurdham, Nepal</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-secondary shrink-0" size={20} />
                <span className="text-gray-300 text-sm">+977 1234567890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-secondary shrink-0" size={20} />
                <span className="text-gray-300 text-sm">info@jcc.edu.np</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-700 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Janakpur Community College. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
