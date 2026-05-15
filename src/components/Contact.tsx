import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, MessageSquare, CheckCircle2 } from 'lucide-react';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import React, { useState } from 'react';

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const service = formData.get('service');
    const message = formData.get('message');

    const recipient = 'toyosiodewenwa@gmail.com';
    const mailtoBody = `Contact Request Details:\n------------------\nName: ${name}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}\n\n-- Sent via Arccubed Concept Contact Page`;
    
    const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(`Arccubed Consultation: ${service}`)}&body=${encodeURIComponent(mailtoBody)}`;

    setTimeout(() => {
      window.location.href = mailtoLink;
      setIsLoading(false);
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 8000);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-brand-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-sm font-semibold tracking-[.25em] text-brand-accent uppercase mb-4">Get in Touch</h2>
            <h3 className="text-4xl md:text-5xl font-display font-medium text-brand-primary dark:text-white leading-tight mb-8">
              Let's build something <span className="italic text-brand-accent">Stronger together.</span>
            </h3>

            <div className="space-y-8 mb-12">
              {[
                { icon: Phone, label: 'Call Us Anytime', value: '+234 800-ARCCUBED', color: 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' },
                { icon: Mail, label: 'Email Support', value: 'hello@arccubed.com', color: 'bg-brand-orange/10 text-brand-orange dark:bg-brand-orange/20' },
                { icon: MapPin, label: 'Our Headquarters', value: '12 Engineering Ave, Victoria Island, Lagos', color: 'bg-brand-primary text-white dark:bg-brand-accent' },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6 items-start group">
                  <div className={`p-4 rounded-2xl ${item.color} transition-transform group-hover:scale-110 shadow-sm whitespace-nowrap`}>
                    <item.icon size={24} />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">{item.label}</div>
                    <div className="text-lg font-medium text-brand-primary dark:text-white">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-3xl overflow-hidden border border-gray-100 dark:border-white/10 shadow-2xl h-[300px]">
              {hasValidKey ? (
                <APIProvider apiKey={API_KEY} version="weekly">
                  <Map
                    defaultCenter={{ lat: 6.4281, lng: 3.4219 }} // Lagos VI area
                    defaultZoom={14}
                    mapId="DEMO_MAP_ID"
                    style={{ width: '100%', height: '100%' }}
                  >
                    <AdvancedMarker position={{ lat: 6.4281, lng: 3.4219 }}>
                      <Pin background="#0a0a0a" glyphColor="#fff" />
                    </AdvancedMarker>
                  </Map>
                </APIProvider>
              ) : (
                <div className="w-full h-full bg-gray-100 dark:bg-white/5 flex items-center justify-center text-center p-8">
                  <div className="max-w-xs">
                    <MapPin className="mx-auto mb-4 text-gray-300 dark:text-gray-600" size={48} />
                    <p className="text-sm text-gray-500 dark:text-gray-400 italic">Google Maps integration ready. Please configure API Key in Secrets.</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-gray-50 dark:bg-white/[0.02] p-8 md:p-12 rounded-[2rem] border border-gray-200 dark:border-white/10 min-h-[500px] flex flex-col justify-center"
          >
            {isSubmitted ? (
              <div className="text-center space-y-6">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full mb-4">
                  <CheckCircle2 size={48} />
                </div>
                <h4 className="text-3xl font-display font-medium text-brand-primary dark:text-white">Message Received!</h4>
                <p className="text-gray-500 dark:text-gray-400">Thank you for reaching out. Our engineering team will review your request and get back to you shortly.</p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="px-8 py-3 bg-brand-primary dark:bg-brand-accent text-white rounded-xl font-bold hover:bg-brand-accent transition-all"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2 bg-brand-accent rounded-lg text-white">
                    <MessageSquare size={20} />
                  </div>
                  <h4 className="text-xl font-bold text-brand-primary dark:text-white">Request a Consultation</h4>
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Full Name</label>
                      <input
                        required
                        name="name"
                        type="text"
                        placeholder="John Doe"
                        className="w-full px-5 py-4 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent text-brand-primary dark:text-white outline-none transition-all placeholder:text-gray-400"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Service Needed</label>
                      <select name="service" className="w-full px-5 py-4 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent text-brand-primary dark:text-white outline-none transition-all">
                        <option className="dark:bg-brand-primary">HVAC Installation</option>
                        <option className="dark:bg-brand-primary">Electrical Works</option>
                        <option className="dark:bg-brand-primary">Secruity Systems</option>
                        <option className="dark:bg-brand-primary">Plumbing</option>
                        <option className="dark:bg-brand-primary">AC Purchase</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Email Address</label>
                    <input
                      required
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      className="w-full px-5 py-4 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent text-brand-primary dark:text-white outline-none transition-all placeholder:text-gray-400"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Message Details</label>
                    <textarea
                      required
                      name="message"
                      rows={4}
                      placeholder="Tell us about your project requirements..."
                      className="w-full px-5 py-4 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent text-brand-primary dark:text-white outline-none transition-all resize-none placeholder:text-gray-400"
                    ></textarea>
                  </div>

                  <button 
                    disabled={isLoading}
                    className="w-full py-5 bg-brand-primary dark:bg-brand-accent text-white rounded-xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-brand-accent transition-all shadow-xl shadow-brand-primary/10 group disabled:opacity-50"
                  >
                    {isLoading ? (
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        Send Inquiry
                        <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
