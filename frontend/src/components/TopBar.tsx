import { Phone, Mail, Clock } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="bg-primary text-white py-2 hidden lg:block border-b border-white/10">
      <div className="container-custom flex justify-between items-center text-xs font-medium tracking-wider uppercase">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Phone size={14} className="text-secondary" />
            <span>+977 1234567890</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail size={14} className="text-secondary" />
            <span>info@jcc.edu.np</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Clock size={14} className="text-secondary" />
          <span>Mon - Sat: 9am - 6pm</span>
        </div>
      </div>
    </div>
  );
}
