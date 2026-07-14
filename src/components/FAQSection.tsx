import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, HelpCircle, Sparkles, MessageSquare, Flame, ShieldCheck } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
  category: "service" | "logistics" | "payment";
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"all" | "service" | "logistics" | "payment">("all");

  const faqs: FAQItem[] = [
    {
      category: "service",
      question: "Quais são as diferenças e regras dos vossos pacotes?",
      answer: "Oferecemos dois formatos principais: 1. Pacote por Pizza (mínimo de 15 pizzas), onde paga um preço fixo de €20 por cada pizza planeada e assada. 2. Pacote Consumo Livre (€22 por adulto, mínimo de 10 adultos pagantes), onde todos os convidados desfrutam continuamente das pizzas por 3 horas. Crianças de 6 a 12 anos pagam meia (€11) e até 5 anos têm consumo gratuito."
    },
    {
      category: "logistics",
      question: "Quais regiões vocês atendem?",
      answer: "Atendemos com exclusividade toda a margem Sul de Portugal (Almada, Seixal, Barreiro, Setúbal, Moita, Montijo, Palmela, Sesimbra, etc.). Dependendo da localização exata do evento, poderá ser cobrada uma taxa logística de deslocação sob consulta rápida no WhatsApp."
    },
    {
      category: "service",
      question: "O forno elétrico de pedra profissional solta fumo dentro do espaço?",
      answer: "Não! Nosso forno elétrico de alta tecnologia é equipado com pedra refratária de alta performance e opera a quase 400°C. Ele assa as pizzas perfeitamente sem gerar fumo, odores pesados ou cinzas, sendo totalmente seguro para varandas, apartamentos, terraços, salas fechadas ou jardins."
    },
    {
      category: "logistics",
      question: "Vocês trazem pratos, copos ou talheres e bebidas?",
      answer: "Como focamos em servir a autêntica pizza de rodízio brasileira em regime informal (auto-serviço gourmet), os convidados recolhem as fatias quentes diretamente na nossa bancada de corte (tábuas de madeira). Nós fornecemos guardanapos de papel de alta qualidade. Copos, pratos, bebidas e talheres de louça devem ser providenciados pelo anfitrião."
    },
    {
      category: "payment",
      question: "Como funciona a garantia de agendamento e o pagamento?",
      answer: "A sua data de agendamento é confirmada estritamente mediante a liquidação de um sinal correspondente a 50% da simulação orçamental. Os 50% remanescentes são liquidados diretamente ao responsável do evento no local no término do evento. Os pagamentos são operáveis via MBWAY, numerário líquido ou transferência bancária imediata."
    },
    {
      category: "logistics",
      question: "De quanto tempo vocês necessitam para a montagem e preparação?",
      answer: "A nossa equipa chega ao local aproximadamente 1 hora antes do início do buffet selecionado. Esse tempo prévio serve para montagem cuidadosa da bancada, porcionamento fresco dos ingredientes e aquecimento da pedra refratária até a temperatura ideal de cozedura. Esta hora preparatória não tem qualquer custo extra!"
    },
    {
      category: "service",
      question: "O que acontece se chover ou houver mau tempo no dia?",
      answer: "Toda a nossa estrutura portátil é compacta e modular. Em caso de mau tempo ou chuva, basta dispor de um pequeno espaço coberto (como varanda abrigada, garagem ou mesmo uma bancada de cozinha) com acesso fácil a uma tomada de 220V convencional."
    },
    {
      category: "service",
      question: "Quais sabores de pizza estão inclusos?",
      answer: "Nosso menu conta com um catálogo variado de pizzas artesanais brasileiras (incluindo as clássicas de queijo, calabresa tradicional, frango com catupiry, margherita, milho com bacon e várias especialidades incríveis 100% brasileiras!). Na simulação podemos ajustar o pacote ideal para as suas preferências de sabores."
    }
  ];

  const filteredFaqs = activeTab === "all" ? faqs : faqs.filter(f => f.category === activeTab);

  return (
    <div className="w-full max-w-5xl mx-auto py-16 px-4 sm:px-8 border-t border-theme-main scroll-mt-24" id="faq-section">
      
      {/* FAQ Title header */}
      <div className="text-center max-w-[700px] mx-auto flex flex-col items-center gap-4 mb-12">
        <span className="text-xs sm:text-sm uppercase text-[#C27A13] dark:text-[#FFDE59] font-sans font-semibold tracking-wider bg-[#FD9F23]/10 dark:bg-[#FFDE59]/10 border border-[#FD9F23]/20 dark:border-[#FFDE59]/20 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#C27A13] dark:text-[#FFDE59]" />
          Dúvidas Frequentes • FAQ
        </span>
        <h3 className="font-display font-extrabold text-3xl sm:text-[44px] text-theme-main tracking-tight leading-[1.15] uppercase">
          Perguntas Recorrentes dos nossos Clientes
        </h3>
        <p className="text-theme-secondary text-base sm:text-lg font-normal leading-[1.7] mt-4">
          Tem dúvidas sobre o buffet, logística ou pagamentos? Respondemos de forma clara e transparente para que o seu planeamento seja perfeito.
        </p>
      </div>

      {/* Tabs navigation for categories */}
      <div className="flex flex-wrap justify-center gap-2 mb-10 max-w-lg mx-auto bg-theme-subtle p-1.5 rounded-xl border border-theme-main font-sans">
        <button
          onClick={() => setActiveTab("all")}
          className={`flex-1 text-xs px-4 py-2.5 rounded-lg transition-all uppercase tracking-wider cursor-pointer ${
            activeTab === "all"
              ? "bg-[#FFDE59] text-black shadow-sm font-semibold"
              : "text-theme-secondary hover:text-theme-main"
          }`}
        >
          Todos
        </button>
        <button
          onClick={() => setActiveTab("service")}
          className={`text-xs font-semibold px-4 py-2.5 rounded-lg transition-all uppercase tracking-wider cursor-pointer ${
            activeTab === "service"
              ? "bg-[#FFDE59] text-black shadow-sm"
              : "text-theme-secondary hover:text-theme-main"
          }`}
        >
          Serviço
        </button>
        <button
          onClick={() => setActiveTab("logistics")}
          className={`text-xs font-semibold px-4 py-2.5 rounded-lg transition-all uppercase tracking-wider cursor-pointer ${
            activeTab === "logistics"
              ? "bg-[#FFDE59] text-black shadow-sm"
              : "text-theme-secondary hover:text-theme-main"
          }`}
        >
          Logística
        </button>
        <button
          onClick={() => setActiveTab("payment")}
          className={`text-xs font-semibold px-4 py-2.5 rounded-lg transition-all uppercase tracking-wider cursor-pointer ${
            activeTab === "payment"
              ? "bg-[#FFDE59] text-black shadow-sm"
              : "text-theme-secondary hover:text-theme-main"
          }`}
        >
          Reserva
        </button>
      </div>

      {/* Accordion List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredFaqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className={`border border-theme-main rounded-2xl overflow-hidden transition-all duration-300 ${
                isOpen 
                  ? "bg-theme-panel shadow-md border-t-4 border-t-[#FD9F23] dark:border-t-[#FFDE59]" 
                  : "bg-theme-panel/80 hover:bg-theme-panel shadow-2xs"
              }`}
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full px-6 py-5 flex justify-between items-center text-left text-theme-main cursor-pointer gap-4"
              >
                <div className="flex items-center gap-3">
                  <HelpCircle className={`w-5.5 h-5.5 shrink-0 ${isOpen ? "text-[#C27A13] dark:text-[#FFDE59]" : "text-[#FD9F23]"}`} />
                  <span className="font-sans font-bold text-base sm:text-lg tracking-tight leading-snug">
                    {faq.question}
                  </span>
                </div>
                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="shrink-0"
                >
                  <ChevronDown className="w-4 h-4 text-theme-secondary" />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 pt-1 text-sm sm:text-base leading-[1.7] text-theme-secondary font-sans border-t border-theme-main/30 bg-theme-subtle/30">
                      <p className="whitespace-pre-line font-normal">
                        {faq.answer}
                      </p>
                      
                      <div className="mt-4 pt-4 border-t border-theme-main/20 flex items-center justify-between">
                        <span className="text-[10px] uppercase tracking-wider font-sans bg-[#FD9F23]/15 dark:bg-[#FFDE59]/15 text-[#C27A13] dark:text-[#FFDE59] px-2.5 py-1 rounded-full font-semibold">
                          Categoria: {faq.category === "service" ? "Serviço Gourmet" : faq.category === "logistics" ? "Logística / Local" : "Reserva & Valores"}
                        </span>
                        
                        <a 
                          href="https://wa.me/351938360931" 
                          target="_blank" 
                          rel="noreferrer"
                          className="flex items-center gap-1.5 text-xs font-sans font-semibold text-[#C27A13] dark:text-[#FFDE59] hover:underline uppercase"
                        >
                          <MessageSquare className="w-3.5 h-3.5 fill-current" />
                          <span>Falar sobre isso</span>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Bottom call to action */}
      <div className="mt-16 bg-theme-subtle p-6 rounded-2xl border border-theme-main text-center flex flex-col sm:flex-row items-center justify-between gap-6 font-sans">
        <div className="text-left">
          <h4 className="font-sans font-bold text-sm uppercase text-theme-main tracking-wider mb-1 flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-[#FD9F23]" />
            Ainda tem alguma dúvida técnica?
          </h4>
          <p className="text-sm text-theme-secondary font-normal">
            Nossa equipe de atendimento está ativa de segunda a domingo para sanar questionamentos em minutos.
          </p>
        </div>
        
        <a
          href="https://wa.me/351938360931"
          target="_blank"
          rel="noreferrer"
          className="bg-[#FFDE59] hover:bg-[#EBC73A] text-black py-3.5 px-6 rounded-xl text-sm sm:text-base font-semibold transition-all shadow-md hover:shadow-lg uppercase tracking-wider font-sans whitespace-nowrap flex items-center gap-2 border border-[#FFDE59]/20"
        >
          <MessageSquare className="w-4 h-4 fill-black stroke-none" />
          <span>Falar Conosco</span>
        </a>
      </div>

    </div>
  );
}
