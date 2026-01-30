import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { NeonButton } from "@/components/ui/neon-button";
import { Link } from "wouter";

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen pt-24 pb-20 container mx-auto px-4">
      {/* Cinematic Intro */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl font-display font-bold text-white mb-6 uppercase tracking-wider">
            {t('about.title')}
          </h1>
          <div className="h-1 w-20 bg-primary mb-8" />
          
          <p className="text-xl text-gray-300 leading-relaxed font-light mb-8">
            {t('about.desc1')}
          </p>

          <div className="glass-panel p-8 rounded-xl border-l-4 border-l-primary relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <img src="/icons/quote.svg" className="w-16 h-16" alt="" />
            </div>
            <h3 className="text-2xl font-display text-white mb-2">{t('about.vision')}</h3>
            <p className="text-primary italic text-lg">"{t('about.visionDesc')}"</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Decorative Elements */}
          <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary opacity-20 blur-xl rounded-full" />
          
          <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            {/* Abstract Tech/Studio Image */}
            <img 
              src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80" 
              alt="Futuristic Studio Setup" 
              className="w-full h-auto"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-black/80 p-6 backdrop-blur-sm">
              <h4 className="text-white font-display text-xl">ZIAD MOHAMED</h4>
              <p className="text-primary text-sm tracking-widest uppercase">Lead Architect & Founder</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Stats / Tech Stack */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24"
      >
        {[
          { label: "Games Released", value: "3+" },
          { label: "Global Players", value: "10K+" },
          { label: "Awards Won", value: "05" },
          { label: "Lines of Code", value: "∞" }
        ].map((stat, i) => (
          <div key={i} className="text-center p-6 glass-panel rounded-xl hover:bg-white/5 transition-colors">
            <div className="text-4xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-br from-primary to-purple-500 mb-2">
              {stat.value}
            </div>
            <div className="text-sm text-muted-foreground uppercase tracking-widest">
              {stat.label}
            </div>
          </div>
        ))}
      </motion.div>

      {/* CTA */}
      <div className="text-center">
        <h2 className="text-3xl text-white font-display mb-8">Ready to enter the simulation?</h2>
        <Link href="/contact">
          <NeonButton glowColor="purple" size="lg" className="px-12">
            Contact Us
          </NeonButton>
        </Link>
      </div>
    </div>
  );
}
