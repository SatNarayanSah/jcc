import Link from 'next/link';
import { ArrowRight, User, Star, Clock } from 'lucide-react';

interface CourseCardProps {
  title: string;
  description: string;
  duration: string;
  href: string;
  icon?: React.ReactNode;
  category?: string;
  instructor?: string;
  price?: string;
}

export default function CourseCard({ title, description, duration, href, icon, category, instructor, price }: CourseCardProps) {
  return (
    <div className="bg-white rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/5 border border-gray-50 group hover:-translate-y-3 transition-all duration-500 flex flex-col h-full">
      {/* Card Image Area */}
      <div className="aspect-[16/10] bg-background relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-primary/10 group-hover:scale-110 transition-transform duration-700">
          {icon || <GraduationCap size={64} />}
        </div>
        <div className="absolute top-4 left-4">
          <span className="bg-secondary text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
            {category || 'Development'}
          </span>
        </div>
        <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-lg flex items-center gap-1.5 shadow-sm">
           <Star size={12} className="text-yellow-500 fill-yellow-500" />
           <span className="text-[10px] font-bold text-primary">4.8 (1.2k)</span>
        </div>
      </div>

      <div className="p-8 flex flex-col flex-grow">
        <h3 className="text-2xl font-black text-primary mb-4 leading-tight group-hover:text-secondary transition-colors line-clamp-2 uppercase tracking-tighter">
          {title}
        </h3>
        
        <p className="text-muted-foreground text-sm mb-8 line-clamp-2 leading-relaxed">
          {description}
        </p>

        <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center text-primary">
              <User size={14} />
            </div>
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{instructor || 'Theme Ocean'}</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Clock size={14} />
            <span className="text-xs font-bold">{duration}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <span className="text-2xl font-black text-primary">{price || '$49.00'}</span>
          <Link 
            href={href} 
            className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-secondary hover:text-primary transition-all group/link"
          >
            Enroll Now
            <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}

import { GraduationCap } from 'lucide-react';
