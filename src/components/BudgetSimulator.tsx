import { useState, useEffect } from "react";
import { 
  Calculator, 
  MessageSquare, 
  UserPlus, 
  Info, 
  CheckCircle, 
  AlertTriangle, 
  Coffee, 
  Sparkles, 
  CalendarDays,
  Coins,
  Check,
  Award,
  ShieldCheck,
  FileSpreadsheet
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { QuoteSimulation, GuestCount } from "../types";

export default function BudgetSimulator() {
  const [packageType, setPackageType] = useState<"pizza" | "libre">("libre");
  const [pizzaCount, setPizzaCount] = useState<number>(15);
  
  // Guest counts for Pacote Livre
  const [adults, setAdults] = useState<number>(12);
  const [juniors, setJuniors] = useState<number>(2);
  const [infants, setInfants] = useState<number>(1);
  
  const [totalCost, setTotalCost] = useState<number>(0);
  const [deposit, setDeposit] = useState<number>(0);
  const [showConfetti, setShowConfetti] = useState(false);

  // Constants
  const PIZZA_PRICE = 20; // 20€ per pizza
  const ADULT_FREE_PRICE = 22; // 22€ per adult
  const JUNIOR_FREE_PRICE = 11; // 11€ per child over 6 (50%)
  const MIN_PIZZAS = 15;
  const MIN_GUESTS_LIBRE = 10;

  useEffect(() => {
    let calculatedTotal = 0;
    if (packageType === "pizza") {
      calculatedTotal = Math.max(pizzaCount, MIN_PIZZAS) * PIZZA_PRICE;
    } else {
      const payingGuests = adults + juniors;
      calculatedTotal = (adults * ADULT_FREE_PRICE) + (juniors * JUNIOR_FREE_PRICE);
      // Guarantee minimum base of 10 paying guests
      if (payingGuests < MIN_GUESTS_LIBRE) {
        // Compensate to reach minimum charge equivalent
        const ratio = adults / (payingGuests || 1);
        const compensatedAdults = Math.max(adults, Math.round(MIN_GUESTS_LIBRE * ratio));
        const compensatedJuniors = Math.max(0, MIN_GUESTS_LIBRE - compensatedAdults);
        calculatedTotal = (compensatedAdults * ADULT_FREE_PRICE) + (compensatedJuniors * JUNIOR_FREE_PRICE);
      }
    }
    setTotalCost(calculatedTotal);
    setDeposit(calculatedTotal * 0.5); // 50% signal deposit
  }, [packageType, pizzaCount, adults, juniors, infants]);

  // Total guests count
  const totalGuests = adults + juniors + infants;

  // WhatsApp formatted string generator
  const getWhatsAppLink = () => {
    let text = `Olá equipa 41 Menus! 🎉 Realizei uma simulação no vosso site e gostava muito de levar o sabor único das vossas pizzas artesanais brasileiras para o meu evento! 🍕✨\n\n`;

    if (packageType === "pizza") {
      text += `📦 *SERVIÇO SELECIONADO: Pacote por Pizza*\n`;
      text += `• Quantidade: ${pizzaCount} pizzas\n`;
      text += `• Valor por Pizza: €20,00\n`;
      text += `• Observação: Sabores artesanais brasileiros à escolha.\n`;
    } else {
      text += `📦 *SERVIÇO SELECIONADO: Pacote Livre (Consumo Ilimitado)*\n`;
      text += `• Total de Convidados: ${totalGuests} Adultos/Crianças\n`;
      text += `   - Adultos: ${adults} (a €22/cada)\n`;
      text += `   - Crianças 6-12: ${juniors} (meia €11/cada)\n`;
      text += `   - Crianças até 5: ${infants} (grátis)\n`;
    }

    text += `\n💰 *INVESTIMENTO ESTIMADO:*\n`;
    text += `• *Valor Total:* €${totalCost.toFixed(2)}\n`;
    text += `• *Sinal de Garantia de Reserva (50%):* €${deposit.toFixed(2)}\n`;
    text += `• *Restante no Evento (50%) pago ao responsável local:* €${deposit.toFixed(2)}\n\n`;

    text += `⚠️ *Regras de Serviço confirmadas:*\n`;
    text += `- Duração: 3 Horas de rodízio ativo no local\n`;
    text += `- Forno elétrico de pedra refratária de alta performance\n`;
    text += `- Regime de auto-serviço (sem garções)\n`;
    text += `- Bebidas e louças sob responsabilidade do anfitrião\n\n`;

    text += `Conseguem verificar se têm vaga ativa no vosso calendário para fazermos a festa juntos? Obrigado! 🍕🔥`;

    return `https://wa.me/351938360931?text=${encodeURIComponent(text)}`;
  };

  const handleCopy = () => {
    let intro = "Orçamento 41 Menus Portugal\n";
    
    let details = "";
    if (packageType === "pizza") {
      details = `Pacote por Pizza: ${pizzaCount} pizzas (Total €${totalCost.toFixed(0)},00)\n`;
    } else {
      details = `Pacote Livre: ${totalGuests} convidados (${adults} Adultos, ${juniors} Crianças 6-12, ${infants} Crianças até 5 anos) (Total €${totalCost.toFixed(0)},00)\n`;
    }

    const text = `${intro}${details}Sinal de Garantia de Reserva (50%): €${deposit.toFixed(0)},00\nRestante no Evento (50%): €${deposit.toFixed(0)},00`;
    navigator.clipboard.writeText(text);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 2500);
  };

  // Static items included premium summary
  const includedBenefits = [
    { label: "Massa artesanal", detail: "Mais leve e crocante" },
    { label: "Equipamento profissional de pedra", detail: "Sem fumo e sem gordura" },
    { label: "Pizza 100% brasileira", detail: "Frescura e seleção brasileira" },
    { label: "Montagem técnica e fatiagem", detail: "Tudo preparado no momento" }
  ];

  return (
    <div className="w-full max-w-5xl mx-auto p-4 sm:p-8 font-sans" id="budget-simulator-root">
      
      {/* Dynamic elegant Italian-Brazilian accent row */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#FD9F23]/10 dark:bg-[#FFDE59]/10 rounded-full border border-[#FD9F23]/20 dark:border-[#FFDE59]/20 text-xs sm:text-sm text-[#C27A13] dark:text-[#FFDE59] font-semibold uppercase tracking-wider mb-6">
          <Sparkles className="w-3.5 h-3.5 text-[#C27A13] dark:text-[#FFDE59]" />
          <span>Fórmula de Cálculo Rápida & Transparente</span>
        </div>
        <h2 className="font-display font-extrabold text-3xl sm:text-[44px] text-theme-main tracking-tight leading-[1.15] uppercase">
          Simulador de Proposta Gourmet
        </h2>
        <p className="text-theme-secondary text-base sm:text-lg font-normal leading-[1.7] max-w-[700px] mx-auto mt-4">
          Sem taxas ocultas ou surpresas. Escolha o seu pacote ideal, defina a volumetria e obtenha os valores no momento.
        </p>
      </div>

      {/* Grid Layout splits simulator page */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        
        {/* Left column: Configuration Panel (Beautiful Paper Style) */}
        <div className="lg:col-span-7 bg-theme-panel p-6 sm:p-8 rounded-3xl border border-theme-main shadow-sm flex flex-col justify-start gap-6 relative overflow-hidden">
          
          {/* Internal diagonal accent label */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-theme-subtle -mr-8 -mt-8 rotate-45 border-b border-theme-main pointer-events-none"></div>
          
          <div className="flex flex-col gap-6">
            <h3 className="text-xs sm:text-sm font-sans font-semibold text-theme-main flex items-center gap-2.5 uppercase tracking-wider border-b border-theme-subtle pb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FD9F23] dark:bg-[#FFDE59]"></span>
              <span>Passo 1: Selecione o Tipo de Serviço</span>
            </h3>

            {/* Toggle Button selector */}
            <div className="grid grid-cols-2 p-1.5 bg-theme-subtle rounded-2xl border border-theme-main relative">
              <button
                id="select-pkg-libre"
                onClick={() => setPackageType("libre")}
                className={`py-3.5 rounded-xl text-xs sm:text-sm font-semibold font-sans transition-all duration-300 uppercase tracking-wider relative z-10 cursor-pointer ${
                  packageType === "libre"
                    ? "bg-[#FFDE59] text-black shadow-md font-bold"
                    : "text-theme-secondary hover:text-theme-main hover:bg-[#E5DCCF]/10"
                }`}
              >
                Consumo Livre
              </button>
              <button
                id="select-pkg-pizza"
                onClick={() => setPackageType("pizza")}
                className={`py-3.5 rounded-xl text-xs sm:text-sm font-semibold font-sans transition-all duration-300 uppercase tracking-wider relative z-10 cursor-pointer ${
                  packageType === "pizza"
                    ? "bg-[#FFDE59] text-black shadow-md font-bold"
                    : "text-theme-secondary hover:text-theme-main hover:bg-[#E5DCCF]/10"
                }`}
              >
                Por Pizza Unidade
              </button>
            </div>

            {/* Dynamic Inputs depending on Selection */}
            <AnimatePresence mode="wait">
              {packageType === "libre" ? (
                <motion.div
                  key="libre-panel"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-6"
                >
                  
                  <div className="bg-[#FD9F23]/10 dark:bg-[#FFDE59]/10 border-l-4 border-l-[#FD9F23] dark:border-l-[#FFDE59] border border-y-[#FD9F23]/20 dark:border-y-[#FFDE59]/20 border-r-[#FD9F23]/20 dark:border-r-[#FFDE59]/20 p-5 rounded-xl text-sm text-theme-main flex gap-3 leading-relaxed">
                    <Info className="w-5.5 h-5.5 text-[#C27A13] dark:text-[#FFDE59] flex-shrink-0 mt-0.5" />
                    <p className="font-sans text-[15.5px] sm:text-[17px] font-normal leading-[1.7]">
                      <strong className="text-[#C27A13] dark:text-[#FFDE59] font-sans font-bold text-xs sm:text-sm tracking-wide uppercase block mb-1">Como atua o Pacote Livre:</strong>
                      Fornecemos rodízio contínuo de pizzas salgadas sem qualquer limitação de fatias por 3 horas. Mínimo regulamentado de 10 adultos pagantes.
                    </p>
                  </div>

                  {/* Guest Counts counters */}
                  <div className="flex flex-col gap-4">
                    <span className="text-xs uppercase tracking-wider text-[#C27A13] dark:text-[#FFDE59] font-bold font-sans">
                      Quantidade de Convidados no Local
                    </span>

                    {/* Counter 1: Adults */}
                    <div className="flex items-center justify-between p-4 bg-theme-panel rounded-2xl border border-theme-main hover:border-[#FD9F23] dark:hover:border-[#FFDE59] hover:shadow-xs transition-all duration-300">
                      <div>
                        <h4 className="text-sm sm:text-base font-bold text-theme-main uppercase tracking-wider">Adultos</h4>
                        <p className="text-xs sm:text-sm text-theme-secondary font-sans mt-0.5">A partir de 13 anos • €22,00 / adulto</p>
                      </div>
                      <div className="flex items-center gap-3.5">
                        <button
                          id="dec-adults"
                          onClick={() => setAdults(prev => Math.max(0, prev - 1))}
                          className="w-10 h-10 rounded-xl border border-theme-main bg-theme-subtle flex items-center justify-center font-bold text-lg text-theme-main hover:bg-[#FD9F23] dark:hover:bg-[#FFDE59] hover:text-black hover:border-[#FD9F23] dark:hover:border-[#FFDE59] active:scale-95 transition-all cursor-pointer shadow-xs"
                        >
                          -
                        </button>
                        <span className="w-8 text-center font-mono font-bold text-lg text-theme-main" id="adult-count">
                          {adults}
                        </span>
                        <button
                          id="inc-adults"
                          onClick={() => setAdults(prev => prev + 1)}
                          className="w-10 h-10 rounded-xl border border-theme-main bg-theme-subtle flex items-center justify-center font-bold text-lg text-theme-main hover:bg-[#FD9F23] dark:hover:bg-[#FFDE59] hover:text-black hover:border-[#FD9F23] dark:hover:border-[#FFDE59] active:scale-95 transition-all cursor-pointer shadow-xs"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Counter 2: Juniors (6 - 12) pays half */}
                    <div className="flex items-center justify-between p-4 bg-theme-panel rounded-2xl border border-theme-main hover:border-[#FD9F23] dark:hover:border-[#FFDE59] hover:shadow-xs transition-all duration-300">
                      <div>
                        <h4 className="text-sm sm:text-base font-bold text-theme-main uppercase tracking-wider">Crianças (6 a 12 Anos)</h4>
                        <p className="text-xs sm:text-sm text-theme-secondary font-sans mt-0.5">Meia-entrada • €11,00 / criança</p>
                      </div>
                      <div className="flex items-center gap-3.5">
                        <button
                          id="dec-juniors"
                          onClick={() => setJuniors(prev => Math.max(0, prev - 1))}
                          className="w-10 h-10 rounded-xl border border-theme-main bg-theme-subtle flex items-center justify-center font-bold text-lg text-theme-main hover:bg-[#FD9F23] dark:hover:bg-[#FFDE59] hover:text-black hover:border-[#FD9F23] dark:hover:border-[#FFDE59] active:scale-95 transition-all cursor-pointer shadow-xs"
                        >
                          -
                        </button>
                        <span className="w-8 text-center font-mono font-bold text-lg text-theme-main" id="junior-count">
                          {juniors}
                        </span>
                        <button
                          id="inc-juniors"
                          onClick={() => setJuniors(prev => prev + 1)}
                          className="w-10 h-10 rounded-xl border border-theme-main bg-theme-subtle flex items-center justify-center font-bold text-lg text-theme-main hover:bg-[#FD9F23] dark:hover:bg-[#FFDE59] hover:text-black hover:border-[#FD9F23] dark:hover:border-[#FFDE59] active:scale-95 transition-all cursor-pointer shadow-xs"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Counter 3: Infants (<=5) completely free */}
                    <div className="flex items-center justify-between p-4 bg-theme-panel rounded-2xl border border-theme-main hover:border-[#FD9F23] dark:hover:border-[#FFDE59] hover:shadow-xs transition-all duration-300">
                      <div>
                        <h4 className="text-sm sm:text-base font-bold text-theme-main uppercase tracking-wider">Crianças até 5 Anos</h4>
                        <p className="text-xs sm:text-sm text-theme-secondary font-sans mt-0.5">Gratuito • €0,00</p>
                      </div>
                      <div className="flex items-center gap-3.5">
                        <button
                          id="dec-infants"
                          onClick={() => setInfants(prev => Math.max(0, prev - 1))}
                          className="w-10 h-10 rounded-xl border border-theme-main bg-theme-subtle flex items-center justify-center font-bold text-lg text-theme-main hover:bg-[#FD9F23] dark:hover:bg-[#FFDE59] hover:text-black hover:border-[#FD9F23] dark:hover:border-[#FFDE59] active:scale-95 transition-all cursor-pointer shadow-xs"
                        >
                          -
                        </button>
                        <span className="w-8 text-center font-mono font-bold text-lg text-theme-main" id="infant-count">
                          {infants}
                        </span>
                        <button
                          id="inc-infants"
                          onClick={() => setInfants(prev => prev + 1)}
                          className="w-10 h-10 rounded-xl border border-theme-main bg-theme-subtle flex items-center justify-center font-bold text-lg text-theme-main hover:bg-[#FD9F23] dark:hover:bg-[#FFDE59] hover:text-black hover:border-[#FD9F23] dark:hover:border-[#FFDE59] active:scale-95 transition-all cursor-pointer shadow-xs"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {totalGuests < MIN_GUESTS_LIBRE && (
                    <motion.div 
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="bg-[#FD9F23]/10 border border-[#FD9F23]/25 p-4 rounded-xl text-theme-main text-xs sm:text-sm flex gap-3 font-sans" 
                      id="libre-guest-warning"
                    >
                      <AlertTriangle className="w-5 h-5 text-[#FD9F23] flex-shrink-0" />
                      <p>
                        <span className="font-sans font-bold text-[#FD9F23] text-xs uppercase block tracking-wide mb-0.5">Mínimo de Convidados:</span>
                        O Pacote Livre é desenhado para o mínimo de {MIN_GUESTS_LIBRE} convidados nas regras oficiais (atualmente selecionou {totalGuests}). A compensação automática aplicará a base de cálculo sobre a taxa de mínimo regulado.
                      </p>
                    </motion.div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="pizza-panel"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-6"
                >
                  
                  <div className="bg-[#FD9F23]/10 dark:bg-[#FFDE59]/10 border-l-4 border-l-[#FD9F23] dark:border-l-[#FFDE59] border border-y-[#FD9F23]/20 dark:border-y-[#FFDE59]/20 border-r-[#FD9F23]/20 dark:border-r-[#FFDE59]/20 p-5 rounded-xl text-sm text-theme-main flex gap-3 leading-relaxed">
                    <Info className="w-5.5 h-5.5 text-[#C27A13] dark:text-[#FFDE59] flex-shrink-0 mt-0.5" />
                    <p className="font-sans text-[15.5px] sm:text-[17px] font-normal leading-[1.7]">
                      <strong className="text-[#C27A13] dark:text-[#FFDE59] font-sans font-bold text-xs sm:text-sm tracking-wide uppercase block mb-1">Como atua o Pacote por Pizza:</strong>
                      Escolha exatamente a quantia total que você e os seus convidados desejam. Pizza brasileira esticada e assada na hora, no valor absoluto de €20 por unidade. Recomendado mínimo de 15 pizzas.
                    </p>
                  </div>

                  {/* Slider for Pizza Count */}
                  <div className="flex flex-col gap-5">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                      <span className="text-xs sm:text-sm font-sans uppercase tracking-wider text-[#C27A13] dark:text-[#FFDE59] font-semibold">
                        Defina a Quantidade de Pizzas:
                      </span>
                      <span className="font-display font-bold text-2xl text-[#141416] bg-[#FAF8F5] border-2 border-[#141416] px-5 py-2.5 rounded-xl shadow-[0_10px_20px_-5px_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.9)] border-b-[5px] border-b-[#141416] tracking-wider transition-all duration-200 self-start sm:self-auto">
                        {pizzaCount} Pizzas (Total)
                      </span>
                    </div>

                    <div className="relative mt-2 px-1">
                      <input
                        id="pizza-range-slider"
                        type="range"
                        min="10"
                        max="80"
                        step="1"
                        value={pizzaCount}
                        onChange={(e) => setPizzaCount(parseInt(e.target.value))}
                        className="w-full h-2.5 bg-theme-subtle rounded-lg appearance-none cursor-pointer accent-[#FD9F23] dark:accent-[#FFDE59] border-0"
                      />
                      <div className="absolute top-1/2 -translate-y-1/2 left-[6.6%] w-2 h-2 rounded-full bg-theme-panel border border-[#FD9F23] dark:border-[#FFDE59] pointer-events-none"></div>
                    </div>

                    <div className="flex justify-between text-xs text-theme-secondary font-mono font-bold">
                      <span>Mínimo Recomendável: 15</span>
                      <span>Capacidade Fornos: 80+</span>
                    </div>

                    {pizzaCount < MIN_PIZZAS && (
                      <motion.div 
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-[#FD9F23]/10 border border-[#FD9F23]/25 p-4 rounded-xl text-theme-main text-xs sm:text-sm flex gap-3 font-sans" 
                        id="pizza-min-warning"
                      >
                        <AlertTriangle className="w-5 h-5 text-[#FD9F23] flex-shrink-0" />
                        <p>
                          <span className="font-sans font-bold text-[#FD9F23] text-xs uppercase block tracking-wide mb-0.5">Aviso de Quantidade Mínima:</span>
                          A proposta técnica de logística da 41 Menus orienta para o mínimo de {MIN_PIZZAS} pizzas por montagem de forno. O simulador reestruturará o valor total para cobrir o mínimo exigido.
                        </p>
                      </motion.div>
                    )}
                  </div>

                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Premium Outdoor Catering Visual Banner */}
          <div className="relative rounded-2xl overflow-hidden border border-theme-main/60 shadow-xs mt-3 group">
            <img 
              src="/eventosite.png"
              alt="Serviço Premium 41 Menus"
              className="w-full h-auto block group-hover:scale-[1.02] duration-700 transition-transform"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Premium Value-Added Checkmarks Grid */}
          <div className="mt-6 pt-6 border-t border-theme-main flex flex-col gap-4">
            <span className="text-xs uppercase tracking-wider text-[#C27A13] dark:text-[#FFDE59] font-semibold font-sans">
              Incluso em todas as simulações
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {includedBenefits.map((b, i) => (
                <div key={i} className="flex gap-2.5 items-start bg-theme-subtle/80 p-3 rounded-xl border border-theme-main/50">
                  <div className="w-5.5 h-5.5 rounded-md bg-[#FD9F23]/10 dark:bg-[#FFDE59]/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-[#C27A13] dark:text-[#FFDE59] stroke-[3.5]" />
                  </div>
                  <div>
                    <span className="text-sm font-bold text-theme-main block leading-tight">{b.label}</span>
                    <span className="text-xs text-theme-secondary font-sans">{b.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Calculated Price breakdown details */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          
          {/* Main proposal layout shaped as a luxury physical service ticket or classic bill invitation card */}
          <div className="bg-theme-panel border border-theme-main rounded-3xl shadow-md relative overflow-hidden flex flex-col justify-between h-full border-b-[6px] border-b-[#FFDE59] transition-colors duration-300">
            
            {/* Elegant classic paper texture watermark and gold ribbon */}
            <div className="absolute top-0 left-0 right-0 h-1.5 flex">
              <span className="w-1/3 h-full bg-[#FFDE59]"></span>
              <span className="w-1/3 h-full bg-[#FD9F23]"></span>
              <span className="w-1/3 h-full bg-[#000000]"></span>
            </div>
            
            {/* Dynamic vintage stamp wrapper */}
            <div className="p-6 sm:p-8 flex flex-col gap-5">
              
              {/* Header block of the ticket */}
              <div className="flex justify-between items-start pt-2">
                <div className="flex flex-col">
                  <span className="text-[11px] font-sans tracking-wider font-semibold text-[#C27A13] dark:text-[#FFDE59] uppercase">
                    PROPOSTA GASTRONÓMICA
                  </span>
                  <span className="text-xs font-sans text-theme-secondary font-medium mt-1">
                    Orçamento #41M-{(totalCost * 2.5 + 410).toFixed(0)}
                  </span>
                </div>
                
                {/* Visual Official seal icon */}
                <div className="w-10 h-10 rounded-full border border-dashed border-[#FD9F23]/40 dark:border-[#FFDE59]/40 flex items-center justify-center shrink-0 bg-[#FD9F23]/5 dark:bg-[#FFDE59]/5 flex-col">
                  <Award className="w-5 h-5 text-[#C27A13] dark:text-[#FFDE59]" />
                </div>
              </div>

              <div className="h-px bg-gradient-to-r from-transparent via-theme-main/20 to-transparent my-1"></div>

              {/* Real large dynamic cost figure */}
              <div className="bg-[#FAF8F5] border-2 border-[#141416] rounded-2xl py-6 px-4 text-center relative overflow-hidden shadow-[0_15px_30px_-10px_rgba(0,0,0,0.25),inset_0_1px_3px_rgba(255,255,255,0.9)] border-b-[5px] border-b-[#141416]">
                <span className="text-[#5C5A55] text-xs uppercase tracking-widest font-mono font-bold block mb-1">
                  Cálculo de Orçamento Estimado
                </span>
                
                <div className="flex items-baseline justify-center gap-0.5 mt-2.5">
                  <span className="text-3xl font-display text-[#141416] font-extrabold mr-1.5 drop-shadow-[0_2px_4px_rgba(20,20,22,0.15)]">€</span>
                  <motion.span 
                    key={totalCost}
                    initial={{ scale: 0.9, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-6xl sm:text-7xl font-display font-bold text-[#141416] tracking-wider drop-shadow-[0_4px_8px_rgba(20,20,22,0.25)]"
                    id="budget-total-cost"
                  >
                    {totalCost.toFixed(0)}
                  </motion.span>
                  <span className="text-xl text-[#141416] font-mono font-extrabold drop-shadow-[0_2px_4px_rgba(20,20,22,0.15)]">,00</span>
                </div>
              </div>

              {/* Dotted invoice divider depicting a physical coupon tear-off ticket line */}
              <div className="relative flex items-center justify-between my-2">
                <div className="absolute -left-[33px] w-4 h-8 bg-theme-primary border-r border-theme-main rounded-r-full pointer-events-none z-10"></div>
                <hr className="w-full border-dashed border-t-2 border-theme-main my-1" />
                <div className="absolute -right-[33px] w-4 h-8 bg-theme-primary border-l border-theme-main rounded-l-full pointer-events-none z-10"></div>
              </div>

              {/* Signal booking details block */}
              <div className="grid grid-cols-2 gap-4 py-1 font-sans">
                <div className="bg-theme-panel p-3.5 rounded-xl border border-theme-main text-center shadow-2xs hover:shadow-xs transition-shadow">
                  <span className="text-xs font-sans uppercase text-[#C27A13] dark:text-[#FFDE59] block font-semibold leading-tight">
                    Sinal de Reserva (50%)
                  </span>
                  <span className="text-base sm:text-lg font-bold text-theme-main mt-2 block" id="budget-signal-cost">
                    €{deposit.toFixed(0)},00
                  </span>
                  <span className="text-xs text-[#C27A13] dark:text-[#FD9F23] font-sans font-medium mt-1.5 block">
                    Para garantir a data
                  </span>
                </div>

                <div className="bg-theme-panel p-3.5 rounded-xl border border-theme-main text-center shadow-2xs hover:shadow-xs transition-shadow">
                  <span className="text-xs font-sans uppercase text-[#C27A13] dark:text-[#FFDE59] block font-semibold leading-tight">
                    Finalização (50%)
                  </span>
                  <span className="text-base sm:text-lg font-bold text-theme-main mt-2 block">
                    €{deposit.toFixed(0)},00
                  </span>
                  <span className="text-xs text-theme-secondary font-sans font-medium mt-1.5 block">
                    Pago ao responsável local
                  </span>
                </div>
              </div>

              {/* Detailed specs table */}
              <div className="flex flex-col gap-2.5 pt-2 font-sans">
                <span className="text-xs font-sans uppercase text-[#C27A13] dark:text-[#FFDE59] font-semibold block mb-1">
                  Detalhamento dos Serviços Estimados:
                </span>
                
                {/* Static base row */}
                <div className="flex items-center justify-between text-sm text-theme-secondary py-1.5 border-b border-theme-main/50">
                  <span className="font-sans font-medium">Logística e Forno de Pedra Refratária</span>
                  <span className="font-sans text-xs bg-[#FD9F23]/10 dark:bg-[#FFDE59]/10 text-[#C27A13] dark:text-[#FFDE59] font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    3 Horas Inclusas
                  </span>
                </div>

                {/* Sub-rows depending on context */}
                {packageType === "libre" ? (
                  <div className="flex flex-col gap-2 text-sm">
                    <div className="flex items-center justify-between text-theme-secondary py-1">
                      <span>Adultos ({adults} adultos a €22)</span>
                      <span className="font-sans font-bold text-theme-main">€{adults * ADULT_FREE_PRICE},00</span>
                    </div>
                    {juniors > 0 && (
                      <div className="flex items-center justify-between text-theme-secondary py-1">
                        <span>Crianças 6 a 12 anos ({juniors} a €11)</span>
                        <span className="font-sans font-bold text-theme-main">€{juniors * JUNIOR_FREE_PRICE},00</span>
                      </div>
                    )}
                    {infants > 0 && (
                      <div className="flex items-center justify-between text-[#C27A13] dark:text-[#FFDE59] bg-[#FD9F23]/10 dark:bg-[#FFDE59]/10 px-2.5 py-1.5 rounded-lg border border-[#FD9F23]/10 dark:border-[#FFDE59]/10">
                        <span>Crianças até 5 anos ({infants} {infants === 1 ? "criança" : "crianças"})</span>
                        <span className="font-sans font-bold uppercase tracking-wider text-[10px] bg-[#FFDE59] text-black px-1.5 py-0.5 rounded">Gratuito</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center justify-between text-sm text-theme-secondary py-1">
                    <span>Pizzas Cozidas ({pizzaCount} a €20/uni)</span>
                    <span className="font-sans font-bold text-[#141416] dark:text-[#FAF8F5]">€{pizzaCount * PIZZA_PRICE},00</span>
                  </div>
                )}

                {/* Static complimentary note */}
                <div className="flex items-center justify-between text-sm text-theme-secondary py-1.5 border-t border-theme-main/50">
                  <span className="font-sans font-medium">Equipa, Insumos e Forno de Pedra</span>
                  <span className="text-[#C27A13] dark:text-[#FFDE59] font-sans font-semibold uppercase text-xs tracking-wider">
                    Sem Custos Extras
                  </span>
                </div>
              </div>

            </div>

            {/* Quick Action bar with beautiful visual weight alignment */}
            <div className="p-6 sm:p-8 bg-theme-subtle border-t border-theme-main flex flex-col gap-3.5">
              
              <motion.a
                id="cta-whatsapp-bridge"
                href={getWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[#FFDE59] hover:bg-[#EBC73A] text-black font-semibold text-base py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2.5 shadow-md hover:shadow-lg uppercase tracking-wider font-sans cursor-pointer border border-[#FFDE59]/20"
              >
                <MessageSquare className="w-4.5 h-4.5 fill-black stroke-none" />
                <span>Confirmar Reserva via WhatsApp</span>
              </motion.a>

              <div className="grid grid-cols-2 gap-3 font-sans">
                <button
                  id="btn-copy-simulation"
                  onClick={handleCopy}
                  className="bg-theme-panel border border-theme-main hover:border-[#C27A13] dark:hover:border-[#FFDE59] hover:text-[#C27A13] dark:hover:text-[#FFDE59] text-theme-main py-3 px-4 rounded-xl text-xs font-semibold transition-all shadow-2xs hover:shadow-xs cursor-pointer text-center uppercase tracking-wider"
                >
                  {showConfetti ? "✓ Copiado!" : "Copiar Resumo"}
                </button>
                <button
                  id="btn-rules-reset"
                  onClick={() => {
                    setAdults(12);
                    setJuniors(2);
                    setInfants(1);
                    setPizzaCount(15);
                  }}
                  className="text-theme-secondary hover:text-theme-main hover:underline py-3 px-4 text-xs font-semibold cursor-pointer uppercase tracking-wider text-center"
                >
                  Resetar Valores
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* High-contrast horizontal card below the simulator */}
      <div className="mt-8 bg-[#141416] text-white p-6 sm:p-8 rounded-3xl border border-[#FFDE59]/20 shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden flex flex-col md:flex-row items-center md:items-start gap-6">
        <div className="absolute top-0 left-0 w-2 h-full bg-[#FD9F23]"></div>
        
        <div className="bg-[#FD9F23]/10 p-4 rounded-2xl shrink-0 border border-[#FD9F23]/20 flex items-center justify-center self-center md:self-start">
          <CalendarDays className="w-8 h-8 text-[#FFDE59]" />
        </div>
        
        <div className="flex-1 flex flex-col gap-3 text-center md:text-left">
          <h4 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight leading-[1.2] uppercase">
            Garantia de Confirmação da data
          </h4>
          <p className="text-white/90 font-sans leading-[1.7] text-sm sm:text-base font-normal" style={{ textAlign: "justify" }}>
            As datas são restritas e confirmadas estritamente após a verificação de sinal orçado equivalente a <strong className="text-[#FFDE59] font-semibold">50% do total da Proposta</strong>. Os pagamentos são operáveis via MBWAY ou numerário.
          </p>
          <p className="text-white/80 font-sans leading-[1.7] text-xs sm:text-sm font-normal mt-1 pt-3 border-t border-white/10" style={{ textAlign: "justify" }}>
            ⚠️ <strong className="text-[#FFDE59] font-semibold">Nota Importante:</strong> Por trabalharmos sob o regime de <strong className="text-white font-semibold">pacote fechado</strong> com exclusividade de agenda e programação antecipada de insumos frescos, <strong className="text-white font-semibold">não realizamos reembolsos ou reduções proporcionais de valores</strong>, independentemente da quantidade final de convidados presentes. Agradecemos a sua compreensão.
          </p>
        </div>
      </div>

    </div>
  );
}
