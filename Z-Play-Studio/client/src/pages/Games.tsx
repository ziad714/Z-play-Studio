import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { useGames } from "@/hooks/use-games";
import { NeonButton } from "@/components/ui/neon-button";
import { Download, Star, Calendar } from "lucide-react";
import { format } from "date-fns";

export default function Games() {
  const { t } = useLanguage();
  const { data: games, isLoading } = useGames();

  return (
    <div className="min-h-screen pt-24 pb-20 container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-widest text-white mb-4 text-glow">
          {t('games.title')}
        </h1>
        <div className="w-24 h-1 bg-primary mx-auto box-glow" />
      </motion.div>

      {isLoading ? (
        <div className="text-center text-primary animate-pulse">Loading protocols...</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {games?.map((game, i) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-300 group flex flex-col md:flex-row h-auto md:h-[300px]"
            >
              {/* Image Side */}
              <div className="md:w-2/5 relative overflow-hidden h-48 md:h-full">
                <img 
                  src={game.imageUrl} 
                  alt={game.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
              </div>

              {/* Content Side */}
              <div className="md:w-3/5 p-6 flex flex-col justify-between relative bg-black/40">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-primary tracking-widest uppercase border border-primary/20 px-2 py-1 rounded">
                      {game.genre}
                    </span>
                    {game.rating && (
                      <div className="flex items-center text-yellow-400 gap-1 text-sm font-bold">
                        <Star className="w-4 h-4 fill-current" /> {game.rating}
                      </div>
                    )}
                  </div>
                  
                  <h2 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-primary transition-colors">
                    {game.title}
                  </h2>
                  
                  <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
                    {game.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center text-xs text-gray-500 gap-2">
                    <Calendar className="w-3 h-3" />
                    <span>Released: {format(new Date(game.releaseDate), 'MMM d, yyyy')}</span>
                  </div>

                  <div className="flex gap-4">
                    {game.downloadUrl ? (
                      <a href={game.downloadUrl} target="_blank" rel="noopener noreferrer" className="w-full">
                        <NeonButton className="w-full">
                          <Download className="w-4 h-4 mr-2" /> {t('games.download')}
                        </NeonButton>
                      </a>
                    ) : (
                      <NeonButton className="w-full" disabled>
                        Coming Soon
                      </NeonButton>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
