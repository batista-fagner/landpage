
import React, { useState, useEffect } from 'react';
import { 
  Globe, 
  TrendingUp, 
  Smartphone, 
  Clock, 
  Scale, 
  HeartPulse, 
  Compass, 
  Users, 
  Plus, 
  CheckCircle2, 
  XCircle, 
  Code, 
  Server, 
  ArrowRight,
  Zap,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

// --- Types ---
interface PricePlan {
  name: string;
  tag?: string;
  price: number;
  subtitle: string;
  features: string[];
  highlight?: boolean;
}

interface PortfolioItem {
  id: string;
  title: string;
  imageUrl: string;
  detailImageUrl: string;
}

// --- Components ---

const Modal = ({ isOpen, onClose, imageUrl, title }: { isOpen: boolean, onClose: () => void, imageUrl: string, title: string }) => {
  const [currentSrc, setCurrentSrc] = useState(imageUrl);

  // Sincroniza o src quando o modal abre ou a imagem muda
  useEffect(() => {
    if (isOpen) {
      setCurrentSrc(imageUrl);
    }
  }, [imageUrl, isOpen]);

  if (!isOpen) return null;

  const handleImageError = () => {
    console.warn(`Tentando caminhos alternativos para: ${currentSrc}`);
    
    // Lista de tentativas em ordem de probabilidade
    const attempts = [
      imageUrl,
      `./${imageUrl}`,
      `/${imageUrl}`,
      `public/${imageUrl}`,
      `./public/${imageUrl}`
    ];

    const currentIndex = attempts.indexOf(currentSrc);
    if (currentIndex >= 0 && currentIndex < attempts.length - 1) {
      setCurrentSrc(attempts[currentIndex + 1]);
    } else {
      // Fallback final caso nada funcione
      setCurrentSrc("https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1200");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
      <div 
        className="absolute inset-0 bg-slate-950/95 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />
      <div className="relative bg-white w-full max-w-5xl h-[92vh] rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 duration-300 ring-1 ring-white/10">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white z-20 shrink-0">
          <div className="flex items-center gap-4">
             <div className="w-1.5 h-10 bg-[#8b5cf6] rounded-full"></div>
             <div>
                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">{title}</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Visualização em Alta Definição</p>
             </div>
          </div>
          <button 
            onClick={onClose}
            className="p-3 hover:bg-slate-100 rounded-full transition-all text-slate-400 hover:text-slate-900 group active:scale-90"
          >
            <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 bg-slate-50 custom-scrollbar select-none">
          <div className="max-w-4xl mx-auto py-4 bg-white rounded-3xl shadow-inner border border-slate-100 overflow-hidden">
            <img 
              src={currentSrc} 
              alt={title} 
              className="w-full h-auto block"
              onError={handleImageError}
              loading="eager"
            />
          </div>
        </div>

        <div className="p-6 border-t border-slate-100 bg-white flex flex-col md:flex-row gap-4 items-center justify-between shrink-0">
          <p className="text-xs text-slate-400 font-medium">Role para baixo para ver o projeto completo.</p>
          <button 
            onClick={onClose}
            className="bg-[#8b5cf6] text-white px-10 py-4 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-[#7c3aed] hover:shadow-xl hover:shadow-violet-200 transition-all active:scale-95 w-full md:w-auto"
          >
            Fechar Visualização
          </button>
        </div>
      </div>
    </div>
  );
};

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full bg-[#0f172a] text-white py-4 px-6 relative z-50">
      <nav className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-[#8b5cf6] w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white text-xl shadow-lg shadow-violet-500/20">C</div>
          <div className="leading-tight">
            <span className="font-extrabold text-2xl tracking-tight">CONVERTX</span>
            <p className="text-[10px] opacity-70 tracking-widest font-bold uppercase">Marketing & Growth</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 font-semibold text-sm tracking-wide uppercase">
          <a href="#nichos" className="hover:text-[#8b5cf6] transition-colors">Nichos</a>
          <a href="#portfolio" className="hover:text-[#8b5cf6] transition-colors">Portfólio</a>
          <a href="#