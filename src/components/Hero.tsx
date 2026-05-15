import { motion } from 'motion/react';
import { ArrowRight, AirVent, Shield, Zap, Droplet } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-brand-primary">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/engineering-hero/1920/1080?grayscale"
          alt="Engineering background"
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-primary via-brand-primary/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/20 text-brand-accent mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse"></span>
              <span className="text-xs font-semibold uppercase tracking-wider">Engineering Excellence</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-medium text-white leading-[1.1] mb-6">
              Precision Engineering for <span className="text-brand-accent italic">Modern Living.</span>
            </h1>
            <p className="text-lg text-gray-400 mb-8 max-w-lg leading-relaxed">
              Arccubed Concept delivers world-class engineering solutions in HVAC, electrical systems, and security. We build infrastructure that lasts and comfort that defines homes.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="bg-brand-accent text-white px-8 py-4 rounded-full font-medium hover:bg-brand-accent/90 transition-all flex items-center gap-2 group"
              >
                View Our Work
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
              </a>
              <a
                href="#shop"
                className="bg-white/10 text-white border border-white/20 px-8 py-4 rounded-full font-medium hover:bg-white/20 transition-all"
              >
                Browse AC Shop
              </a>
            </div>

            <div className="mt-12 flex items-center gap-8 border-t border-white/10 pt-8">
              {[
                { label: 'Completed Projects', value: '500+' },
                { label: 'Years Experience', value: '15+' },
                { label: 'Happy Clients', value: '2k+' },
              ].map((stat, idx) => (
                <div key={idx}>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Featured Cards */}
          <div className="hidden lg:grid grid-cols-2 gap-4">
            <FeatureCard
              icon={AirVent}
              title="HVAC"
              delay={0.2}
              color="blue"
              desc="Advanced climate control systems for any scale."
            />
            <FeatureCard
              icon={Shield}
              title="Security"
              delay={0.3}
              color="orange"
              desc="State-of-the-art alarm and surveillance."
            />
            <FeatureCard
              icon={Zap}
              title="Electrical"
              delay={0.4}
              color="yellow"
              desc="Safe and efficient power distribution."
            />
            <FeatureCard
              icon={Droplet}
              title="Plumbing"
              delay={0.5}
              color="cyan"
              desc="Modern sanitary engineering solutions."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon: Icon, title, desc, delay, color }: any) {
  const colors: any = {
    blue: 'text-blue-400 bg-blue-400/10',
    orange: 'text-brand-orange bg-brand-orange/10',
    yellow: 'text-yellow-400 bg-yellow-400/10',
    cyan: 'text-cyan-400 bg-cyan-400/10',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-brand-accent/50 transition-colors cursor-default"
    >
      <div className={`p-3 rounded-lg w-fit ${colors[color]} mb-4`}>
        <Icon size={24} />
      </div>
      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      <p className="text-sm text-gray-400 leading-snug">{desc}</p>
    </motion.div>
  );
}
