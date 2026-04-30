import { motion } from 'framer-motion';
import { Monitor, Cpu, TrendingUp, Atom, Music, Layout, Palette, Heart } from 'lucide-react';
import Link from 'next/link';

export default function Categories() {
  const categories = [
    { name: "IT & Software", icon: <Monitor size={24} /> },
    { name: "Digital Program", icon: <Cpu size={24} /> },
    { name: "Finance Marketing", icon: <TrendingUp size={24} /> },
    { name: "Modern Physics", icon: <Atom size={24} /> },
    { name: "Music Production", icon: <Music size={24} /> },
    { name: "Website Design", icon: <Layout size={24} /> },
    { name: "UI/UX Design", icon: <Palette size={24} /> },
    { name: "Health & Fitness", icon: <Heart size={24} /> },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
          <div className="max-w-xl">
            <h4 className="text-secondary font-bold uppercase tracking-[0.3em] text-xs mb-4 flex items-center gap-3">
              <span className="w-8 h-[2px] bg-secondary"></span>
              Start Learning
            </h4>
            <h2 className="text-3xl md:text-4xl font-black text-primary uppercase tracking-tighter">
              Explore Top <span className="text-secondary">Categories</span>
            </h2>
          </div>
          <Link href="#" className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-secondary transition-all">
            View All Categories
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-background rounded-2xl p-6 text-center flex flex-col items-center group hover:bg-primary transition-all duration-500 cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all shadow-sm group-hover:rotate-[360deg] duration-700">
                {cat.icon}
              </div>
              <h3 className="mt-4 text-base font-bold text-primary group-hover:text-white transition-colors">{cat.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
