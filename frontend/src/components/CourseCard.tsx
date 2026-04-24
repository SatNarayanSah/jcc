import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface CourseCardProps {
  title: string;
  description: string;
  duration: string;
  href: string;
  icon?: React.ReactNode;
}

export default function CourseCard({ title, description, duration, href, icon }: CourseCardProps) {
  return (
    <div className="card group hover:-translate-y-2 transition-all duration-300">
      <div className="w-16 h-16 bg-background rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
        {icon}
      </div>
      <h3 className="text-2xl font-bold mb-3 text-primary">{title}</h3>
      <p className="text-muted text-sm mb-4 line-clamp-3">
        {description}
      </p>
      <div className="flex items-center gap-2 text-secondary font-bold text-sm mb-6">
        <span>Duration:</span>
        <span>{duration}</span>
      </div>
      <Link 
        href={href} 
        className="inline-flex items-center gap-2 text-primary font-bold hover:text-secondary transition-colors"
      >
        Learn More <ArrowRight size={18} />
      </Link>
    </div>
  );
}
