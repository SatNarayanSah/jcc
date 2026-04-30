'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function ContactPage() {
  const contactInfo = [
    {
      title: "Our Location",
      details: "Ramanand Chowk, Janakpurdham, Nepal",
      icon: <MapPin className="text-secondary" size={20} />
    },
    {
      title: "Phone Number",
      details: "+977 1234567890",
      icon: <Phone className="text-secondary" size={20} />
    },
    {
      title: "Email Address",
      details: "info@jcc.edu.np",
      icon: <Mail className="text-secondary" size={20} />
    },
    {
      title: "Working Hours",
      details: "Sun - Fri: 10:00 AM - 5:00 PM",
      icon: <Clock className="text-secondary" size={20} />
    }
  ];

  return (
    <div className="pt-12 pb-16">
      {/* Header */}
      <section className="bg-primary text-white py-12 mb-12">
        <div className="container-custom text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Contact Us
          </motion.h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Have questions? We&apos;re here to help. Reach out to us through any of the channels below.
          </p>
        </div>
      </section>

      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Left: Contact Info */}
          <div>
            <h2 className="text-2xl font-bold text-primary mb-4">Get In Touch</h2>
            <p className="text-muted text-base mb-8">
              Whether you&apos;re a prospective student, a parent, or a community member, we value your interest and are ready to provide the information you need.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 bg-background rounded-xl"
                >
                  <div className="w-10 h-10 bg-white rounded-lg shadow-sm flex items-center justify-center mb-3">
                    {info.icon}
                  </div>
                  <h4 className="font-bold text-primary mb-1 text-sm">{info.title}</h4>
                  <p className="text-muted text-xs">{info.details}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="card shadow-xl p-6 lg:p-8">
            <h3 className="text-xl font-bold text-primary mb-6">Send Us a Message</h3>
            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-primary mb-1">Your Name</label>
                  <input type="text" className="w-full bg-background border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:border-secondary transition-colors" placeholder="Full Name" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-primary mb-1">Email Address</label>
                  <input type="email" className="w-full bg-background border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:border-secondary transition-colors" placeholder="Email Address" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-primary mb-1">Subject</label>
                <input type="text" className="w-full bg-background border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:border-secondary transition-colors" placeholder="How can we help?" />
              </div>
              <div>
                <label className="block text-xs font-bold text-primary mb-1">Message</label>
                <textarea rows={4} className="w-full bg-background border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:border-secondary transition-colors" placeholder="Your message here..."></textarea>
              </div>
              <button type="submit" className="w-full btn-primary py-3 flex items-center justify-center gap-2 text-base">
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>

        {/* Map Placeholder */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-background rounded-[2rem] overflow-hidden h-[400px] relative flex items-center justify-center border-4 border-white shadow-lg"
        >
          <div className="text-center z-10 px-6">
            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-secondary">
               <MapPin size={32} />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-2">Visit Our Campus</h3>
            <p className="text-muted text-base mb-6">Ramanand Chowk, Janakpurdham, Nepal</p>
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Get Directions
            </a>
          </div>
          {/* Placeholder background representing a map */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#0F3A44_1px,transparent_1px)] [background-size:20px_20px]"></div>
        </motion.div>
      </div>
    </div>
  );
}
