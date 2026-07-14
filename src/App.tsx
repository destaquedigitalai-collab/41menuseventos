import { useState, useEffect } from "react";
import BudgetSimulator from "./components/BudgetSimulator";
import FloatingWhatsapp from "./components/FloatingWhatsapp";
import FAQSection from "./components/FAQSection";
import BrandLogo from "./components/BrandLogo";
import { 
  Flame, 
  Sparkles, 
  CheckCircle, 
  Calendar, 
  HelpCircle, 
  FileText,
  MapPin, 
  ChefHat, 
  Compass, 
  Layers, 
  UtensilsCrossed, 
  Power,
  MessageSquare,
  Users,
  Pizza,
  ArrowDown,
  Award,
  Clock,
  Check,
  Sun,
  Moon
} from "lucide-react";

export default function App() {
  const [activePackageTab, setActivePackageTab] = useState<"libre" | "pizza">("libre");

  // Keep dark/light mode state and prioritize local-storage memory or system preference
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("theme");
      if (stored === "dark") return true;
      if (stored === "light") return false;
      return false; // Default to false (Claro) as requested
    }
    return false; // Default to false (Claro) as requested
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const scrollToSimulator = () => {
    const element = document.getElementById("simulador");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-theme-primary text-theme-main flex flex-col font-sans selection:bg-[#B91C1C] selection:text-white transition-colors duration-300">
      
      {/* Elegante top bar estilo Tricolore Italiano */}
      <div className="relative">
        <div className="italy-strip"></div>
        <div className="bg-[#12100E] text-[#E0D5C1] text-xs sm:text-[13px] font-sans py-2.5 px-4 shadow-sm">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1.5 sm:gap-4">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-pulse"></span>
              <span className="font-sans font-semibold text-[13px] sm:text-sm">Serviço de Pizza Brasileira Premium para o seu Evento</span>
            </div>
            <div className="flex items-center gap-4 text-[11px] sm:text-xs opacity-90">
              <span className="hover:text-white transition-colors">Contato Direto: +351 938 360 931</span>
              <span className="opacity-30">|</span>
              <span className="text-[#C59B27] font-semibold">Estilo: Auto-Serviço Gourmet</span>
            </div>
          </div>
        </div>
      </div>

      {/* Corporate Prestigious Italian Header */}
      <header className="bg-theme-panel/95 backdrop-blur-md border-b border-theme-main sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 sm:py-3 flex justify-between items-center">
          
          {/* Logo Brand Title */}
          <BrandLogo size="md" />

          {/* Navigation with Classy styling and high impact mode toggle */}
          <div className="flex items-center gap-2 px-1 sm:gap-5 font-sans select-none">
            <a 
              href="#experiencia" 
              className="hidden md:inline-block text-theme-secondary hover:text-[#FD9F23] transition-colors text-[16px] sm:text-[18px] font-semibold"
            >
              A Experiência
            </a>
            <a 
              href="#pacotes" 
              className="hidden md:inline-block text-theme-secondary hover:text-[#FD9F23] transition-colors text-[16px] sm:text-[18px] font-semibold"
            >
              Nossos Pacotes
            </a>
            
            {/* High Impact Elegant Day/Night Switcher Button */}
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 sm:p-2.5 rounded-full bg-theme-subtle hover:bg-theme-panel border border-theme-main text-theme-main shadow-2xs hover:shadow-md transition-all duration-300 flex items-center justify-center cursor-pointer relative overflow-hidden group"
              aria-label="Alternar modo claro e escuro"
              id="theme-toggler-header"
            >
              <div className="relative w-4 h-4 flex items-center justify-center">
                {isDark ? (
                  <Sun className="w-4 h-4 text-[#FFDE59] animate-pulse" />
                ) : (
                  <Moon className="w-4 h-4 text-[#5C4D3C] hover:rotate-12 transition-transform duration-200" />
                )}
              </div>
            </button>
            
            <button
              id="header-cta-calc"
              onClick={scrollToSimulator}
              className="bg-[#FD9F23] hover:bg-[#E28C1A] text-black font-semibold py-2 px-4 rounded-xl shadow-xs hover:shadow-sm text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer font-sans"
            >
              <span>Simulador</span>
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16 flex flex-col gap-24 sm:gap-32">
        
        {/* Editorial Italian Hero Showcase */}
        <section id="banner-hero" className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pt-4">
          
          {/* Left Column with editorial spacing */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="inline-flex items-center gap-2 bg-theme-main text-theme-primary font-sans font-bold text-xs sm:text-sm uppercase tracking-wider px-3.5 py-1.5 rounded-full self-start shadow-sm">
              <Award className="w-4 h-4 text-theme-primary fill-current shrink-0" />
              <span>O Sabor da Verdadeira Pizza Brasileira</span>
            </div>
            
            <h1 className="font-display font-black text-4xl lg:text-[56px] xl:text-[64px] text-theme-main tracking-tight leading-[1.1] uppercase">
              TRANSFORME SEU EVENTO COM PIZZA ASSADA NA HORA.
            </h1>
            <p className="text-theme-secondary text-[18px] font-normal leading-[1.7] max-w-[700px]">
              Reúna os seus convidados para uma experiência gastronómica inesquecível, repleta de sabor e descontração. Levamos uma estrutura profissional completa de pizzaria diretamente ao seu espaço ou residência, garantindo um serviço impecável, organizado e totalmente sem preocupações!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                id="hero-cta-simulate"
                onClick={scrollToSimulator}
                className="bg-[#FD9F23] hover:bg-[#E28C1A] text-black font-semibold text-base py-3.5 px-8 rounded-xl transition-all flex items-center justify-center gap-2 shadow-xs hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 cursor-pointer font-sans uppercase tracking-wider"
              >
                <span>Calcular Valor Online</span>
                <ArrowDown className="w-4 h-4 text-black" />
              </button>
              
              <a 
                id="hero-cta-whatsapp"
                href="https://wa.me/351938360931"
                target="_blank"
                rel="noreferrer"
                className="bg-theme-panel hover:bg-theme-subtle text-[#C27A13] dark:text-[#FFDE59] font-semibold text-base py-3.5 px-8 rounded-xl border border-[#FD9F23]/30 dark:border-[#FFDE59]/30 hover:border-[#C27A13] dark:hover:border-[#FFDE59] transition-all flex items-center justify-center gap-2 shadow-2xs hover:shadow-xs text-center font-sans uppercase tracking-wider"
              >
                <MessageSquare className="w-4 h-4 fill-[#C27A13] dark:fill-[#FFDE59] stroke-none" />
                <span>Conversar no WhatsApp</span>
              </a>
            </div>

            {/* Premium quality assertions list */}
            <div className="flex flex-wrap items-center gap-y-4 gap-x-8 text-sm sm:text-base text-theme-main/90 font-sans mt-4 pt-6 border-t border-theme-main">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#FFDE59] rounded-full"></span>
                <span>Forno Portátil Profissional</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#FD9F23] rounded-full"></span>
                <span>Ingredientes Frescos e Selecionados</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-neutral-400 dark:bg-neutral-600 rounded-full"></span>
                <span>Duração Garantida de 3 Horas</span>
              </div>
            </div>
          </div>

          {/* Right Hero Column: Luxurious Paper Card (replaces brutalist blocky layout) */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[#FFDE59] to-transparent opacity-10 blur-xl pointer-events-none"></div>
            
            {/* Elegant Pizzeria Poster Panel */}
            <div className="bg-theme-panel border border-theme-main/60 p-8 sm:p-10 rounded-[24px] shadow-[0_4px_24px_rgba(40,36,30,0.02)] hover:shadow-[0_12px_40px_rgba(40,36,30,0.05)] transition-all duration-300 relative flex flex-col gap-8 overflow-hidden">
              
              {/* Grand Brand Logo Highlight Showcase */}
              <div className="flex flex-col items-center justify-center py-2 bg-transparent relative overflow-hidden">
                <img 
                  src="/41menus-1.png" 
                  alt="41 Menus Logo Original" 
                  className="w-full max-w-[320px] rounded-2xl shadow-md border border-neutral-200/20 dark:border-neutral-800/40"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex flex-col gap-3">
                <span className="text-xs font-sans font-semibold text-[#C27A13] dark:text-[#FFDE59] uppercase tracking-wider block">Nossa Proposta</span>
                <h3 className="font-display font-bold text-xl sm:text-[28px] text-theme-main tracking-tight leading-[1.2] uppercase">A Experiência no Seu Evento</h3>
                <p className="text-theme-secondary text-[16px] font-normal leading-[1.7] text-justify">
                  Reúna os seus familiares e amigos para uma experiência gastronómica artesanal memorável. Levamos toda a nossa infraestrutura profissional e o forno de pedra diretamente para a sua residência ou espaço de evento em toda a Margem Sul de Portugal, proporcionando um atendimento personalizado, sofisticado e totalmente livre de preocupações.
                </p>
              </div>

              {/* Special Custom Duration Stamp Card */}
              <div className="bg-theme-subtle border border-theme-main rounded-xl p-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Flame className="w-5.5 h-5.5 text-[#FD9F23]" />
                  <div>
                    <h4 className="text-sm uppercase text-theme-main font-semibold tracking-wide font-sans">Duração do Serviço</h4>
                    <p className="text-xs sm:text-[13px] font-sans text-theme-secondary font-medium">Atividade gastronômica inclusa</p>
                  </div>
                </div>
                <span className="bg-[#FFDE59] text-black font-sans font-extrabold text-sm sm:text-base px-4 py-2 rounded-lg shadow-sm tracking-wider uppercase">
                  3 Horas
                </span>
              </div>

              {/* Decorative design footer signet */}
              <div className="text-xs sm:text-sm text-theme-secondary font-sans border-t border-theme-main pt-4 text-center">
                ⭐ Faça do seu evento um marco na memória de todos os convidados!
              </div>
            </div>
          </div>
        </section>

        {/* Section: A Experiencia (Logistica, Diferenciais, O que Levamos) */}
        <section id="experiencia" className="flex flex-col gap-12 sm:gap-16 scroll-mt-24">
          
          <div className="text-center max-w-[700px] mx-auto flex flex-col items-center gap-4 mb-8">
            <span className="text-sm uppercase text-[#C27A13] dark:text-[#FFDE59] font-sans font-semibold tracking-wider bg-[#FD9F23]/10 dark:bg-[#FFDE59]/10 border border-[#FD9F23]/20 dark:border-[#FFDE59]/20 px-4 py-1.5 rounded-full">
              Como Funciona o Serviço
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-[34px] text-theme-main tracking-tight leading-[1.2] uppercase">
              Logística Descomplicada Para o Seu Espaço
            </h2>
            <p className="text-theme-secondary text-[18px] font-normal leading-[1.7]">
              Organização rigorosa e profissional de ponta a ponta. Garantimos o sabor das melhores pizzarias sem nenhuma dor de cabeça.
            </p>
          </div>

          {/* Logistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            
            {/* What we bring Card */}
            <div className="bg-theme-panel border border-theme-main/60 p-8 sm:p-10 lg:p-12 rounded-[24px] shadow-[0_4px_24px_rgba(40,36,30,0.02)] hover:shadow-[0_12px_40px_rgba(40,36,30,0.05)] transition-all duration-300 flex flex-col gap-8">
              
              {/* Header inside container */}
              <div className="flex items-center gap-4 pb-4 border-b border-theme-main">
                <div className="w-12 h-12 rounded-full bg-[#FD9F23]/10 dark:bg-[#FFDE59]/10 text-[#C27A13] dark:text-[#FFDE59] flex items-center justify-center border border-[#FD9F23]/30 dark:border-[#FFDE59]/30 shadow-sm">
                  <ChefHat className="w-6 h-6 text-[#C27A13] dark:text-[#FFDE59]" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl sm:text-[28px] text-theme-main tracking-tight leading-[1.2] uppercase">O Que Levamos</h3>
                  <span className="text-xs font-sans text-[#C27A13] dark:text-[#FFDE59] uppercase font-semibold block tracking-wider">Toda a estrutura por nossa conta</span>
                </div>
              </div>
              
              {/* List */}
              <ul className="flex flex-col gap-6 font-sans text-[16px] sm:text-[18px] leading-relaxed text-theme-secondary font-medium">
                <li className="flex items-start gap-4">
                  <span className="w-2 h-2 rounded-full bg-[#FD9F23] dark:bg-[#FFDE59] shrink-0 mt-2.5"></span>
                  <span>
                    <strong className="text-theme-main font-bold font-sans text-xs sm:text-sm uppercase tracking-wider block mb-1">Pizzaiola Profissional</strong>
                    Dedicada única e exclusivamente a preparar, assar e monitorizar o forno técnico.
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-2 h-2 rounded-full bg-[#FD9F23] dark:bg-[#FFDE59] shrink-0 mt-2.5"></span>
                  <span>
                    <strong className="text-theme-main font-bold font-sans text-xs sm:text-sm uppercase tracking-wider block mb-1">Ingredientes Selecionados</strong>
                    Queijos nobres, molho de tomate fresco e condimentos de alta culinária porcionados.
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-2 h-2 rounded-full bg-[#FD9F23] dark:bg-[#FFDE59] shrink-0 mt-2.5"></span>
                  <span>
                    <strong className="text-theme-main font-bold font-sans text-xs sm:text-sm uppercase tracking-wider block mb-1">Equipamentos e Utensílios</strong>
                    Espátulas de forno, tábuas de madeira maciça para fatiar, cortadores profissionais e insumos.
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-2 h-2 rounded-full bg-[#FD9F23] dark:bg-[#FFDE59] shrink-0 mt-2.5"></span>
                  <span>
                    <strong className="text-theme-main font-bold font-sans text-xs sm:text-sm uppercase tracking-wider block mb-1">Forno Elétrico de Bancada</strong>
                    Equipamento veloz que alcança altas temperaturas com segurança e não gera fumos.
                  </span>
                </li>
              </ul>
            </div>

            {/* What we need Card */}
            <div className="bg-theme-panel border border-theme-main/60 p-8 sm:p-10 lg:p-12 rounded-[24px] shadow-[0_4px_24px_rgba(40,36,30,0.02)] hover:shadow-[0_12px_40px_rgba(40,36,30,0.05)] transition-all duration-300 flex flex-col gap-8">
              
              {/* Header inside container */}
              <div className="flex items-center gap-4 pb-4 border-b border-theme-main">
                <div className="w-12 h-12 rounded-full bg-[#FD9F23]/10 text-[#FD9F23] flex items-center justify-center border border-[#FD9F23]/30 shadow-sm">
                  <Power className="w-6 h-6 text-[#FD9F23]" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl sm:text-[28px] text-theme-main tracking-tight leading-[1.2] uppercase">O Que Precisamos</h3>
                  <span className="text-xs font-sans text-[#FD9F23] uppercase font-semibold block tracking-wider">Requisitos simples no local</span>
                </div>
              </div>
              
              {/* List */}
              <ul className="flex flex-col gap-6 font-sans text-[16px] sm:text-[18px] leading-relaxed text-theme-secondary font-medium">
                <li className="flex items-start gap-4">
                  <span className="w-2 h-2 rounded-full bg-[#FD9F23] shrink-0 mt-2.5"></span>
                  <span>
                    <strong className="text-theme-main font-bold font-sans text-xs sm:text-sm uppercase tracking-wider block mb-1">Espaço de Trabalho</strong>
                    Área adequada para posicionar nossa mesa portátil de montagem dos ingredientes e manipulação rápida das pizzas.
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-2 h-2 rounded-full bg-[#FD9F23] shrink-0 mt-2.5"></span>
                  <span>
                    <strong className="text-theme-main font-bold font-sans text-xs sm:text-sm uppercase tracking-wider block mb-1">Mesa de Apoio</strong>
                    Uma superfície ou mesa disponível no local para estender os recipientes dos recheios e realizar os cortes/distribuição.
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-2 h-2 rounded-full bg-[#FD9F23] shrink-0 mt-2.5"></span>
                  <span>
                    <strong className="text-theme-main font-bold font-sans text-xs sm:text-sm uppercase tracking-wider block mb-1">Tomada Elétrica</strong>
                    Acesso próximo de uma tomada convencional (220V) compatível com o forno de pedra refratária de bancada.
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-2 h-2 rounded-full bg-[#FD9F23] shrink-0 mt-2.5"></span>
                  <span>
                    <strong className="text-theme-main font-bold font-sans text-xs sm:text-sm uppercase tracking-wider block mb-1">Foco em Auto-Serviço</strong>
                    Os convidados pegam as fatias diretamente na bancada de corte (não requisitamos nem dispomos de garçons).
                  </span>
                </li>
              </ul>
            </div>

          </div>
        </section>

        {/* Section: Os Pacotes de Serviço (Pricing Showcase) */}
        <section id="pacotes" className="flex flex-col gap-12 sm:gap-16 scroll-mt-24">
          
          <div className="text-center max-w-[700px] mx-auto flex flex-col items-center gap-4 mb-8">
            <span className="text-sm uppercase text-[#FD9F23] font-sans font-semibold tracking-wider bg-[#FD9F23]/10 border border-[#FD9F23]/20 px-4 py-1.5 rounded-full">
              PROPOSTAS COMERCIAIS
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-[34px] text-theme-main tracking-tight leading-[1.2] uppercase">
              Propostas para o seu Evento
            </h2>
            <p className="text-theme-secondary text-[18px] font-normal leading-[1.7]">
              Conforto absoluto e excelência culinária em formatos simplificados para qualquer quantidade de convidados.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch font-sans">
            
            {/* Card Package A: Por Pizza */}
            <div className="bg-theme-panel border border-[#FD9F23]/40 p-8 sm:p-10 lg:p-12 rounded-[24px] flex flex-col justify-between gap-8 hover:shadow-[0_12px_40px_rgba(253,159,35,0.08)] hover:-translate-y-1 transition-all duration-300 relative group/card">
              <div className="absolute top-0 right-0 bg-[#FD9F23] text-black text-xs font-sans tracking-wider uppercase font-semibold px-5 py-2.5 rounded-bl-2xl shadow-sm">
                CONTROLO DE CUSTO
              </div>
              
              <div className="flex flex-col gap-6">
                
                {/* Meta details */}
                <div className="flex justify-between items-center pb-3 border-b border-theme-main max-w-[70%]">
                  <span className="text-xs font-sans tracking-wider font-semibold text-[#FD9F23] uppercase">
                    Formato clássico
                  </span>
                  <span className="text-sm text-theme-secondary font-semibold">Mínimo: 15 Pizzas</span>
                </div>

                <h3 className="font-display font-bold text-xl sm:text-[28px] text-theme-main tracking-tight leading-[1.2] uppercase">
                  1. Pacote Por Pizza
                </h3>
                
                <p className="text-theme-secondary text-base font-normal leading-[1.7]">
                  Perfeito para ocasiões onde o consumo é definido por antecedência. Você escolhe as quantidades ideais bem como os sabores que gostaria que fossem cozidos. Nossos porcionamentos preservam o frescor.
                </p>

                {/* Big Price tag */}
                <div className="py-5 border-y border-theme-main/80 flex items-baseline gap-1.5 bg-[#FD9F23]/10 px-4 rounded-xl">
                  <span className="text-2xl font-black text-[#FD9F23]">€</span>
                  <span className="text-5xl sm:text-6xl font-display font-black tracking-normal text-[#FD9F23]">20</span>
                  <span className="text-sm sm:text-base text-theme-secondary font-semibold"> / cada pizza assada no forno</span>
                </div>

                {/* Bullets lists */}
                <ul className="flex flex-col gap-4 text-base text-theme-secondary font-normal">
                  <li className="flex items-start gap-3">
                    <Check className="w-5.5 h-5.5 text-[#FD9F23] shrink-0 mt-0.5" />
                    <span>Controlo de custo exacto definido antes do evento</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5.5 h-5.5 text-[#FD9F23] shrink-0 mt-0.5" />
                    <span>Ampla liberdade para selecionar os sabores que preferir</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5.5 h-5.5 text-[#FD9F23] shrink-0 mt-0.5" />
                    <span>Montagem técnica incluída sem taxas adicionais de forno</span>
                  </li>
                </ul>
              </div>

              {/* Action layout */}
              <button
                id="btn-select-pkg-pizza-card"
                onClick={scrollToSimulator}
                className="w-full bg-[#FD9F23] hover:bg-[#E28C1A] text-black font-semibold text-base py-3.5 rounded-xl uppercase tracking-wider shadow-xs hover:shadow-md hover:scale-[1.01] transition-all duration-200 text-center cursor-pointer mt-4"
              >
                Simular Orçamento por Pizza
              </button>
            </div>

            {/* Card Package B: Consumo Livre (Rodízio) */}
            <div className="bg-theme-panel border border-[#FD9F23]/50 dark:border-[#FFDE59]/50 p-8 sm:p-10 lg:p-12 rounded-[24px] flex flex-col justify-between gap-8 hover:shadow-[0_12px_40px_rgba(253,159,35,0.12)] hover:-translate-y-1 transition-all duration-300 relative group/card">
              
              {/* Gold border decorations tag in high class dining style */}
              <div className="absolute top-0 right-0 bg-[#FFDE59] text-black text-xs font-sans tracking-wider uppercase font-semibold px-5 py-2.5 rounded-bl-2xl shadow-sm">
                ★ MAIS RECOMENDADO ★
              </div>
              
              <div className="flex flex-col gap-6">
                
                {/* Meta details */}
                <div className="flex justify-between items-center pb-3 border-b border-theme-main max-w-[70%]">
                  <span className="text-xs font-sans tracking-wider font-semibold text-[#C27A13] dark:text-[#FFDE59] uppercase">
                    Consumo Ilimitado
                  </span>
                  <span className="text-sm text-theme-secondary font-semibold">Mínimo: 10 Adultos</span>
                </div>

                <h3 className="font-display font-bold text-xl sm:text-[28px] text-theme-main tracking-tight leading-[1.2] uppercase">
                  2. Pacote Livre (Rodízio)
                </h3>
                
                <p className="text-theme-secondary text-base font-normal leading-[1.7]">
                  A nossa recomendação definitiva para celebrações ou aniversários inesquecíveis. Os convidados desfrutam continuamente de uma verdadeira festa rodízio de pizzas de excelência por 3 horas.
                </p>

                {/* Big Price tag */}
                <div className="py-5 border-y border-theme-main/80 flex items-baseline gap-1.5 bg-[#FD9F23]/10 dark:bg-[#FFDE59]/10 px-4 rounded-xl">
                  <span className="text-2xl font-black text-[#C27A13] dark:text-[#FFDE59]">€</span>
                  <span className="text-5xl sm:text-6xl font-display font-bold tracking-normal text-[#C27A13] dark:text-[#FFDE59]">22</span>
                  <span className="text-sm sm:text-base text-theme-secondary font-semibold"> / adulto (Consumo Totalmente Livre)</span>
                </div>

                {/* Bullet lists */}
                <ul className="flex flex-col gap-4 text-base text-theme-secondary font-normal">
                  <li className="flex items-start gap-3">
                    <Check className="w-5.5 h-5.5 text-[#C27A13] dark:text-[#FFDE59] shrink-0 mt-0.5" />
                    <span><strong>Preço Reduzido para Crianças:</strong> até 5 anos grátis | 6-12 anos pagam meia (€11)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5.5 h-5.5 text-[#C27A13] dark:text-[#FFDE59] shrink-0 mt-0.5" />
                    <span>Inclui rodízio contínuo de pizzas salgadas artesanais assadas na hora</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5.5 h-5.5 text-[#C27A13] dark:text-[#FFDE59] shrink-0 mt-0.5" />
                    <span>Nenhum limite ou barreira de fatias consumidas</span>
                  </li>
                </ul>
              </div>

              {/* Action layout */}
              <button
                id="btn-select-pkg-libre-card"
                onClick={scrollToSimulator}
                className="w-full bg-[#FFDE59] hover:bg-[#EBC73A] text-black font-semibold text-base py-3.5 rounded-xl uppercase tracking-wider shadow-xs hover:shadow-md hover:scale-[1.01] transition-all duration-200 text-center cursor-pointer mt-4"
              >
                Simular Consumo Ilimitado
              </button>
            </div>

          </div>

          {/* Guidelines notes */}
          <div className="bg-theme-subtle border border-theme-main p-8 rounded-[20px] flex flex-col md:flex-row justify-between gap-6 text-base font-normal text-theme-secondary shadow-xs leading-[1.7]">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FD9F23] shrink-0"></span>
              <span><strong>Exclusão de Bebida:</strong> Copos, refrigerantes, águas ou quaisquer bebidas alcoólicas não estão contemplados no preço básico.</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FD9F23] dark:bg-[#FFDE59] shrink-0"></span>
              <span><strong>Observação Directa:</strong> O nosso serviço actua em regime de auto-serviço (cada convidado recolhe a fatia na tábua de corte).</span>
            </div>
          </div>
        </section>

        {/* Section: Budget Simulator Section Anchor */}
        <section id="simulador" className="scroll-mt-24 border-t border-theme-main pt-16 lg:pt-24 flex flex-col gap-8">
          <BudgetSimulator />
          
          {/* Shaded Horizontal Card for 'O Sabor da Verdadeira Pizza Brasileira' */}
          <div className="bg-theme-panel border border-[#FFDE59]/20 p-8 sm:p-10 rounded-[24px] shadow-[0_4px_24px_rgba(40,36,30,0.02)] hover:shadow-[0_12px_40px_rgba(40,36,30,0.05)] transition-all duration-300 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden mt-6">
            <div className="absolute top-0 left-0 w-2.5 h-full bg-[#FFDE59]"></div>
            <div className="flex flex-col md:flex-row items-center gap-6 w-full">
              <div className="bg-[#FFDE59] p-4 rounded-2xl shrink-0 shadow-sm">
                <Award className="w-8 h-8 text-black" />
              </div>
              <div className="flex-1">
                <h4 className="font-display font-bold text-xl sm:text-[28px] text-theme-main tracking-tight leading-[1.2] uppercase">
                  O Sabor da Verdadeira Pizza Brasileira
                </h4>
                <p className="text-theme-secondary text-base font-normal leading-[1.7] mt-3">
                  Massa artesanal aberta à mão e assada na hora, fatias fartas com ingredientes premium e aquele sabor autêntico e inconfundível. Oferecemos uma verdadeira pizzaria brasileira itinerante e exclusiva para surpreender todos os seus convidados com uma experiência gastronómica memorável.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Italy corporate agreement and guarantee notes (Page 6 PDF) */}
        <section className="bg-theme-panel border border-theme-main/60 p-8 sm:p-10 rounded-[24px] shadow-[0_4px_24px_rgba(40,36,30,0.02)] flex flex-col lg:flex-row gap-8 items-center justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2.5 h-full bg-[#FFDE59]"></div>
          
          <div className="flex flex-col gap-4 max-w-[700px] font-sans">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-[#FD9F23]/10 text-[#FD9F23] text-xs sm:text-sm font-semibold">
              Termos de Confirmação de Agenda
            </div>
            <h4 className="font-display font-bold text-xl sm:text-[28px] text-theme-main tracking-tight leading-[1.2] uppercase">
              Procedimento de Reserva da Data do Evento
            </h4>
            <p className="text-theme-secondary text-base font-normal leading-[1.7]">
              De forma a consolidar a reserva da sua data no nosso calendário de atendimentos, solicitamos um sinal de garantia de reserva correspondente a <strong className="text-theme-main font-semibold">50% do total orçamentário simulado</strong> (efetuado através de MBWAY ou numerário direto). Os 50% remanescentes deverão ser liquidados com o responsável do evento no local ao final da atividade gastronómica.
            </p>
            
            <p className="text-theme-secondary text-base font-normal leading-[1.7] mt-2 border-t border-theme-main/20 pt-3">
              <strong>Informação Importante de Contratação:</strong> Atuamos exclusivamente sob o regime de <strong className="text-theme-main font-semibold">pacote fechado</strong>. Como reservamos a data de forma exclusiva e programamos antecipadamente a compra de insumos frescos personalizados para o seu evento, <strong className="text-theme-main font-semibold">não realizamos reembolsos, abatimentos ou descontos personalizados</strong> no valor acordado, independentemente do número de convidados comparecentes no dia. Agradecemos imensamente a sua compreensão.
            </p>
            
            <div className="flex flex-wrap gap-4 text-xs font-sans font-bold text-[#C27A13] dark:text-[#FFDE59] uppercase tracking-wider mt-2">
              <span>✓ MBWAY Activo</span>
              <span>✓ Numerário Direto</span>
              <span>✓ Transferência de Conta Bancária</span>
            </div>
          </div>

          <div className="bg-theme-subtle border border-theme-main p-6 rounded-xl flex flex-col gap-3 items-center text-center shrink-0 w-full lg:w-auto relative min-w-[240px]">
            <span className="text-xs font-sans font-semibold text-[#1C1A17] uppercase tracking-wider">
              Contato Direto Pizzaiolo
            </span>
            <a 
              href="tel:+351938360931" 
              className="font-display font-bold text-2xl text-theme-main select-all hover:text-[#FD9F23] transition-colors"
            >
              +351 938 360 931
            </a>
            <span className="text-xs font-sans font-semibold text-black bg-[#FFDE59] px-3.5 py-1.5 rounded-lg uppercase tracking-wider">
              WhatsApp ou Chamada
            </span>
          </div>
        </section>

        <FAQSection />

      </main>

      {/* Corporate Modern elegant footer */}
      <footer className="bg-[#12100E] text-[#9E8E7C] py-12 px-4 mt-20 border-t border-[#231E18] font-sans text-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <BrandLogo size="sm" lightModeForce={true} />
            <span>41 Menus – Pizzas e Esfihas © 2026. Todos os direitos reservados.</span>
          </div>
          <div className="flex flex-col items-center sm:items-end gap-1 font-sans text-xs uppercase tracking-wider text-right">
            <span className="flex items-center gap-1.5 text-[#16A34A] dark:text-[#22C55E] font-black text-[11px]">
              <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              <span>Site 100% Seguro & Protegido</span>
            </span>
            <span className="text-[#8E7E6C] text-[10px] lowercase font-sans normal-case">
              empresa registada local • atendimento oficial em portugal continental
            </span>
          </div>
        </div>
      </footer>

      {/* Modern, high-impact elegant floating assistance tool */}
      <FloatingWhatsapp />

    </div>
  );
}
