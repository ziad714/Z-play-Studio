import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { NeonButton } from "@/components/ui/neon-button";
import { Link } from "wouter";
import { ArrowRight, Star, Gamepad } from "lucide-react";
import { useGames } from "@/hooks/use-games";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { t, isRTL } = useLanguage();
  const { data: games, isLoading } = useGames();

  const featuredGames = games?.filter(g => g.isFeatured) || [];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Cinematic Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background z-10" />
          {/* Cyberpunk City / Sci-fi Interior Image */}
          <img 
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1920&q=80" 
            alt="Futuristic Gaming Environment"
            className="w-full h-full object-cover opacity-60"
          />
        </div>

        <div className="container relative z-20 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <h2 className="text-xl md:text-2xl text-primary font-display tracking-[0.5em] mb-4 uppercase">
              {t('hero.founder')}
            </h2>
            <h1 className="text-5xl md:text-8xl font-black font-display text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-white mb-6 leading-tight drop-shadow-[0_0_30px_rgba(0,255,255,0.3)]">
              Z-PLAY <span className="text-primary">STUDIO</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-light tracking-wide max-w-2xl mx-auto mb-10">
              {t('hero.slogan')}
            </p>
            
            <div className="flex flex-col md:flex-row gap-6 justify-center">
              <Link href="/games">
                <NeonButton size="lg" className="h-14 px-8 text-lg w-auto">
                  {t('hero.cta')} <ArrowRight className={isRTL ? "mr-2 rotate-180" : "ml-2"} />
                </NeonButton>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Games Strip */}
      <section className="py-20 bg-black/50 relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        
        <div className="container px-4 mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-display uppercase tracking-widest text-white flex items-center gap-3">
              <Star className="text-primary fill-primary w-6 h-6" />
              {t('games.featured')}
            </h2>
            <Link href="/games" className="text-primary hover:text-white transition-colors uppercase tracking-widest text-sm">
              View All
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-[400px] w-full rounded-xl bg-muted/20" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredGames.length > 0 ? featuredGames.map((game, i) => (
                <motion.div
                  key={game.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative h-[450px] rounded-xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all duration-500"
                >
                  <img 
                    src={game.imageUrl} 
                    alt={game.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="mb-2 text-primary text-xs font-bold tracking-widest uppercase">
                      {game.genre}
                    </div>
                    <h3 className="text-2xl font-bold text-white font-display mb-2 group-hover:text-primary transition-colors">
                      {game.title}
                    </h3>
                    <p className="text-gray-400 line-clamp-2 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                      {game.description}
                    </p>
                    <Link href={`/games`}>
                      <NeonButton size="sm" className="w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                        View Details
                      </NeonButton>
                    </Link>
                  </div>
                </motion.div>
              )) : (
                <div className="col-span-full text-center py-20 text-muted-foreground border border-dashed border-white/10 rounded-xl">
                  <Gamepad className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No featured games yet. Check back soon.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
