import { ProposalPage } from "./types";

export const brandPalette = {
  black: "#0D0D0D",
  white: "#FFFFFF",
  orangeGold: "#F2C94C", // Yellowish orange from logo
  grayDark: "#1C1C1E", // Neutro escuro premium
  grayLight: "#F2F2F7", // Neutro claro de apoio
  grayBorder: "#2C2C2E", // Linhas finas
  accentRed: "#E23E3E", // Toque gastronômico sutil
};

export const proposalPages: ProposalPage[] = [
  {
    id: 1,
    title: "Pizza em Casa",
    subtitle: "A Experiência Gastronômica no seu Evento",
    sectionType: "home",
    originalText: [
      "TRANSFORME SUA FESTA EM UM MOMENTO INESQUECÍVEL COM PIZZAS DE QUALIDADE.",
      "REÚNA SEUS AMIGOS E FAMILIARES PARA UM DIA REPLETO DE ALEGRIA E SABORES.",
      "FAÇA DESTE EVENTO UM MARCO NA MEMÓRIA DE TODOS!"
    ],
    figmaSpec: {
      layoutDescription: "Capa minimalista, limpa e com forte impacto de marca premium. Substitui o fundo vermelho texturizado por um preto profundo de contraste infinito, remetendo a uma pizzaria artisanal à noite.",
      elementDistribution: "Centralização elegante da logo '41 Menus' no terço superior. Título em caixa alta, tipografia display e serifada de luxo com cor dourada. Mensagem de impacto distribuída ao centro com espaçamento generoso de 1.8x, circundada por fotos em altíssima definição com fundo transparente ou ambientadas de forma flutuante super sutil (efeito parallax).",
      titleSpecs: "Fonte 'Outfit' ou 'Cinzel' em tamanho 48px, peso Bold (700) na cor Branca, seguido de um subtítulo em 24px com Amarelo Dourado da Logo (#F2C94C).",
      suggestedImages: [
        "Pizza artesanal napolitana saindo do forno a lenha, com queijo derretido e manjericão fresco, em altíssima qualidade.",
        "Massa de pizza sendo esticada delicadamente por mãos de um pizzaiolo em bancada de mármore escura com farinha salpicada."
      ],
      suggestedIcons: ["Ícone minimalista de fatia de pizza geométrica em traços dourados", "Estrelas de qualidade premium"],
      colorsAndHighlights: "Fundo Preto Carbono (#0D0D0D), texto principal em Branco Puro (#FFFFFF) e realce de botões e destaques em Dourado Sutil (#F2C94C).",
      visualHierarchy: "O elemento principal deve ser a Logo da 41 Menus no topo, seguida pela frase de impacto em tamanho display, criando um ponto focal instantâneo. Imagens de apoio nas extremidades para emoldurar o texto sem gerar poluição visual.",
      canvaFigmaSteps: [
        "Crie um frame de 1920x1080px (Apresentação 16:9) com fundo preto sólido #0D0D0D.",
        "Importe a logo da 41 Menus em formato PNG de alta resolução e posicione centralizada no terço superior.",
        "Adicione uma caixa de texto usando a fonte Outfit (700) com tamanho 52px para o título principal 'PIZZA EM CASA'.",
        "Insira o corpo de texto centralizado logo abaixo, com fonte Inter (400), tamanho 20px, cor #CCCCCC, e espaçamento entre linhas (line-height) ajustado para 1.6.",
        "Posicione uma foto circular recortada de pizza artesanal gourmet levemente deslocada na margem inferior direita, aplicando blur sutil no fundo para profundidade de campo cinematográfica."
      ]
    }
  },
  {
    id: 2,
    title: "Estrutura Portátil",
    subtitle: "Tradição e Praticidade Sem Complicação",
    sectionType: "structure",
    originalText: [
      "DISPONHO DE UMA ESTRUTURA PORTÁTIL COM FORNO ELÉTRICO, TRAZENDO TRADIÇÃO DA PIZZA BRASILEIRA ATÉ O CORAÇÃO DO SEU EVENTO, SEM BAGUNÇA E SEM ESTRESSE!",
      "NOSSO SERVIÇO É TOTALMENTE ARTESANAL, PREPARADO NA HORA, GARANTINDO FRESCOR E SABOR IRRESISTÍVEIS."
    ],
    highlights: ["DURAÇÃO DO EVENTO 3H"],
    figmaSpec: {
      layoutDescription: "Layout dividido em duas colunas assimétricas (estilo editorial de revista de luxo). A coluna esquerda apresenta a proposta técnica e o diferencial do forno portátil com tipografia refinada. A coluna direita ostenta um close-up nítido do forno gourmet em ação.",
      elementDistribution: "Painel esquerdo com 55% de largura focado na narrativa de conveniência e artesanato. Painel direito com 45% com imagem ambientada. No canto superior direito, um selo destacado dourado indica '3 Horas de Evento' como uma medalha de compromisso.",
      titleSpecs: "Título 'ESTRUTURA' em fonte 'Outfit' Bold, 36px, cor Branca. Destaque de Tempo em 18px Bold dentro de um badge de cantos arredondados.",
      suggestedImages: [
        "Forno elétrico de pizza profissional de alta temperatura (estilo pedra refratária de bancada), brilhando sutilmente na escuridão.",
        "Mãos artesanais montando uma pizza com tomates frescos."
      ],
      suggestedIcons: ["Forno elétrico minimalista", "Relógio de precisão", "Mãos de pizzaiolo"],
      colorsAndHighlights: "Contraste entre Preto e Cinza Grafite, com o selo dourado #F2C94C agindo como ponto de calor na página.",
      visualHierarchy: "O olhar do leitor deve viajar do título 'Estrutura' para o texto que garante 'zero bagunça e zero estresse', e então fixar no selo de tempo de serviço.",
      canvaFigmaSteps: [
        "Defina a grade de duas colunas, com margens de 80px nas laterais.",
        "Crie um card escuro #1C1C1E na lateral esquerda com cantos arredondados (border-radius: 16px).",
        "Insira o texto original organizando-o com listas de marcadores luxuosos (pequenos hexágonos ou círculos dourados).",
        "No painel direito, insira a foto de alta qualidade cortada em formato retangular vertical com cantos arredondados.",
        "Adicione o badge de 'DURAÇÃO DO EVENTO 3H' flutuando no canto superior direito do card, usando fundo dourado com texto preto sólido para máximo contraste."
      ]
    }
  },
  {
    id: 3,
    title: "Logística do Evento",
    subtitle: "O Que Levamos e O Que Precisamos",
    sectionType: "logistics",
    originalText: [
      "O QUE LEVAMOS: PIZZAIOLA - INGREDIENTES - EQUIPAMENTOS - FORNO.",
      "O QUE PRECISAMOS: ESPAÇO PARA A MONTAGEM DA MESA E DISTRIBUIÇÃO DOS INGREDIENTES E CORTES DAS PIZZAS. TOMADA."
    ],
    highlights: ["DURAÇÃO DO EVENTO 3H"],
    figmaSpec: {
      layoutDescription: "Layout limpo baseado no conceito de Cards Split (Comparação Lado a Lado). Duas caixas flutuantes simétricas sobre um fundo neutro oferecem leitura instantânea das responsabilidades.",
      elementDistribution: "Dois grandes blocos horizontais ou duas colunas emparelhadas de 500px, separando claramente o que a marca fornece do que o contratante necessita ceder no local. Isso reduz a fricção pré-evento de forma profissional.",
      titleSpecs: "Títulos dos cards em 28px, semi-bold, um nas cores da logo (dourado) e outro em branco para estabelecer as duas forças (Entrada e Necessidade).",
      suggestedImages: [
        "Ingredientes premium organizados simetricamente estilo 'knolling' (tomates, manjericão, azeite, farinha e queijo dispostos milimetricamente).",
        "Tomada elétrica padrão padrão europeu estilizada de forma minimalista ou plano de bancada de corte."
      ],
      suggestedIcons: ["Chef de cozinha / Pizzaiola", "Ingredientes gourmet", "Tomada elétrica / Watts", "Mesa de montagem / Grid"],
      colorsAndHighlights: "Card 1 (O Que Levamos) em cinza escuro #1C1C1E com borda dourada fina de 1px. Card 2 (O Que Precisamos) em cinza escuro com borda branca ultra sutil para menos peso visual.",
      visualHierarchy: "A simetria convida à leitura comparativa. A coluna de entrega é ligeiramente mais colorida ou chamativa, pois valoriza a entrega da marca.",
      canvaFigmaSteps: [
        "Crie dois cards idênticos de 560px de largura com 400px de altura.",
        "Aplique fundo #1C1C1E e arredondamento de 24px em ambos.",
        "Insira ícones minimalistas redondos de 64px no topo de cada card.",
        "No card esquerdo (Leitura: Nós Levamos), coloque borda de 1.5px usando a cor amarela/dourada #F2C94C.",
        "Formate os itens com espaçamento vertical de 16px, usando fonte Inter com 18px de altura de linhas."
      ]
    }
  },
  {
    id: 4,
    title: "Diferenciais Premium",
    subtitle: "Por que escolher a 41 Menus?",
    sectionType: "benefits",
    originalText: [
      "INFRAESTRUTURA PORTÁTIL E EFICIENTE. LEVAMOS TUDO ATÉ O LOCAL, ELIMINANDO PREOCUPAÇÕES COM ESPAÇO OU INSTALAÇÕES.",
      "PREPARO NA HORA: PIZZAS QUENTINHAS, DIRETO DO FORNO PARA A MESA.",
      "VARIEDADE DE SABORES: OPÇÕES TRADICIONAIS BRASILEIRAS QUE AGRADAM ADULTOS E CRIANÇAS.",
      "PERSONALIZAÇÃO: ESCOLHA ENTRE PACOTE POR PIZZA OU PACOTE LIVRE, ADAPTANDO À SUA CELEBRAÇÃO."
    ],
    figmaSpec: {
      layoutDescription: "Layout em Grid de Quadrantes (Bento Grid) moderno, lembrando a interface de produtos do ecossistema Apple. Cada diferencial ocupa um nicho quadrado com fundo escuro e microdetalhes dourados.",
      elementDistribution: "Quatro caixas retangulares dispostas em grade 2x2. Cada bento card possui um título curto em destaque, um breve parágrafo descritivo de alta legibilidade, e um ícone linear estilizado em ouro.",
      titleSpecs: "Subtítulos internos em 22px, fonte Outfit Medium, cor Branca. Texto corrido em 15px com excelente contraste.",
      suggestedImages: [
        "Fatia de pizza com queijo esticando ao ser levantada.",
        "Forno portátil emitindo um brilho aconchegante em uma varanda gourmet bem iluminada."
      ],
      suggestedIcons: ["Mala de viagem / Portabilidade", "Forno quente / Chamas", "Prato gastronômico / Sabores variados", "Engrenagem / Opções personalizáveis"],
      colorsAndHighlights: "Destaque dourado apenas nos ícones estruturais. O fundo cinza antracite dá unidade e sofisticação.",
      visualHierarchy: "Os bento cards têm pesos visuais semelhantes, mas o de 'Preparo na Hora' e 'Infraestrutura' podem ganhar maior destaque de hover ou borda acentuada.",
      canvaFigmaSteps: [
        "Configure uma grade de 2 colunas com espaçamento entre cards (gap) de 24px.",
        "Crie cada retângulo com fundo sutil translúcido #1C1C1E e opacidade suave de gradiente linear no fundo (do cinza escuro para o preto).",
        "Insira os ícones no topo esquerdo de cada card na cor dourada #F2C94C.",
        "Alinhe os textos originais à esquerda com paddings internos de 32px para respirar confortavelmente.",
        "Adicione uma sombra suave ('drop shadow' preta com 20% opacidade e blur de 40px) para projetar os cards fora do fundo."
      ]
    }
  },
  {
    id: 5,
    title: "Pacotes de Experiências",
    subtitle: "Escolha o Formato Ideal para a sua Celebração",
    sectionType: "packages",
    originalText: [
      "1. PACOTE POR PIZZA: VOCÊ DEFINE A QUANTIDADE E OS SABORES! NOSSOS INGREDIENTES SÃO CUIDADOSAMENTE PORCIONADOS E AS PIZZAS SÃO PREPARADAS NA HORA, GARANTINDO SABOR E QUALIDADE.",
      "PACOTE MÍNIMO: 15 PIZZAS À 20€ CADA PIZZA",
      "2. PACOTE LIVRE: TODAS AS PIZZAS DO NOSSO CARDÁPIO ABAIXO ESTÃO INCLUSAS! CONVIDADOS PODEM DESFRUTAR À VONTADE DE PIZZAS SALGADAS E AS DOCES COMO OPÇÃO DE SOBREMESAS.",
      "PACOTE LIVRE: 22€ POR PESSOA (MÍNIMO DE 10 PESSOAS)",
      "CRIANÇAS ATÉ 5 ANOS NÃO PAGAM",
      "CRIANÇAS DE 6 A 12 ANOS PAGAM MEIA.",
      "NÃO DISPOMOS DE GARÇOM. BEBIDAS NÃO INCLUSO."
    ],
    figmaSpec: {
      layoutDescription: "Layout de Tabela de Preços Comparativa Premium (Pricing Showcase). Dois pacotes contrastantes colocados lado a lado, com destaque 'Best Choice' para o Pacote Livre, induzindo à melhor decisão de negócios.",
      elementDistribution: "Dois grandes cards verticais luxuosos. O card do 'Pacote Livre' é levemente elevado ou possui um contorno dourado suave para incentivar a contratação de consumo ilimitado. Na base, uma barra de notas gerais exibe as políticas de crianças e restrições com ícones minimalistas de rodapé.",
      titleSpecs: "Preços de Destaque '20€' e '22€' em tamanho monumental de 64px, com a moeda (€) de tamanho reduzido a 24px sob alinhamento superior (superscript).",
      suggestedImages: [
        "Visão macro de temperos finos, folhas de manjericão fresco e azeite dourado em cascata.",
        "Grupo de pessoas conversando alegremente segurando fatias de pizza em um jardim à noite."
      ],
      suggestedIcons: ["Pizza isolada", "Grupo de pessoas / Convidados ilimitados", "Criança / Infantil", "Garçom proibitivo / Auto-serviço", "Copo riscado / Bebidas não inclusas"],
      colorsAndHighlights: "O Pacote Livre deve brilhar na cor dourada, enquanto o Pacote por Pizza utiliza tons de branco e cinza, sugerindo uma opção clássica mas secundária.",
      visualHierarchy: "Foco absoluto no valor numérico ('22€' por pessoa) e em seguida nas vantagens do rodapé (crianças até 5 anos grátis), reduzindo barreiras de compra.",
      canvaFigmaSteps: [
        "Monte um card lateral clássico de precificação.",
        "Card do Pacote por Pizza: fundo #1C1C1E, borda cinza discreta, título branco.",
        "Card do Pacote Livre: fundo #2C2C2E ou gradiente escuro de luxo, borda dourada de 2px, tag 'RECOMENDADO' no topo em caixa alta dourada.",
        "Escreva os preços com fonte Outfit (300) bem expandida e fina (para tom futurista de luxo).",
        "No rodapé da página inteira, insira um banner horizontal cinza claro com as regras de isenção de crianças e observações de serviço de garçom."
      ]
    }
  },
  {
    id: 6,
    title: "Reserva e Agendamentos",
    subtitle: "Garanta a Data do Seu Grande Evento Comercial",
    sectionType: "payment",
    originalText: [
      "FORMAS DE PAGAMENTO: OS VALORES DOS PACOTES INFORMADOS ACIMA PODEM SER PAGOS DAS SEGUINTES FORMAS: MBWAY OU DINHEIRO",
      "POLÍTICA DE AGENDAMENTO: PARA QUE VOCÊ CONSIGA AGENDAR SEU EVENTO CONOSCO É NECESSÁRIO INFORMAR DATA E HORÁRIO DO SEU EVENTO E REALIZAR UM PAGAMENTO REFERENTE A 50% DO VALOR TOTAL DOS SERVIÇOS COMO SINAL.",
      "PARA O AGENDAMENTO E DÚVIDAS: 938 360 931"
    ],
    figmaSpec: {
      layoutDescription: "Página de fechamento com chamada para ação extremamente forte (Call to Action - CTA). Layout limpo focado na conversão direta via WhatsApp, com selos de garantia de sinal e formas de pagamento expressas.",
      elementDistribution: "Título superior limpo. Ao centro, um card proeminente sobre a segurança do agendamento (política dos 50% de sinal). Abaixo, uma gigantesca área clicável ou botão imersivo para WhatsApp com o número de contato internacional em Portugal.",
      titleSpecs: "Título 'RESERVA' em 32px. Número telefônico do WhatsApp destacado em 44px com visualização de marca d'água de alta escala.",
      suggestedImages: [
        "Uma bela mesa posta minimalista de madeira com guardanapos de linho escuro e uma única vela acesa, simbolizando a prontidão para o evento.",
        "Interface clean de smartphone com um chat amigável."
      ],
      suggestedIcons: ["WhatsApp oficial em verde vibrante ou integrado em dourado luxo", "Cifrão / Pagamento protegido", "Calendário / Agendamento de eventos", "Símbolo de verificação / Segurança"],
      colorsAndHighlights: "Botão principal de contato em tom verde sutil premium ou dourado brilhante. O fundo permanece totalmente negro, transmitindo exclusividade extrema.",
      visualHierarchy: "Destaque absoluto para as ações práticas finais: o fluxo de como pagar o sinal para fechar a data e o link direto para iniciar a conversa oficial.",
      canvaFigmaSteps: [
        "Defina a seção central de CTA com 800px de largura máxima.",
        "Crie o botão de WhatsApp com cantos 100% arredondados (tipo pílula), fundo verde esmeralda suave ou dourado #F2C94C.",
        "Use ícone de chat original da biblioteca Lucide ou vetorizado em SVG.",
        "Para as políticas de sinal, insira um card cinza com preenchimento interno com linha pontilhada em volta, gerando um efeito de cupom ou selo de contrato importante.",
        "Finalize com um rodapé elegante escrito: '41 Menus – Pizzas e Esfihas © Portugal'."
      ]
    }
  }
];
