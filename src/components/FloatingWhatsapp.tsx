import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Pizza, ArrowRight, Sparkles, HelpCircle, Calculator, Info } from "lucide-react";

export default function FloatingWhatsapp() {
  const [showNotification, setShowNotification] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Show a gorgeous floating notification bubble after 2.5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNotification(true);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenChat = () => {
    setIsChatOpen(true);
    setShowNotification(false);
  };

  const currentWhatsAppLink = (customText?: string) => {
    const text = customText || "Olá 41 Menus! Gostaria de consultar as vossas datas disponíveis para realizar um rodízio gourmet no meu evento em Portugal.";
    return `https://wa.me/351938360931?text=${encodeURIComponent(text)}`;
  };

  // Helper to scroll to section and close popup
  const handleScrollTo = (elementId: string) => {
    setIsChatOpen(false);
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      
      {/* 1. Expandable Assistant Card */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="w-85 bg-theme-panel/95 backdrop-blur-md border border-theme-main rounded-2xl shadow-2xl overflow-hidden mb-4 border-b-4 border-b-[#14532D] dark:border-b-[#22C55E]"
            id="whatsapp-atendimento-card"
          >
            {/* Elegant Header with Italian flair */}
            <div className="bg-[#12100E] p-4 text-white relative">
              {/* Green/White/Red delicate ribbon on top of the card header */}
              <div className="absolute top-0 left-0 right-0 h-1 flex">
                <span className="w-1/3 h-full bg-[#16A34A]"></span>
                <span className="w-1/3 h-full bg-white"></span>
                <span className="w-1/3 h-full bg-[#B91C1C]"></span>
              </div>
              
              <button
                onClick={() => setIsChatOpen(false)}
                className="absolute top-4 right-4 text-[#E0D5C1] hover:text-white transition-colors cursor-pointer"
                id="close-chat-card"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3 mt-1">
                <div className="w-11 h-11 rounded-full bg-[#14532D] flex items-center justify-center border border-[#C59B27] relative shrink-0">
                  <Pizza className="w-5 h-5 text-[#C59B27] animate-spin-slow" />
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#22C55E] rounded-full border-2 border-[#12100E] animate-pulse"></span>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                    Atendimento 41 Menus
                  </h4>
                </div>
              </div>
            </div>

            {/* Chat Body */}
            <div className="p-5 flex flex-col gap-4 bg-theme-panel">
              
              {/* Message Bubble From Assistant */}
              <div className="bg-theme-subtle border border-theme-main p-4 rounded-2xl relative">
                {/* Micro pointer bubble */}
                <div className="absolute -top-1.5 left-5 w-3 h-3 bg-theme-subtle border-t border-l border-theme-main rotate-45"></div>
                <p className="text-xs text-theme-main leading-relaxed font-serif">
                  Olá! Quer garantir as melhores pizzas de rodízio brasileiro artesanal para a sua festa ou reunião em Portugal? 🍕✨
                </p>
                <p className="text-xs text-theme-main leading-relaxed font-serif mt-2">
                  Diga-me o que necessita ou use um dos nossos atalhos rápidos abaixo!
                </p>
              </div>

              {/* Quick Navigation/Action Chips */}
              <div className="flex flex-col gap-2 mt-1">
                <span className="text-[9px] font-mono uppercase tracking-widest font-black text-[#9E7412] dark:text-[#C59B27] px-1">Atalhos rápidos:</span>
                
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleScrollTo("simulador")}
                    className="flex items-center gap-1.5 bg-[#14532D]/5 dark:bg-[#14532D]/15 hover:bg-[#14532D]/10 text-xs text-theme-main font-semibold p-2.5 rounded-xl border border-theme-main transition-colors text-left cursor-pointer"
                  >
                    <Calculator className="w-3.5 h-3.5 text-[#14532D] dark:text-[#22C55E]" />
                    <span>📊 Simular Valor</span>
                  </button>
                  <button
                    onClick={() => handleScrollTo("faq-section")}
                    className="flex items-center gap-1.5 bg-[#14532D]/5 dark:bg-[#14532D]/15 hover:bg-[#14532D]/10 text-xs text-theme-main font-semibold p-2.5 rounded-xl border border-theme-main transition-colors text-left cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5 text-[#9E7412] dark:text-[#C59B27]" />
                    <span>❓ Dúvidas FAQ</span>
                  </button>
                </div>
              </div>

              {/* Action Link Button */}
              <a
                href={currentWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-[#14532D] hover:bg-[#0F3F22] text-white py-3 px-4 rounded-xl font-semibold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 shadow-md hover:-translate-y-0.5 border border-[#C59B27]/10"
                id="whatsapp-chat-button-submit"
              >
                <MessageSquare className="w-4 h-4 fill-white stroke-none" />
                <span>Conversar no WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              {/* Small stamp label */}
              <div className="text-center text-[9px] text-theme-secondary font-serif italic">
                Atendimento de segunda a domingo • Portugal Continental
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Slide-out Elegant Notification Notification Bar */}
      <AnimatePresence>
        {showNotification && !isChatOpen && (
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.9 }}
            transition={{ type: "spring", damping: 20 }}
            className="flex items-center gap-3 bg-theme-panel border border-theme-main p-2.5 px-3.5 rounded-full shadow-lg mb-3 mr-1 relative cursor-pointer select-none group border-r-4 border-r-[#14532D]"
            onClick={handleOpenChat}
            id="whatsapp-welcome-toast"
          >
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#9E7412] dark:text-[#C59B27] flex items-center gap-1">
                Atendimento Ativo
              </span>
            </div>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowNotification(false);
              }}
              className="p-1 rounded-full text-theme-secondary hover:bg-theme-subtle transition-colors shrink-0"
              id="close-welcome-toast"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Main Floating Button Selector (Ultra-Modern Premium Trigger Button) */}
      <motion.button
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ 
          scale: 1.1,
          boxShadow: "0 20px 40px -10px rgba(18, 140, 126, 0.6)",
        }}
        whileTap={{ scale: 0.94 }}
        animate={{
          y: [0, -6, 0],
        }}
        transition={{
          y: { duration: 3.5, repeat: Infinity, ease: "easeInOut" }
        }}
        onClick={handleOpenChat}
        className="w-16 h-16 rounded-full flex items-center justify-center relative cursor-pointer outline-none border border-emerald-400/45 overflow-hidden bg-gradient-to-r from-[#25D366] via-[#128C7E] to-[#075E54] shadow-[0_12px_30px_-5px_rgba(18,140,126,0.5)] z-40 transition-all duration-300 group"
        id="whatsapp-master-floating-trigger"
        aria-label="Contatar Assistente Especialista de Pizza"
      >
        {/* Continuous luxury ripple waves around the modern button */}
        {!isChatOpen && (
          <>
            {/* High-end Outer Radar Ring */}
            <motion.span
              className="absolute inset-0 rounded-full bg-emerald-400/40 pointer-events-none"
              animate={{
                scale: [1, 1.45, 1.9],
                opacity: [0.65, 0.2, 0],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
            {/* Modern Glow Accent Backdrop */}
            <span className="absolute -inset-2 rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] opacity-40 blur-md pointer-events-none transition-transform duration-700 group-hover:scale-130 animate-pulse"></span>
          </>
        )}

        {/* Dynamic rotating icon container */}
        <div className="transition-all duration-500 flex items-center justify-center shrink-0 group-hover:rotate-12 relative z-10">
          {isChatOpen ? (
            <X className="w-6.5 h-6.5 text-white stroke-[2.5]" id="trigger-icon-close" />
          ) : (
            <svg 
              className="w-8 h-8 text-white fill-current filter drop-shadow-md" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg" 
              id="trigger-icon-chat"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          )}
        </div>

        {/* Subtle high-end lighting glare reflection */}
        <span className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/25 via-transparent to-transparent pointer-events-none"></span>
      </motion.button>

    </div>
  );
}
