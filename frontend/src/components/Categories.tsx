import { motion } from 'framer-motion';
import { Monitor, Cpu, TrendingUp, Atom, Music, Layout, Palette, Heart } from 'lucide-react';
import Link from 'next/link';

export default function Categories() {
  const categories = [
    { name: "IT & Software", icon: <Monitor size={32} /> },
    { name: "Digital Program", icon: <Cpu size={32} /> },
    { name: "Finance Marketing", icon: <TrendingUp size={32} /> },
    { name: "Modern Physics", icon: <Atom size={32} /> },
    { name: "Music Production", icon: <Music size={32} /> },
    { name: "Website Design", icon: <Layout size={32} /> },
    { name: "UI/UX Design", icon: <Palette size={32} /> },
    { name: "Health & Fitness", icon: <Heart size={32} /> },
  ];

  return (
    <section className="py-32 bg-white">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl">
            <h4 className="text-secondary font-bold uppercase tracking-[0.3em] text-sm mb-6 flex items-center gap-3">
              <span className="w-10 h-[2px] bg-secondary"></span>
              Start Learning
            </h4>
            <h2 className="text-4xl md:text-5xl font-black text-primary uppercase tracking-tighter">
              Explore Top <span className="text-secondary">Categories</span>
            </h2>
          </div>
          <Link href="#" className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-secondary transition-all">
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
              className="bg-background rounded-2xl p-8 text-center flex flex-col items-center group hover:bg-primary transition-all duration-500 cursor-pointer"
            >
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all shadow-sm group-hover:rotate-[360deg] duration-700">
                {cat.icon}
              </div>
              <h3 className="mt-6 text-lg font-bold text-primary group-hover:text-white transition-colors">{cat.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
