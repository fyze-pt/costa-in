import React from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

interface CostaNeonBackgroundProps {
  textLeft?: string;
  textRight?: string;
  className?: string;
}

const NeonHeart = () => (
  <motion.div
    animate={{
      scale: [1, 1.05, 1],
      filter: [
        'drop-shadow(0 0 10px #3b82f6) drop-shadow(0 0 20px #2563eb)',
        'drop-shadow(0 0 15px #60a5fa) drop-shadow(0 0 30px #3b82f6)',
        'drop-shadow(0 0 10px #3b82f6) drop-shadow(0 0 20px #2563eb)',
      ]
    }}
    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
    className="text-white flex items-center justify-center"
  >
    <Heart size={80} strokeWidth={1.5} fill="#3b82f6" fillOpacity={0.2} />
  </motion.div>
);

export const CostaNeonBackground: React.FC<CostaNeonBackgroundProps> = ({
  textLeft = "COSTA",
  textRight = "IN",
  className = ""
}) => {
  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#020617] flex items-center justify-center min-h-[400px] ${className}`}>
      {/* Fundo de Pôr do Sol Anoitecendo */}
      <motion.div 
        className="absolute inset-0"
        animate={{
          background: [
            'radial-gradient(circle at 50% 100%, #451a03 0%, #1e1b4b 40%, #020617 100%)',
            'radial-gradient(circle at 50% 110%, #78350f 0%, #312e81 50%, #020617 100%)',
            'radial-gradient(circle at 50% 100%, #451a03 0%, #1e1b4b 40%, #020617 100%)',
          ]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Brilho do Horizonte */}
      <div className="absolute bottom-0 w-full h-[30vh] bg-gradient-to-t from-orange-950/20 to-transparent pointer-events-none" />

      {/* Partículas (Estrelas surgindo) */}
      {[...Array(25)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-[1px] h-[1px] bg-white rounded-full"
          initial={{ 
            x: Math.random() * 100 + '%', 
            y: Math.random() * 100 + '%',
            opacity: Math.random() * 0.3
          }}
          animate={{
            opacity: [0.1, 0.5, 0.1],
          }}
          transition={{
            duration: 2 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
        />
      ))}

      {/* Layout Principal: textLeft - CORAÇÃO - textRight */}
      <div className="relative z-10 flex items-center gap-6 md:gap-12">
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-sans text-5xl md:text-8xl font-bold tracking-tighter text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]"
        >
          {textLeft}
        </motion.h1>

        <NeonHeart />

        <motion.h1
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-sans text-5xl md:text-8xl font-bold tracking-tighter text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]"
        >
          {textRight}
        </motion.h1>
      </div>

      {/* Textura de Grão */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      
      {/* Vinheta */}
      <div className="absolute inset-0 pointer-events-none bg-radial-gradient from-transparent via-transparent to-black/80" />
    </div>
  );
};

export default CostaNeonBackground;
