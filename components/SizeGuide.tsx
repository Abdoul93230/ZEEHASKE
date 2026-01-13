
import React from 'react';

const SizeGuide: React.FC = () => {
  return (
    <div className="p-10 glass-effect gold-border">
      <h4 className="font-display text-2xl mb-6 tracking-wide">Guide des Mesures</h4>
      <p className="text-sm font-light text-[#FDF5E6]/60 mb-10 leading-relaxed italic">
        Un ajustement parfait est la clé d'un confort absolu. Nos pièces sont conçues pour épouser les lignes naturelles de votre corps.
      </p>
      
      <div className="overflow-x-auto">
        <table className="w-full text-[10px] text-left uppercase tracking-widest">
          <thead>
            <tr className="border-b border-[#D4AF37]/30">
              <th className="py-4 font-bold text-[#D4AF37]">Taille</th>
              <th className="py-4 font-bold text-[#D4AF37]">Poignet (cm)</th>
              <th className="py-4 font-bold text-[#D4AF37]">Sensation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#D4AF37]/10">
            <tr>
              <td className="py-6">Signature S</td>
              <td className="py-6 text-white/80">14 - 15.5 cm</td>
              <td className="py-6 italic text-[#D4AF37]/60">Délicat</td>
            </tr>
            <tr>
              <td className="py-6">Signature M</td>
              <td className="py-6 text-white/80">15.5 - 17.5 cm</td>
              <td className="py-6 italic text-[#D4AF37]/60">Classique</td>
            </tr>
            <tr>
              <td className="py-6">Signature L</td>
              <td className="py-6 text-white/80">17.5 - 19.5 cm</td>
              <td className="py-6 italic text-[#D4AF37]/60">Audacieux</td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div className="mt-12 text-[9px] uppercase tracking-[0.3em] text-[#D4AF37]/40 text-center">
        Sur-mesure disponible sur <span className="underline cursor-pointer hover:text-[#D4AF37]">demande spéciale</span>.
      </div>
    </div>
  );
};

export default SizeGuide;
