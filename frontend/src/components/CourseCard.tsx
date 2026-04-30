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
      <div className="aspect-[16/9] bg-background relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-primary/10 group-hover:scale-110 transition-transform duration-700">
          {icon || <GraduationCap size={48} />}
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

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-black text-primary mb-3 leading-tight group-hover:text-secondary transition-colors line-clamp-2 uppercase tracking-tighter">
          {title}
        </h3>
        
        <p className="text-muted-foreground text-xs mb-6 line-clamp-2 leading-relaxed">
          {description}
        </p>

        <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-50">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-primary/5 flex items-center justify-center text-primary">
              <User size={12} />
            </div>
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{instructor || 'Theme Ocean'}</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Clock size={12} />
            <span className="text-[10px] font-bold">{duration}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <span className="text-xl font-black text-primary">{price || '$49.00'}</span>
          <Link 
            href={href} 
            className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-secondary hover:text-primary transition-all group/link"
          >
            Enroll Now
            <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}

import { GraduationCap } from 'lucide-react';
