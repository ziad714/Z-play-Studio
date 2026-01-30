import React from "react";
import { Button, ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface NeonButtonProps extends ButtonProps {
  glowColor?: "cyan" | "purple" | "red";
}

export const NeonButton = React.forwardRef<HTMLButtonElement, NeonButtonProps>(({ 
  className, 
  glowColor = "cyan", 
  children, 
  ...props 
}, ref) => {
  const glowStyles = {
    cyan: "shadow-[0_0_15px_rgba(0,255,255,0.3)] hover:shadow-[0_0_25px_rgba(0,255,255,0.5)] border-cyan-500/50 hover:border-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400",
    purple: "shadow-[0_0_15px_rgba(192,38,211,0.3)] hover:shadow-[0_0_25px_rgba(192,38,211,0.5)] border-purple-500/50 hover:border-purple-400 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400",
    red: "shadow-[0_0_15px_rgba(239,68,68,0.3)] hover:shadow-[0_0_25px_rgba(239,68,68,0.5)] border-red-500/50 hover:border-red-400 bg-red-500/10 hover:bg-red-500/20 text-red-400",
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="inline-block w-full"
    >
      <Button
        ref={ref}
        className={cn(
          "relative overflow-hidden font-display tracking-widest uppercase border transition-all duration-300 w-full",
          glowStyles[glowColor],
          className
        )}
        {...props}
      >
        <span className="relative z-10">{children}</span>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
      </Button>
    </motion.div>
  );
});

NeonButton.displayName = "NeonButton";
