export type RegionGroup = "baixada-santista" | "litoral-sp" | "estado-sp";

export type RegionPageData = {
  slug: string;
  name: string;
  shortName: string;
  stateLabel: string;
  group: RegionGroup;
  groupLabel: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  heroEyebrow: string;
  heroTitle: string;
  heroItalic: string;
  heroDescription: string;
  directAnswer: string;
  localContext: string[];
  accessSummary: string;
  logisticsTable: { label: string; value: string }[];
  coveredPlacesTitle: string;
  coveredPlaces: string[];
  commonLongTailNeeds: { title: string; detail: string }[];
  highlightedServiceIds: string[];
  relatedGuideSlugs: string[];
  neighborSlugs: string[];
  faqs: { q: string; a: string }[];
};

export const regionPages: RegionPageData[] = [
  {
    slug: "santos",
    name: "Santos",
    shortName: "Santos",
    stateLabel: "Santos – SP",
    group: "baixada-santista",
    groupLabel: "Baixada Santista",
    seoTitle: "Neuropsicopedagogia, Reforço Escolar e Orientação Parental em Santos (SP)",
    metaDescription:
      "Atendimento presencial na Vila São Jorge, Santos (SP): neuropsicopedagogia, reforço escolar, educação inclusiva e orientação parental com propósito social. Agende sua conversa.",
    keywords: [
      "neuropsicopedagogia em Santos",
      "neuropsicopedagoga Zona Noroeste Santos",
      "neuropsicopedagoga Vila São Jorge Santos",
      "reforço escolar em Santos",
      "orientação parental em Santos",
      "educação inclusiva Santos SP",
      "acompanhamento pedagógico Santos",
    ],
    heroEyebrow: "SEDE PRESENCIAL · SANTOS – SP",
    heroTitle: "Neuropsicopedagogia e apoio escolar em Santos",
    heroItalic: "na Vila São Jorge.",
    heroDescription:
      "Nossa sala fica na Zona Noroeste de Santos, preparada para acolher crianças e famílias de todos os bairros da cidade com acompanhamento individualizado e propósito social.",
    directAnswer:
      "O Programa Núcleo Afetar realiza atendimento presencial em Santos na Rua Domingos José Martins, 501, Vila São Jorge (Zona Noroeste), CEP 11085-800, de segunda a sexta, das 8h às 18h, mediante agendamento. Oferece neuropsicopedagogia, reforço escolar, acompanhamento pedagógico, intervenções individualizadas, apoio à educação inclusiva e orientação parental para famílias de todos os bairros santistas.",
    localContext: [
      "Estar instalado na Vila São Jorge aproxima o Programa Núcleo Afetar da realidade cotidiana de muitas famílias da Zona Noroeste e também facilita a chegada de moradores da Orla, Centro, Morros e Área Continental. Nossa equipe se formou na vivência da educação pública e conhece de perto os desafios enfrentados por crianças nas escolas municipais, estaduais e particulares de Santos.",
      "Recebemos desde crianças em fase de alfabetização que precisam retomar leitura, escrita e matemática sem comparações, até estudantes autistas (TEA), com TDAH, dislexia ou dificuldades escolares ainda sem diagnóstico. Cada percurso começa com uma conversa acolhedora com os responsáveis para definir metas realistas.",
    ],
    accessSummary:
      "Localizada na Rua Domingos José Martins, 501 (Vila São Jorge), a sede tem acesso direto pela Avenida Nossa Senhora de Fátima, pelas vias da Zona Noroeste e pelos novos viadutos da Nova Entrada de Santos.",
    logisticsTable: [
      { label: "Endereço da sede", value: "Rua Domingos José Martins, 501 — Vila São Jorge, Santos – SP, CEP 11085-800" },
      { label: "Acesso em Santos", value: "Av. Nossa Senhora de Fátima, Zona Noroeste e ligação rápida com a Nova Entrada de Santos" },
      { label: "Modalidade", value: "100% presencial mediante agendamento prévio" },
      { label: "Horário de funcionamento", value: "Segunda a sexta-feira, das 8h às 18h" },
      { label: "Contato direto", value: "WhatsApp (13) 99774-2274 · contato@nucleoafetar.com.br" },
    ],
    coveredPlacesTitle: "Bairros de Santos que chegam facilmente à sede",
    coveredPlaces: [
      "Vila São Jorge",
      "Caneleira",
      "Bom Retiro",
      "São Manoel",
      "Santa Maria",
      "Rádio Clube",
      "Castelo",
      "Areia Branca",
      "Saboó",
      "Chico de Paula",
      "Alemoa",
      "Marapé",
      "Campo Grande",
      "Encruzilhada",
      "Gonzaga",
      "Boqueirão",
      "Embaré",
      "Aparecida",
      "Ponta da Praia",
      "José Menino",
      "Pompeia",
      "Macuco",
      "Estuário",
      "Morros de Santos",
    ],
    commonLongTailNeeds: [
      {
        title: "Criança com dificuldade para ler e escrever no 1º ao 5º ano em Santos",
        detail: "Avaliação pedagógica das habilidades de alfabetização e plano individualizado de reforço ou neuropsicopedagogia.",
      },
      {
        title: "Apoio educacional para autismo (TEA) e TDAH sem precisar esperar laudo fechado",
        detail: "Intervenções pedagógicas voltadas a atenção, rotina, comunicação funcional nas tarefas e parceria com a escola.",
      },
      {
        title: "Orientação parental para a hora da lição de casa na Zona Noroeste e Orla",
        detail: "Encontros práticos com os responsáveis para construir previsibilidade e reduzir conflitos nos estudos.",
      },
    ],
    highlightedServiceIds: ["neuropsicopedagogia", "reforco-escolar", "educacao-inclusiva", "orientacao-parental"],
    relatedGuideSlugs: [
      "neuropsicopedagogia-acessivel-proposito-social-baixada-santista",
      "diferenca-entre-psicopedagogo-e-neuropsicopedagogo",
      "crianca-nao-aprende-a-ler-aos-7-anos-o-que-fazer",
    ],
    neighborSlugs: ["sao-vicente", "cubatao", "guaruja", "praia-grande"],
    faqs: [
      {
        q: "Onde fica exatamente o Programa Núcleo Afetar em Santos?",
        a: "Fica na Rua Domingos José Martins, 501, no bairro Vila São Jorge (Zona Noroeste de Santos), CEP 11085-800, próximo à Avenida Nossa Senhora de Fátima e à divisa com São Vicente.",
      },
      {
        q: "Posso ir diretamente ao local sem agendar?",
        a: "Para garantir acolhimento reservado e não interromper atendimentos em andamento, recebemos apenas mediante agendamento prévio pelo WhatsApp (13) 99774-2274, formulário ou e-mail.",
      },
      {
        q: "Vocês atendem crianças da rede pública municipal e estadual de Santos?",
        a: "Sim. Recebemos estudantes das redes municipal, estadual (SEDUC-SP) e particular de Santos, mantendo nosso compromisso social e respeito à individualidade de cada família.",
      },
    ],
  },
  {
    slug: "sao-vicente",
    name: "São Vicente",
    shortName: "São Vicente",
    stateLabel: "São Vicente – SP",
    group: "baixada-santista",
    groupLabel: "Baixada Santista",
    seoTitle: "Neuropsicopedagogia e Apoio Escolar para Famílias de São Vicente (SP)",
    metaDescription:
      "Atendimento neuropsicopedagógico, reforço escolar, educação inclusiva e orientação parental a poucos minutos de São Vicente — sede na Vila São Jorge (divisa com SV).",
    keywords: [
      "neuropsicopedagogia São Vicente",
      "neuropsicopedagoga perto de São Vicente",
      "reforço escolar São Vicente SP",
      "orientação parental São Vicente",
      "apoio escolar autismo TDAH São Vicente",
      "educação inclusiva São Vicente",
    ],
    heroEyebrow: "BAIXADA SANTISTA · DIVISA COM SÃO VICENTE",
    heroTitle: "Apoio à aprendizagem para famílias de São Vicente",
    heroItalic: "logo na divisa, em Santos.",
    heroDescription:
      "A Vila São Jorge faz divisa direta com São Vicente. Famílias da Área Insular e da Área Continental chegam rapidamente ao nosso espaço presencial em Santos.",
    directAnswer:
      "Famílias de São Vicente contam com o atendimento presencial do Programa Núcleo Afetar na Rua Domingos José Martins, 501 — Vila São Jorge (Santos), bairro que faz divisa direta com São Vicente. Oferecemos neuropsicopedagogia, reforço escolar, acompanhamento pedagógico, educação inclusiva e orientação parental de segunda a sexta, das 8h às 18h, com agendamento.",
    localContext: [
      "Por estar exatamente na fronteira urbana entre Santos e São Vicente, nossa sede na Vila São Jorge é uma das opções presenciais mais próximas para moradores de Catiapoã, Cidade Náutica, Vila Margarida, Parque Bitaru, Centro, Itararé e também da Área Continental vicentina (via Ponte dos Barreiros).",
      "Muitas famílias de São Vicente nos procuram buscando um olhar atento para alfabetização tardia, dificuldades em matemática, rotina de estudos de crianças com TDAH ou estratégias de educação inclusiva para crianças autistas (TEA) matriculadas em escolas municipais, estaduais ou particulares.",
    ],
    accessSummary:
      "Acesso urbano contínuo a partir de São Vicente pela Avenida Nossa Senhora de Fátima e vias da divisa com a Zona Noroeste, sem necessidade de pegar rodovia para quem sai da Área Insular; quem vem da Área Continental chega pela Ponte dos Barreiros e ligação direta com a Zona Noroeste.",
    logisticsTable: [
      { label: "Local do atendimento", value: "Sede presencial na Vila São Jorge, Santos (divisa imediata com São Vicente)" },
      { label: "Principais rotas de São Vicente", value: "Av. Nossa Senhora de Fátima / vias limítrofes (Área Insular) e Ponte dos Barreiros (Área Continental)" },
      { label: "Modalidade", value: "100% presencial em Santos mediante agendamento" },
      { label: "Horário", value: "Segunda a sexta-feira, das 8h às 18h" },
      { label: "Agendamento", value: "WhatsApp (13) 99774-2274 ou formulário do site" },
    ],
    coveredPlacesTitle: "Bairros de São Vicente com acesso rápido ao Núcleo Afetar",
    coveredPlaces: [
      "Catiapoã",
      "Cidade Náutica",
      "Vila Margarida",
      "Parque Bitaru",
      "Vila Melo",
      "Vila Cascatinha",
      "Centro de São Vicente",
      "Itararé",
      "Boa Vista",
      "Gonzaguinha",
      "Parque São Vicente",
      "Jockey Club",
      "Humaitá",
      "Parque das Bandeiras",
      "Quarentenário",
      "Samaritá",
      "Rio Branco",
    ],
    commonLongTailNeeds: [
      {
        title: "Neuropsicopedagoga próxima a São Vicente sem longos deslocamentos até a Orla",
        detail: "Nossa localização na Vila São Jorge encurta o trajeto diário de famílias vicentinas em horários de contraturno escolar.",
      },
      {
        title: "Apoio à alfabetização e reforço em leitura e matemática",
        detail: "Atendimento individualizado que respeita o ritmo da criança e fortalece a autoconfiança na escola.",
      },
      {
        title: "Diálogo entre família e escola sobre PEI, AEE e adaptações pedagógicas",
        detail: "Orientação prática para responsáveis que querem participar melhor da vida escolar dos filhos.",
      },
    ],
    highlightedServiceIds: ["neuropsicopedagogia", "acompanhamento-pedagogico", "reforco-escolar", "educacao-inclusiva"],
    relatedGuideSlugs: [
      "como-saber-se-crianca-precisa-de-neuropsicopedagogo",
      "apoio-escolar-sem-laudo-medico-direitos-sp",
      "direitos-crianca-autista-escola-sp-pei-aee-profissional-apoio",
    ],
    neighborSlugs: ["santos", "praia-grande", "cubatao", "mongagua"],
    faqs: [
      {
        q: "O Núcleo Afetar tem unidade dentro de São Vicente?",
        a: "Não mantemos filial em São Vicente: nosso único espaço presencial fica na Rua Domingos José Martins, 501, Vila São Jorge, em Santos — bairro colado à divisa com São Vicente.",
      },
      {
        q: "É fácil chegar saindo da Área Continental de São Vicente?",
        a: "Sim. Saindo de bairros como Humaitá, Parque das Bandeiras, Quarentenário ou Samaritá, o trajeto cruza a Ponte dos Barreiros em direção à Zona Noroeste de Santos até a Vila São Jorge.",
      },
      {
        q: "Vocês aceitam crianças de São Vicente sem laudo médico?",
        a: "Sim. Não exigimos laudo fechado para iniciar a escuta da família e planejar o apoio educacional ou neuropsicopedagógico.",
      },
    ],
  },
  {
    slug: "praia-grande",
    name: "Praia Grande",
    shortName: "Praia Grande",
    stateLabel: "Praia Grande – SP",
    group: "baixada-santista",
    groupLabel: "Baixada Santista",
    seoTitle: "Neuropsicopedagogia e Apoio Escolar para Famílias de Praia Grande (SP)",
    metaDescription:
      "Famílias de Praia Grande encontram atendimento neuropsicopedagógico, reforço escolar, educação inclusiva e orientação parental presencial em Santos (Vila São Jorge).",
    keywords: [
      "neuropsicopedagogia Praia Grande",
      "neuropsicopedagoga perto de Praia Grande",
      "reforço escolar Praia Grande SP",
      "orientação parental Praia Grande",
      "apoio escolar autismo TDAH Praia Grande",
      "acompanhamento pedagógico Praia Grande",
    ],
    heroEyebrow: "BAIXADA SANTISTA · PRAIA GRANDE",
    heroTitle: "Neuropsicopedagogia e acolhimento para Praia Grande",
    heroItalic: "com acesso direto a Santos.",
    heroDescription:
      "Recebemos famílias de Praia Grande em nossa sede na Vila São Jorge (Santos), na primeira entrada após a travessia pela Ponte do Mar Pequeno e São Vicente.",
    directAnswer:
      "Famílias de Praia Grande podem agendar atendimento presencial de neuropsicopedagogia, reforço escolar, acompanhamento pedagógico, educação inclusiva e orientação parental no Programa Núcleo Afetar, em Vila São Jorge (Santos – SP). O acesso pela Via Expressa Sul e Ponte do Mar Pequeno leva diretamente à região da Zona Noroeste de Santos, sem precisar cruzar toda a ilha.",
    localContext: [
      "Praia Grande é um dos municípios que mais crescem no Litoral de São Paulo, com grande demanda por acompanhamento pedagógico individualizado e apoio à inclusão escolar. Muitas famílias procuram alternativas com olhar educativo profundo, escuta real e propósito social.",
      "Como nossa sede está posicionada na Vila São Jorge (Zona Noroeste de Santos), o deslocamento vindo de Praia Grande evita o trânsito interno dos canais e da orla santista, permitindo encaixar o atendimento presencial no contraturno escolar mediante agendamento.",
    ],
    accessSummary:
      "Trajeto pela Via Expressa Sul (Rodovia Padre Manoel da Nóbrega / SP-055) atravessando a Ponte do Mar Pequeno em direção a São Vicente e acesso direto à Zona Noroeste de Santos (Vila São Jorge).",
    logisticsTable: [
      { label: "Local do atendimento", value: "Sede presencial na Rua Domingos José Martins, 501 — Vila São Jorge, Santos – SP" },
      { label: "Rota principal de Praia Grande", value: "Via Expressa Sul / SP-055 → Ponte do Mar Pequeno → São Vicente → Zona Noroeste (Vila São Jorge)" },
      { label: "Modalidade", value: "100% presencial em Santos, com agendamento prévio" },
      { label: "Horário", value: "Segunda a sexta, das 8h às 18h" },
      { label: "Primeiro contato", value: "WhatsApp (13) 99774-2274 · contato@nucleoafetar.com.br" },
    ],
    coveredPlacesTitle: "Bairros de Praia Grande cujas famílias atendemos em Santos",
    coveredPlaces: [
      "Canto do Forte",
      "Boqueirão",
      "Guilhermina",
      "Aviação",
      "Tupi",
      "Ocian",
      "Mirim",
      "Caiçara",
      "Real",
      "Flórida",
      "Solemar",
      "Quietude",
      "Anhanguera",
      "Tude Bastos",
      "Samambaia",
      "Ribeirópolis",
      "Esmeralda",
      "Melvi",
    ],
    commonLongTailNeeds: [
      {
        title: "Criança com TDAH com dificuldade para manter o foco na lição de casa",
        detail: "Combinação de intervenções pedagógicas individualizadas e orientação parental prática.",
      },
      {
        title: "Reforço escolar individualizado para alfabetização e matemática",
        detail: "Retomada respeitosa dos conteúdos de base sem rótulos nem comparações.",
      },
      {
        title: "Orientação para famílias de crianças autistas na rede escolar",
        detail: "Apoio pedagógico inclusivo e preparo para conversas produtivas com a escola sobre adaptações.",
      },
    ],
    highlightedServiceIds: ["neuropsicopedagogia", "orientacao-parental", "intervencoes", "educacao-inclusiva"],
    relatedGuideSlugs: [
      "crianca-com-tdah-nao-consegue-fazer-licao-de-casa",
      "autismo-ou-tdah-na-escola-como-apoiar-a-aprendizagem",
      "reforco-escolar-ou-acompanhamento-pedagogico-qual-escolher",
    ],
    neighborSlugs: ["sao-vicente", "santos", "mongagua", "itanhaem"],
    faqs: [
      {
        q: "O Núcleo Afetar atende presencialmente em Praia Grande?",
        a: "Não temos sala em Praia Grande. Os atendimentos são 100% presenciais na nossa sede na Vila São Jorge, em Santos — muito próxima à chegada pela Ponte do Mar Pequeno e São Vicente.",
      },
      {
        q: "É possível agendar horários compatíveis com quem sai de Praia Grande no contraturno?",
        a: "Sim. Funcionamos de segunda a sexta, das 8h às 18h, mediante agendamento, e conversamos diretamente com a família para buscar horários viáveis conforme a rotina de deslocamento e a agenda da equipe.",
      },
    ],
  },
  {
    slug: "guaruja",
    name: "Guarujá",
    shortName: "Guarujá",
    stateLabel: "Guarujá – SP",
    group: "baixada-santista",
    groupLabel: "Baixada Santista",
    seoTitle: "Neuropsicopedagogia e Apoio Escolar para Famílias do Guarujá (SP)",
    metaDescription:
      "Famílias do Guarujá e de Vicente de Carvalho contam com neuropsicopedagogia, reforço escolar, educação inclusiva e orientação parental presencial em Santos (Vila São Jorge).",
    keywords: [
      "neuropsicopedagogia Guarujá",
      "neuropsicopedagoga Guarujá Vicente de Carvalho",
      "reforço escolar Guarujá SP",
      "orientação parental Guarujá",
      "educação inclusiva autismo TDAH Guarujá",
    ],
    heroEyebrow: "BAIXADA SANTISTA · GUARUJÁ E VICENTE DE CARVALHO",
    heroTitle: "Apoio educacional para famílias do Guarujá",
    heroItalic: "atendimento presencial em Santos.",
    heroDescription:
      "Atendemos presencialmente em Santos (Vila São Jorge) famílias de todos os bairros do Guarujá e de Vicente de Carvalho que buscam escuta, neuropsicopedagogia e inclusão escolar.",
    directAnswer:
      "Famílias do Guarujá e de Vicente de Carvalho têm acesso ao atendimento presencial do Programa Núcleo Afetar em Santos (Rua Domingos José Martins, 501 — Vila São Jorge). O deslocamento pode ser feito por via terrestre pela Rodovia Cônego Domênico Rangoni (SP-055) e Via Anchieta até a Zona Noroeste, ou pela travessia de barca/balsa com ligação municipal.",
    localContext: [
      "Sabemos que muitas famílias do Guarujá — tanto da região de Vicente de Carvalho quanto de Pitangueiras, Enseada, Astúrias, Morrinhos e Perequê — já atravessam para Santos em busca de suporte educacional especializado com acolhimento real e foco nas dificuldades de aprendizagem.",
      "Para famílias que planejam a travessia, organizamos o agendamento com clareza de horários e objetivos, sem atendimentos corridos e com comunicação transparente antes mesmo da primeira visita.",
    ],
    accessSummary:
      "Dois trajetos reais para a Vila São Jorge (Santos): via terrestre pela Rodovia Cônego Domênico Rangoni (SP-055 / Piaçaguera–Guarujá) conectando à Via Anchieta e Nova Entrada de Santos, ou travessia por barca (Vicente de Carvalho → Centro de Santos) / balsa (Ponta da Praia) com ônibus ou carro até a Zona Noroeste.",
    logisticsTable: [
      { label: "Local do atendimento", value: "Rua Domingos José Martins, 501 — Vila São Jorge, Santos – SP" },
      { label: "Acesso terrestre do Guarujá", value: "Rod. Cônego Domênico Rangoni (SP-055) → Via Anchieta → Nova Entrada de Santos → Vila São Jorge" },
      { label: "Acesso via travessia", value: "Barca Vicente de Carvalho–Centro de Santos ou Balsa Ponta da Praia + trajeto interno até Zona Noroeste" },
      { label: "Modalidade e horários", value: "100% presencial em Santos · Segunda a sexta, 8h às 18h, com agendamento" },
      { label: "Contato", value: "WhatsApp (13) 99774-2274 · contato@nucleoafetar.com.br" },
    ],
    coveredPlacesTitle: "Regiões do Guarujá cujas famílias recebemos em Santos",
    coveredPlaces: [
      "Vicente de Carvalho",
      "Pitangueiras",
      "Enseada",
      "Astúrias",
      "Tombo",
      "Guaiúba",
      "Santa Rosa",
      "Morrinhos",
      "Jardim Boa Esperança",
      "Paecará",
      "Pernambuco",
      "Perequê",
    ],
    commonLongTailNeeds: [
      {
        title: "Neuropsicopedagogia e avaliação das dificuldades de aprendizagem",
        detail: "Entender por que a criança trava na leitura, escrita, atenção ou organização escolar.",
      },
      {
        title: "Apoio à educação inclusiva para crianças autistas ou com deficiência",
        detail: "Construção de recursos pedagógicos acessíveis e orientação sobre parceria família–escola.",
      },
      {
        title: "Orientação parental para organizar estudos e autonomia em casa",
        detail: "Estratégias claras e adaptadas à rotina real das famílias do Guarujá.",
      },
    ],
    highlightedServiceIds: ["neuropsicopedagogia", "educacao-inclusiva", "orientacao-parental", "familia-escola"],
    relatedGuideSlugs: [
      "diferenca-entre-psicopedagogo-e-neuropsicopedagogo",
      "como-conversar-com-a-escola-sobre-dificuldades-de-aprendizagem",
      "o-que-e-pei-plano-educacional-individualizado-como-pedir",
    ],
    neighborSlugs: ["santos", "cubatao", "bertioga", "sao-vicente"],
    faqs: [
      {
        q: "O Núcleo Afetar atende em endereço físico no Guarujá?",
        a: "Não. Nossa única sede presencial fica na Vila São Jorge, em Santos. Recebemos famílias do Guarujá e de Vicente de Carvalho mediante agendamento prévio.",
      },
      {
        q: "Qual o melhor caminho do Guarujá até a Vila São Jorge em Santos?",
        a: "De carro, muitos moradores preferem a Rodovia Cônego Domênico Rangoni (SP-055) ligando à Via Anchieta e à Nova Entrada de Santos, pois chega diretamente à Zona Noroeste sem depender da fila da balsa. Quem vem a pé pode utilizar a barca Vicente de Carvalho–Centro e transporte até a Vila São Jorge.",
      },
    ],
  },
  {
    slug: "cubatao",
    name: "Cubatão",
    shortName: "Cubatão",
    stateLabel: "Cubatão – SP",
    group: "baixada-santista",
    groupLabel: "Baixada Santista",
    seoTitle: "Neuropsicopedagogia e Apoio Escolar para Famílias de Cubatão (SP)",
    metaDescription:
      "Atendimento presencial em Santos (Vila São Jorge), acesso rápido pela Via Anchieta vindo de Cubatão: neuropsicopedagogia, reforço escolar, educação inclusiva e orientação parental.",
    keywords: [
      "neuropsicopedagogia Cubatão",
      "neuropsicopedagoga perto de Cubatão",
      "reforço escolar Cubatão SP",
      "orientação parental Cubatão",
      "educação inclusiva Cubatão",
      "acompanhamento pedagógico Cubatão",
    ],
    heroEyebrow: "BAIXADA SANTISTA · CUBATÃO",
    heroTitle: "Apoio à aprendizagem para famílias de Cubatão",
    heroItalic: "acesso rápido pela Via Anchieta.",
    heroDescription:
      "Nossa sede na Vila São Jorge fica logo na entrada de Santos pela Via Anchieta — caminho direto e prático para famílias de Cubatão que buscam apoio educacional individualizado.",
    directAnswer:
      "Famílias de Cubatão chegam com facilidade ao atendimento presencial do Programa Núcleo Afetar na Vila São Jorge (Santos – SP) descendo pela Via Anchieta (SP-150) e acessando a Nova Entrada de Santos / Ponte sobre o Rio São Jorge. Oferecemos neuropsicopedagogia, reforço escolar, acompanhamento pedagógico, educação inclusiva e orientação parental mediante agendamento.",
    localContext: [
      "Pela proximidade entre Cubatão e a Zona Noroeste de Santos, muitas famílias de Jardim Casqueiro, Vila Nova, Centro, Parque São Luís, Vila Paulista, Vila Esperança e Bolsões encontram no Núcleo Afetar uma alternativa presencial acessível e muito próxima da entrada da cidade.",
      "Acolhemos crianças que precisam de suporte em alfabetização, matemática, organização escolar, atenção ou inclusão — sempre respeitando o tempo de cada estudante e trabalhando em diálogo constante com os responsáveis.",
    ],
    accessSummary:
      "Acesso direto a partir de Cubatão pela Via Anchieta (SP-150) sentido Santos, entrando na Zona Noroeste pela Nova Entrada de Santos / Ponte sobre o Rio São Jorge até a Vila São Jorge.",
    logisticsTable: [
      { label: "Local do atendimento", value: "Rua Domingos José Martins, 501 — Vila São Jorge, Santos – SP" },
      { label: "Rota principal de Cubatão", value: "Via Anchieta (SP-150) → Nova Entrada de Santos / Ponte sobre o Rio São Jorge → Vila São Jorge" },
      { label: "Modalidade", value: "100% presencial em Santos mediante agendamento" },
      { label: "Horário", value: "Segunda a sexta-feira, das 8h às 18h" },
      { label: "Contato", value: "WhatsApp (13) 99774-2274 · contato@nucleoafetar.com.br" },
    ],
    coveredPlacesTitle: "Bairros de Cubatão com trajeto direto até nossa sede",
    coveredPlaces: [
      "Jardim Casqueiro",
      "Centro de Cubatão",
      "Vila Nova",
      "Parque São Luís",
      "Vila Paulista",
      "Vila Esperança",
      "Ilha Caraguatá",
      "Bolsões 7, 8 e 9",
      "Vila Couto",
      "Fabril",
      "Cota 95 e Cota 200",
    ],
    commonLongTailNeeds: [
      {
        title: "Apoio à alfabetização e reforço em leitura, escrita e matemática",
        detail: "Retomada dos conteúdos essenciais em ritmo respeitoso, sem rótulos nem comparações.",
      },
      {
        title: "Neuropsicopedagogia para dificuldades de atenção, memória e aprendizagem",
        detail: "Observação educacional detalhada para descobrir como a criança aprende melhor.",
      },
      {
        title: "Orientação familiar e diálogo com a rede escolar pública ou particular",
        detail: "Apoio concreto para organizar rotina de estudos e conversas produtivas com a escola.",
      },
    ],
    highlightedServiceIds: ["neuropsicopedagogia", "reforco-escolar", "acompanhamento-pedagogico", "orientacao-parental"],
    relatedGuideSlugs: [
      "crianca-nao-aprende-a-ler-aos-7-anos-o-que-fazer",
      "dificuldade-em-matematica-e-discalculia-na-infancia",
      "como-montar-rotina-de-estudos-para-crianca-em-casa",
    ],
    neighborSlugs: ["santos", "sao-vicente", "guaruja", "estado-de-sao-paulo"],
    faqs: [
      {
        q: "O Núcleo Afetar fica perto para quem mora no Jardim Casqueiro ou Centro de Cubatão?",
        a: "Sim. A Vila São Jorge fica na Zona Noroeste, bem na chegada de Santos pela Via Anchieta (SP-150), tornando o trajeto vindo de Cubatão bastante direto.",
      },
      {
        q: "Atendem crianças sem diagnóstico fechado?",
        a: "Sim. O foco inicial é compreender as dificuldades escolares e habilidades da criança; não é obrigatório apresentar laudo médico.",
      },
    ],
  },
  {
    slug: "bertioga",
    name: "Bertioga",
    shortName: "Bertioga",
    stateLabel: "Bertioga – SP",
    group: "baixada-santista",
    groupLabel: "Baixada Santista",
    seoTitle: "Neuropsicopedagogia e Apoio Escolar para Famílias de Bertioga (SP)",
    metaDescription:
      "Famílias de Bertioga podem agendar neuropsicopedagogia, educação inclusiva, acompanhamento pedagógico e orientação parental presencial em Santos (Vila São Jorge).",
    keywords: [
      "neuropsicopedagogia Bertioga",
      "neuropsicopedagoga perto de Bertioga",
      "educação inclusiva Bertioga SP",
      "orientação parental Bertioga",
      "apoio escolar autismo TDAH Bertioga",
    ],
    heroEyebrow: "BAIXADA SANTISTA · BERTIOGA",
    heroTitle: "Neuropsicopedagogia e inclusão para famílias de Bertioga",
    heroItalic: "com atendimento planejado em Santos.",
    heroDescription:
      "Famílias de Bertioga que enfrentam pouca oferta de suporte neuropsicopedagógico local encontram acolhimento presencial planejado em nossa sede na Vila São Jorge, Santos.",
    directAnswer:
      "Famílias de Bertioga contam com atendimento presencial do Programa Núcleo Afetar em Santos (Rua Domingos José Martins, 501 — Vila São Jorge), acessado pela Rodovia Rio-Santos (SP-055), Rodovia Cônego Domênico Rangoni e Via Anchieta. O agendamento prévio permite planejar encontros de neuropsicopedagogia, orientação parental, educação inclusiva e acompanhamento pedagógico.",
    localContext: [
      "Em Bertioga — do Centro e Rio da Praia até Indaiá, Vista Linda, Riviera de São Lourenço e Boracéia —, muitas famílias relatam dificuldade para encontrar acompanhamento neuropsicopedagógico com formação sólida em Educação Inclusiva e ABA aplicada à educação.",
      "Por isso recebemos moradores de Bertioga em Santos mediante agendamento organizado previamente, permitindo estruturar orientações parentais, avaliações educacionais das habilidades de aprendizagem e encaminhamentos pedagógicos claros que a família consegue aplicar no dia a dia em casa e dialogar com a escola local.",
    ],
    accessSummary:
      "Trajeto pela Rodovia Dr. Manoel Hyppólito Rego (Rio-Santos / SP-055) conectando à Rodovia Cônego Domênico Rangoni e à Via Anchieta (SP-150) até a Nova Entrada de Santos / Vila São Jorge.",
    logisticsTable: [
      { label: "Local do atendimento", value: "Rua Domingos José Martins, 501 — Vila São Jorge, Santos – SP" },
      { label: "Rota principal de Bertioga", value: "SP-055 (Rio-Santos) → Rod. Cônego Domênico Rangoni → Via Anchieta → Zona Noroeste (Vila São Jorge)" },
      { label: "Modalidade", value: "100% presencial em Santos, com horário combinado com antecedência" },
      { label: "Horário", value: "Segunda a sexta-feira, das 8h às 18h" },
      { label: "Contato", value: "WhatsApp (13) 99774-2274 · contato@nucleoafetar.com.br" },
    ],
    coveredPlacesTitle: "Bairros de Bertioga atendidos mediante visita agendada em Santos",
    coveredPlaces: [
      "Centro de Bertioga",
      "Rio da Praia",
      "Maitinga",
      "Jardim Vicente de Carvalho II",
      "Indaiá",
      "Vista Linda",
      "Riviera de São Lourenço",
      "São Lourenço",
      "Guaratuba",
      "Boracéia",
    ],
    commonLongTailNeeds: [
      {
        title: "Orientação parental estruturada para aplicar em casa durante a semana",
        detail: "Ideal para famílias que vêm de Bertioga e buscam estratégias concretas de rotina e autonomia.",
      },
      {
        title: "Mapeamento neuropsicopedagógico de dificuldades de aprendizagem",
        detail: "Compreender barreiras em alfabetização, leitura, escrita, atenção e funções executivas.",
      },
      {
        title: "Apoio à educação inclusiva e diálogo com escolas de Bertioga",
        detail: "Orientações claras sobre PEI, AEE e adaptações pedagógicas fundamentadas na legislação brasileira.",
      },
    ],
    highlightedServiceIds: ["neuropsicopedagogia", "orientacao-parental", "educacao-inclusiva", "familia-escola"],
    relatedGuideSlugs: [
      "o-que-e-pei-plano-educacional-individualizado-como-pedir",
      "tdah-dislexia-lei-14254-escola-estado-sao-paulo",
      "como-montar-rotina-de-estudos-para-crianca-em-casa",
    ],
    neighborSlugs: ["guaruja", "santos", "litoral-norte-sp", "cubatao"],
    faqs: [
      {
        q: "Vocês realizam atendimento domiciliar em Bertioga?",
        a: "Não. Todos os atendimentos do Programa Núcleo Afetar ocorrem presencialmente em nossa sala preparada na Vila São Jorge, em Santos, mediante agendamento.",
      },
      {
        q: "Vale a pena para famílias de Bertioga buscar orientação parental em Santos?",
        a: "Sim. Muitas famílias de cidades vizinhas agendam encontros presenciais de orientação parental e orientação sobre a vida escolar para receber estratégias práticas que transformam a rotina de estudos durante toda a semana.",
      },
    ],
  },
  {
    slug: "mongagua",
    name: "Mongaguá",
    shortName: "Mongaguá",
    stateLabel: "Mongaguá – SP",
    group: "baixada-santista",
    groupLabel: "Baixada Santista · Litoral Sul",
    seoTitle: "Neuropsicopedagogia e Apoio Escolar para Famílias de Mongaguá (SP)",
    metaDescription:
      "Famílias de Mongaguá encontram neuropsicopedagogia, reforço escolar, educação inclusiva e orientação parental presencial em Santos (Vila São Jorge), acesso pela SP-055.",
    keywords: [
      "neuropsicopedagogia Mongaguá",
      "neuropsicopedagoga perto de Mongaguá",
      "reforço escolar Mongaguá SP",
      "apoio escolar autismo TDAH Mongaguá",
      "orientação parental Mongaguá",
    ],
    heroEyebrow: "BAIXADA SANTISTA · MONGAGUÁ",
    heroTitle: "Apoio à aprendizagem para famílias de Mongaguá",
    heroItalic: "acesso pela SP-055 até Santos.",
    heroDescription:
      "Recebemos famílias de Mongaguá em nossa sede presencial na Vila São Jorge (Santos), com agendamento planejado para neuropsicopedagogia, inclusão escolar e orientação familiar.",
    directAnswer:
      "Famílias de Mongaguá podem agendar atendimento presencial no Programa Núcleo Afetar em Santos (Rua Domingos José Martins, 501 — Vila São Jorge), seguindo pela Rodovia Padre Manoel da Nóbrega (SP-055) sentido Praia Grande/São Vicente até a Zona Noroeste de Santos. Oferecemos neuropsicopedagogia, reforço escolar, acompanhamento pedagógico, educação inclusiva e orientação parental.",
    localContext: [
      "Moradores de Mongaguá — do Centro e Vera Cruz a Agenor de Campos, Flórida Mirim, Itaóca e Vila Atlântica — frequentemente buscam em Santos suporte educacional especializado para alfabetização, TDAH, autismo e rotina escolar.",
      "Por estarmos na Zona Noroeste de Santos (logo após São Vicente), quem vem de Mongaguá pela SP-055 não precisa atravessar toda a cidade de Santos para chegar ao atendimento. Combinamos os horários com antecedência para facilitar a logística familiar.",
    ],
    accessSummary:
      "Acesso contínuo pela Rodovia Padre Manoel da Nóbrega (SP-055) sentido Santos, passando por Praia Grande e São Vicente até a entrada da Zona Noroeste (Vila São Jorge).",
    logisticsTable: [
      { label: "Local do atendimento", value: "Rua Domingos José Martins, 501 — Vila São Jorge, Santos – SP" },
      { label: "Rota principal de Mongaguá", value: "Rod. Padre Manoel da Nóbrega (SP-055) → Praia Grande → São Vicente → Vila São Jorge (Santos)" },
      { label: "Modalidade", value: "100% presencial em Santos, mediante agendamento prévio" },
      { label: "Horário", value: "Segunda a sexta-feira, das 8h às 18h" },
      { label: "Contato", value: "WhatsApp (13) 99774-2274 · contato@nucleoafetar.com.br" },
    ],
    coveredPlacesTitle: "Bairros de Mongaguá atendidos em nossa sede em Santos",
    coveredPlaces: [
      "Centro de Mongaguá",
      "Vera Cruz",
      "Vila Atlântica",
      "Agenor de Campos",
      "Flórida Mirim",
      "Itaóca",
      "Santa Eugênia",
      "Jussara",
      "Balneário Plataforma",
      "Jardim Praia Grande",
    ],
    commonLongTailNeeds: [
      {
        title: "Criança com dificuldades na alfabetização ou atraso em leitura e escrita",
        detail: "Plano individualizado para identificar barreiras de aprendizagem e retomar a base sem frustração.",
      },
      {
        title: "Apoio à educação inclusiva para crianças autistas e com TDAH",
        detail: "Estratégias pedagógicas acessíveis e orientação aos responsáveis para dialogar com a escola.",
      },
      {
        title: "Orientação parental para a rotina diária de estudos",
        detail: "Combinados claros e realistas para aplicar em casa todos os dias.",
      },
    ],
    highlightedServiceIds: ["neuropsicopedagogia", "orientacao-parental", "educacao-inclusiva", "reforco-escolar"],
    relatedGuideSlugs: [
      "crianca-nao-aprende-a-ler-aos-7-anos-o-que-fazer",
      "como-saber-se-crianca-precisa-de-neuropsicopedagogo",
      "apoio-escolar-sem-laudo-medico-direitos-sp",
    ],
    neighborSlugs: ["praia-grande", "itanhaem", "sao-vicente", "litoral-sul-sp"],
    faqs: [
      {
        q: "O Programa Núcleo Afetar atende presencialmente em Mongaguá?",
        a: "Não temos unidade em Mongaguá. Todo atendimento é presencial em nossa sede na Vila São Jorge, em Santos, com agendamento prévio adaptado à rotina das famílias que vêm pela SP-055.",
      },
      {
        q: "Como faço o primeiro contato saindo de Mongaguá?",
        a: "Você pode enviar uma mensagem pelo WhatsApp (13) 99774-2274 ou preencher o formulário na página de contato informando que está em Mongaguá e qual é sua dúvida principal.",
      },
    ],
  },
  {
    slug: "itanhaem",
    name: "Itanhaém",
    shortName: "Itanhaém",
    stateLabel: "Itanhaém – SP",
    group: "baixada-santista",
    groupLabel: "Baixada Santista · Litoral Sul",
    seoTitle: "Neuropsicopedagogia e Apoio Escolar para Famílias de Itanhaém (SP)",
    metaDescription:
      "Atendimento neuropsicopedagógico, educação inclusiva, orientação parental e apoio escolar presencial em Santos (Vila São Jorge) para famílias de Itanhaém (acesso pela SP-055).",
    keywords: [
      "neuropsicopedagogia Itanhaém",
      "neuropsicopedagoga perto de Itanhaém",
      "orientação parental Itanhaém SP",
      "apoio escolar autismo TDAH Itanhaém",
      "educação inclusiva Itanhaém",
    ],
    heroEyebrow: "BAIXADA SANTISTA · ITANHAÉM",
    heroTitle: "Neuropsicopedagogia e acolhimento para Itanhaém",
    heroItalic: "atendimento planejado em Santos.",
    heroDescription:
      "Acolhemos famílias de Itanhaém que buscam orientação educacional, neuropsicopedagogia e apoio à inclusão escolar presencialmente em nossa sede na Vila São Jorge, em Santos.",
    directAnswer:
      "Famílias de Itanhaém podem agendar atendimento presencial no Programa Núcleo Afetar, localizado na Vila São Jorge em Santos (SP), com acesso direto pela Rodovia Padre Manoel da Nóbrega (SP-055). Oferecemos neuropsicopedagogia, orientação parental, apoio à educação inclusiva, acompanhamento pedagógico e orientação família–escola.",
    localContext: [
      "Para famílias de Itanhaém — de bairros como Centro, Belas Artes, Cibratel, Suarão, Praia dos Sonhos, Savoy, Gaivota e Nova Itanhaém —, encontrar uma equipe com vivência prática em Educação Especial, Neuropsicopedagogia e ABA com propósito social faz diferença na segurança do percurso escolar dos filhos.",
      "Como o trajeto pela SP-055 envolve planejamento, nossa equipe conversa previamente pelo WhatsApp ou e-mail para alinhar expectativas, definir o tipo de atendimento mais adequado e agendar horários que respeitem a rotina de deslocamento da família.",
    ],
    accessSummary:
      "Trajeto pela Rodovia Padre Manoel da Nóbrega (SP-055) sentido Santos, chegando à Zona Noroeste (Vila São Jorge) logo após a travessia por São Vicente.",
    logisticsTable: [
      { label: "Local do atendimento", value: "Rua Domingos José Martins, 501 — Vila São Jorge, Santos – SP" },
      { label: "Rota principal de Itanhaém", value: "Rod. Padre Manoel da Nóbrega (SP-055) sentido Santos → São Vicente → Vila São Jorge" },
      { label: "Modalidade", value: "100% presencial em Santos, com agendamento planejado" },
      { label: "Horário", value: "Segunda a sexta-feira, das 8h às 18h" },
      { label: "Contato", value: "WhatsApp (13) 99774-2274 · contato@nucleoafetar.com.br" },
    ],
    coveredPlacesTitle: "Bairros de Itanhaém atendidos mediante agendamento em Santos",
    coveredPlaces: [
      "Centro de Itanhaém",
      "Belas Artes",
      "Cibratel I e II",
      "Suarão",
      "Praia dos Sonhos",
      "Savoy",
      "Gaivota",
      "Bopiranga",
      "Nova Itanhaém",
      "Jardim Coronel",
      "Campos Elíseos",
    ],
    commonLongTailNeeds: [
      {
        title: "Avaliação educacional de habilidades de aprendizagem e alfabetização",
        detail: "Identificar com clareza o que trava o aprendizado em leitura, escrita, atenção ou matemática.",
      },
      {
        title: "Orientação parental e organização da rotina escolar em casa",
        detail: "Encontros objetivos que entregam ferramentas práticas para toda a semana em Itanhaém.",
      },
      {
        title: "Orientação sobre PEI, AEE e parceria construtiva com a escola",
        detail: "Fortalecer o diálogo com a escola pública ou particular à luz das normas educacionais brasileiras.",
      },
    ],
    highlightedServiceIds: ["neuropsicopedagogia", "orientacao-parental", "educacao-inclusiva", "familia-escola"],
    relatedGuideSlugs: [
      "direitos-crianca-autista-escola-sp-pei-aee-profissional-apoio",
      "tdah-dislexia-lei-14254-escola-estado-sao-paulo",
      "como-conversar-com-a-escola-sobre-dificuldades-de-aprendizagem",
    ],
    neighborSlugs: ["mongagua", "peruibe", "praia-grande", "litoral-sul-sp"],
    faqs: [
      {
        q: "Vocês atendem presencialmente em Itanhaém ou online?",
        a: "Nosso atendimento é 100% presencial na sede da Vila São Jorge, em Santos. Conversamos previamente pelo WhatsApp ou e-mail para planejar bem a agenda antes do deslocamento.",
      },
      {
        q: "É necessário já ter diagnóstico de autismo ou TDAH para agendar?",
        a: "Não. Recebemos crianças com ou sem diagnóstico médico sempre que existirem dúvidas ou dificuldades ligadas à aprendizagem e à rotina escolar.",
      },
    ],
  },
  {
    slug: "peruibe",
    name: "Peruíbe",
    shortName: "Peruíbe",
    stateLabel: "Peruíbe – SP",
    group: "baixada-santista",
    groupLabel: "Baixada Santista · Litoral Sul",
    seoTitle: "Neuropsicopedagogia e Apoio Escolar para Famílias de Peruíbe (SP)",
    metaDescription:
      "Famílias de Peruíbe podem agendar atendimento neuropsicopedagógico, educação inclusiva e orientação parental presencial em Santos (Vila São Jorge), acesso pela SP-055.",
    keywords: [
      "neuropsicopedagogia Peruíbe",
      "neuropsicopedagoga perto de Peruíbe",
      "orientação parental Peruíbe SP",
      "educação inclusiva autismo TDAH Peruíbe",
      "apoio escolar Peruíbe",
    ],
    heroEyebrow: "BAIXADA SANTISTA · PERUÍBE",
    heroTitle: "Apoio educacional para famílias de Peruíbe",
    heroItalic: "com acolhimento planejado em Santos.",
    heroDescription:
      "Famílias de Peruíbe que buscam neuropsicopedagogia, apoio à educação inclusiva e orientação parental podem planejar o atendimento presencial em nossa sede em Santos.",
    directAnswer:
      "Famílias de Peruíbe são acolhidas presencialmente na sede do Programa Núcleo Afetar em Santos (Rua Domingos José Martins, 501 — Vila São Jorge), com acesso direto pela Rodovia Padre Manoel da Nóbrega (SP-055). O agendamento antecipado permite organizar encontros de neuropsicopedagogia, orientação parental, educação inclusiva e orientação sobre a vida escolar.",
    localContext: [
      "Em Peruíbe — do Centro e Stella Maris a Jardim Ribamar, Arpoador, Caraguava, Ruínas e Guaraú —, muitas famílias buscam referências confiáveis na Baixada Santista para compreender dificuldades escolares persistentes ou estruturar o apoio à inclusão de crianças autistas e com TDAH.",
      "Respeitando o tempo de deslocamento até Santos, nossa equipe combina com antecedência os objetivos do encontro presencial na Vila São Jorge para que cada visita seja produtiva, acolhedora e bem aproveitada pela família.",
    ],
    accessSummary:
      "Acesso pela Rodovia Padre Manoel da Nóbrega (SP-055) sentido Santos, passando por Itanhaém, Mongaguá, Praia Grande e São Vicente até a Zona Noroeste de Santos (Vila São Jorge).",
    logisticsTable: [
      { label: "Local do atendimento", value: "Rua Domingos José Martins, 501 — Vila São Jorge, Santos – SP" },
      { label: "Rota principal de Peruíbe", value: "Rod. Padre Manoel da Nóbrega (SP-055) sentido Santos → São Vicente → Vila São Jorge" },
      { label: "Modalidade", value: "100% presencial em Santos, com agendamento prévio" },
      { label: "Horário", value: "Segunda a sexta-feira, das 8h às 18h" },
      { label: "Contato", value: "WhatsApp (13) 99774-2274 · contato@nucleoafetar.com.br" },
    ],
    coveredPlacesTitle: "Bairros de Peruíbe atendidos mediante agendamento em Santos",
    coveredPlaces: [
      "Centro de Peruíbe",
      "Stella Maris",
      "Jardim Ribamar",
      "Arpoador",
      "Caraguava",
      "Ruínas",
      "Jardim Brasil",
      "Parque Turístico",
      "Jardim dos Prados",
      "Guaraú",
    ],
    commonLongTailNeeds: [
      {
        title: "Compreender sinais de dificuldade de aprendizagem antes que se agravem",
        detail: "Escuta da família e observação neuropsicopedagógica para mapear habilidades e barreiras escolares.",
      },
      {
        title: "Orientação parental prática para a rotina de estudos",
        detail: "Ferramentas aplicáveis no cotidiano doméstico de famílias de Peruíbe.",
      },
      {
        title: "Apoio à educação inclusiva e diálogo com a escola",
        detail: "Orientações sobre adaptações pedagógicas, PEI e parceria escola–família.",
      },
    ],
    highlightedServiceIds: ["neuropsicopedagogia", "orientacao-parental", "educacao-inclusiva", "familia-escola"],
    relatedGuideSlugs: [
      "como-saber-se-crianca-precisa-de-neuropsicopedagogo",
      "o-que-e-pei-plano-educacional-individualizado-como-pedir",
      "neuropsicopedagogia-acessivel-proposito-social-baixada-santista",
    ],
    neighborSlugs: ["itanhaem", "mongagua", "litoral-sul-sp", "santos"],
    faqs: [
      {
        q: "Existe filial do Núcleo Afetar em Peruíbe?",
        a: "Não. Nossa sede única fica na Vila São Jorge, em Santos – SP, onde recebemos presencialmente famílias de Peruíbe e de toda a Baixada Santista mediante agendamento.",
      },
      {
        q: "Posso tirar dúvidas antes de viajar de Peruíbe até Santos?",
        a: "Sim. Sempre iniciamos com uma conversa de alinhamento pelo WhatsApp (13) 99774-2274 ou e-mail contato@nucleoafetar.com.br para explicar como o programa funciona e confirmar o horário.",
      },
    ],
  },
  {
    slug: "litoral-norte-sp",
    name: "Litoral Norte de São Paulo",
    shortName: "Litoral Norte SP",
    stateLabel: "Litoral Norte – SP",
    group: "litoral-sp",
    groupLabel: "Litoral de São Paulo",
    seoTitle: "Neuropsicopedagogia e Apoio Escolar — Litoral Norte de SP (Atendimento em Santos)",
    metaDescription:
      "Famílias do Litoral Norte de SP (São Sebastião, Caraguatatuba, Ilhabela e Ubatuba) podem agendar atendimento neuropsicopedagógico e orientação parental presencial em Santos.",
    keywords: [
      "neuropsicopedagogia Litoral Norte SP",
      "neuropsicopedagoga São Sebastião Caraguatatuba Ubatuba Ilhabela",
      "orientação parental Litoral Norte São Paulo",
      "educação inclusiva Litoral de São Paulo",
      "apoio escolar autismo TDAH Litoral SP",
    ],
    heroEyebrow: "LITORAL DE SÃO PAULO · LITORAL NORTE",
    heroTitle: "Apoio à aprendizagem para famílias do Litoral Norte",
    heroItalic: "com sede presencial em Santos.",
    heroDescription:
      "Atendemos presencialmente em Santos famílias de São Sebastião, Caraguatatuba, Ilhabela e Ubatuba que planejam a visita para orientação parental, neuropsicopedagogia e inclusão escolar.",
    directAnswer:
      "O Programa Núcleo Afetar atua presencialmente em Santos (Vila São Jorge) e recebe famílias do Litoral Norte de São Paulo — São Sebastião, Caraguatatuba, Ilhabela e Ubatuba — mediante agendamento planejado. Pela Rodovia Rio-Santos (SP-055), famílias que já vêm à Baixada Santista podem agendar neuropsicopedagogia, orientação parental e apoio à vida escolar.",
    localContext: [
      "Em todo o Litoral Norte paulista, famílias de crianças neurodivergentes ou com desafios na alfabetização frequentemente recorrem ao polo da Baixada Santista para ampliar sua rede de apoio educacional. Mantemos total transparência: não possuímos unidade no Litoral Norte nem atendimento online — todo o acolhimento acontece presencialmente em nossa sala em Santos.",
      "Para famílias que vêm de São Sebastião, Caraguatatuba, Ilhabela ou Ubatuba, combinamos previamente o melhor horário de segunda a sexta (8h às 18h) para alinhar a visita a outras agendas na Baixada Santista, focando especialmente em orientação parental, organização da rotina de estudos e parceria família–escola.",
    ],
    accessSummary:
      "Deslocamento pela Rodovia Rio-Santos (SP-055) passando por Bertioga e seguindo pela Rodovia Cônego Domênico Rangoni e Via Anchieta até a Zona Noroeste de Santos (Vila São Jorge).",
    logisticsTable: [
      { label: "Cidades do Litoral Norte", value: "São Sebastião, Caraguatatuba, Ilhabela e Ubatuba (além da conexão com Bertioga)" },
      { label: "Local do atendimento", value: "100% presencial em Rua Domingos José Martins, 501 — Vila São Jorge, Santos – SP" },
      { label: "Rota rodoviária", value: "SP-055 (Rio-Santos) → Rod. Cônego Domênico Rangoni → Via Anchieta → Vila São Jorge (Santos)" },
      { label: "Horário", value: "Segunda a sexta-feira, das 8h às 18h, mediante agendamento prévio" },
      { label: "Contato", value: "WhatsApp (13) 99774-2274 · contato@nucleoafetar.com.br" },
    ],
    coveredPlacesTitle: "Municípios do Litoral Norte contemplados no agendamento em Santos",
    coveredPlaces: [
      "São Sebastião",
      "Caraguatatuba",
      "Ilhabela",
      "Ubatuba",
      "Costa Sul de São Sebastião (Maresias, Boiçucanga, Juquehy)",
      "Conexão com Bertioga",
    ],
    commonLongTailNeeds: [
      {
        title: "Orientação parental planejada para a rotina escolar e doméstica",
        detail: "Encontros presenciais em Santos pensados para dar clareza prática aos responsáveis.",
      },
      {
        title: "Orientações sobre direitos educacionais em SP (PEI, AEE e Lei 14.254/2021)",
        detail: "Como organizar a conversa com escolas municipais, estaduais (SEDUC-SP) e particulares.",
      },
      {
        title: "Escuta qualificada por equipe com experiência em Educação Inclusiva e ABA",
        detail: "Acolhimento sem julgamentos e sem promessas irreais, focado no potencial da criança.",
      },
    ],
    highlightedServiceIds: ["orientacao-parental", "familia-escola", "neuropsicopedagogia", "educacao-inclusiva"],
    relatedGuideSlugs: [
      "direitos-crianca-autista-escola-sp-pei-aee-profissional-apoio",
      "tdah-dislexia-lei-14254-escola-estado-sao-paulo",
      "como-montar-rotina-de-estudos-para-crianca-em-casa",
    ],
    neighborSlugs: ["bertioga", "santos", "litoral-sul-sp", "estado-de-sao-paulo"],
    faqs: [
      {
        q: "Vocês têm atendimento presencial em São Sebastião, Caraguatatuba, Ilhabela ou Ubatuba?",
        a: "Não. Nossa única sede fica na Vila São Jorge, em Santos (SP). Famílias do Litoral Norte podem agendar visitas presenciais em Santos de segunda a sexta, das 8h às 18h.",
      },
      {
        q: "Por que famílias do Litoral Norte procuram o Núcleo Afetar em Santos?",
        a: "Pela combinação de formação em Neuropsicopedagogia, Educação Inclusiva e ABA, vivência prática na rede pública paulista e propósito social transparente.",
      },
    ],
  },
  {
    slug: "litoral-sul-sp",
    name: "Litoral Sul de São Paulo e Vale do Ribeira",
    shortName: "Litoral Sul SP",
    stateLabel: "Litoral Sul – SP",
    group: "litoral-sp",
    groupLabel: "Litoral de São Paulo",
    seoTitle: "Neuropsicopedagogia e Apoio Escolar — Litoral Sul de SP (Atendimento em Santos)",
    metaDescription:
      "Atendimento presencial em Santos (Vila São Jorge) para famílias do Litoral Sul de SP: Mongaguá, Itanhaém, Peruíbe, Iguape, Ilha Comprida, Cananéia, Itariri, Pedro de Toledo e Registro.",
    keywords: [
      "neuropsicopedagogia Litoral Sul SP",
      "neuropsicopedagoga Mongaguá Itanhaém Peruíbe Iguape",
      "apoio escolar Litoral Sul São Paulo",
      "educação inclusiva Vale do Ribeira Litoral Sul",
      "orientação parental Litoral Sul SP",
    ],
    heroEyebrow: "LITORAL DE SÃO PAULO · LITORAL SUL E VALE DO RIBEIRA",
    heroTitle: "Apoio à aprendizagem para todo o Litoral Sul",
    heroItalic: "com atendimento presencial em Santos.",
    heroDescription:
      "Recebemos famílias de Mongaguá, Itanhaém, Peruíbe, Iguape, Ilha Comprida, Cananéia, Itariri, Pedro de Toledo e Registro em nossa sede na Vila São Jorge, em Santos.",
    directAnswer:
      "O Programa Núcleo Afetar atende presencialmente em Santos (Vila São Jorge) famílias de todo o Litoral Sul de São Paulo e Vale do Ribeira — incluindo Mongaguá, Itanhaém, Peruíbe, Iguape, Ilha Comprida, Cananéia, Itariri, Pedro de Toledo e Registro — com acesso pela Rodovia Padre Manoel da Nóbrega (SP-055). O atendimento é 100% presencial mediante agendamento.",
    localContext: [
      "A Rodovia Padre Manoel da Nóbrega (SP-055) conecta todo o Litoral Sul diretamente à entrada da Zona Noroeste de Santos, onde está localizada a nossa sede na Vila São Jorge. Isso permite que famílias de Mongaguá, Itanhaém, Peruíbe e também de municípios do Litoral Sul estendido e Vale do Ribeira cheguem ao atendimento sem enfrentar o trecho central da ilha santista.",
      "Oferecemos um olhar educacional responsável para dificuldades de alfabetização, matemática, atenção, TDAH, autismo e parceria família–escola, sempre respeitando a realidade de deslocamento de cada família.",
    ],
    accessSummary:
      "Conexão direta pela Rodovia Padre Manoel da Nóbrega (SP-055) e ligações com SP-222 / BR-116 até São Vicente e acesso imediato à Vila São Jorge (Zona Noroeste de Santos).",
    logisticsTable: [
      { label: "Municípios abrangidos", value: "Mongaguá, Itanhaém, Peruíbe, Itariri, Pedro de Toledo, Iguape, Ilha Comprida, Cananéia e Registro" },
      { label: "Local do atendimento", value: "Rua Domingos José Martins, 501 — Vila São Jorge, Santos – SP" },
      { label: "Rota principal", value: "SP-055 (Padre Manoel da Nóbrega) → São Vicente → Zona Noroeste (Vila São Jorge, Santos)" },
      { label: "Modalidade e horário", value: "100% presencial em Santos · Segunda a sexta, 8h às 18h, com agendamento" },
      { label: "Contato", value: "WhatsApp (13) 99774-2274 · contato@nucleoafetar.com.br" },
    ],
    coveredPlacesTitle: "Cidades do Litoral Sul e entorno que planejam atendimento em Santos",
    coveredPlaces: [
      "Mongaguá",
      "Itanhaém",
      "Peruíbe",
      "Itariri",
      "Pedro de Toledo",
      "Miracatu",
      "Iguape",
      "Ilha Comprida",
      "Cananéia",
      "Registro",
    ],
    commonLongTailNeeds: [
      {
        title: "Neuropsicopedagogia e compreensão das dificuldades escolares",
        detail: "Entender como a criança aprende e quais adaptações pedagógicas fazem diferença real.",
      },
      {
        title: "Orientação parental e rotina de estudos aplicável em casa",
        detail: "Estratégias claras para responsáveis que vêm do Litoral Sul em visitas planejadas.",
      },
      {
        title: "Apoio à educação inclusiva para crianças com ou sem laudo",
        detail: "Orientações baseadas na LBI, Lei Berenice Piana, Lei 14.254/2021 e realidade escolar paulista.",
      },
    ],
    highlightedServiceIds: ["neuropsicopedagogia", "orientacao-parental", "educacao-inclusiva", "acompanhamento-pedagogico"],
    relatedGuideSlugs: [
      "apoio-escolar-sem-laudo-medico-direitos-sp",
      "crianca-nao-aprende-a-ler-aos-7-anos-o-que-fazer",
      "como-conversar-com-a-escola-sobre-dificuldades-de-aprendizagem",
    ],
    neighborSlugs: ["mongagua", "itanhaem", "peruibe", "litoral-norte-sp"],
    faqs: [
      {
        q: "O atendimento para quem vem de Iguape, Ilha Comprida ou Peruíbe é presencial em Santos?",
        a: "Sim. Todos os atendimentos são presenciais na Vila São Jorge, em Santos (SP). Antes da viagem, conversamos pelo WhatsApp ou e-mail para alinhar horários e objetivos.",
      },
      {
        q: "Vocês possuem páginas específicas para Mongaguá, Itanhaém e Peruíbe?",
        a: "Sim. Temos informações de trajeto e atendimento organizadas para cada uma das 9 cidades da Baixada Santista, além dos hubs do Litoral Norte, Litoral Sul e Estado de São Paulo.",
      },
    ],
  },
  {
    slug: "estado-de-sao-paulo",
    name: "Estado de São Paulo",
    shortName: "Estado de SP",
    stateLabel: "São Paulo – SP",
    group: "estado-sp",
    groupLabel: "Estado de São Paulo",
    seoTitle: "Neuropsicopedagogia, Educação Inclusiva e Orientação Parental — Estado de São Paulo (Sede em Santos)",
    metaDescription:
      "Referência em neuropsicopedagogia, educação inclusiva e orientação parental com sede presencial em Santos (acesso direto pela Anchieta-Imigrantes) e guias práticos para famílias de todo o Estado de SP.",
    keywords: [
      "neuropsicopedagogia Estado de São Paulo",
      "neuropsicopedagoga litoral de São Paulo",
      "orientação parental Grande São Paulo Santos",
      "educação inclusiva SEDUC SP PEI AEE",
      "Lei 17.465 2021 TDAH dislexia São Paulo",
      "apoio escolar autismo TDAH São Paulo",
    ],
    heroEyebrow: "ESTADO DE SÃO PAULO · CAPITAL, ABC, INTERIOR E LITORAL",
    heroTitle: "Apoio à aprendizagem para famílias de São Paulo",
    heroItalic: "acesso direto pela Anchieta-Imigrantes.",
    heroDescription:
      "Nossa sede fica na entrada de Santos (Vila São Jorge), logo ao final da descida do Sistema Anchieta-Imigrantes — acolhendo presencialmente famílias do Litoral, Grande São Paulo, ABC e Interior, além de oferecer guias gratuitos sobre a legislação e a rotina escolar paulista.",
    directAnswer:
      "O Programa Núcleo Afetar tem sede presencial em Santos (Vila São Jorge, junto à Nova Entrada de Santos pela Via Anchieta / Imigrantes) e recebe mediante agendamento famílias da Baixada Santista, de todo o Litoral Paulista, da Capital, do ABC Paulista e do Interior do Estado de São Paulo. Também disponibiliza guias educativos sobre alfabetização, TDAH, autismo, PEI, AEE e legislação educacional paulista (Lei 14.254/2021 e Lei Estadual SP 17.465/2021).",
    localContext: [
      "Muitas famílias da Grande São Paulo e do ABC Paulista (Santo André, São Bernardo do Campo, São Caetano do Sul, Diadema, Mauá) possuem vínculo frequente com a Baixada Santista ou planejam deslocamentos pontuais pela descida da serra. A Vila São Jorge está estrategicamente situada na chegada de Santos pela Via Anchieta (SP-150), dispensando atravessar a ilha até a orla.",
      "Além do atendimento presencial em Santos, construímos nossa Central de Conteúdos com guias práticos e aprofundados voltados à realidade escolar do Estado de São Paulo — incluindo direitos previstos na rede estadual (SEDUC-SP), nas redes municipais e nas escolas privadas sob a LBI (Lei 13.146/2015), Lei Berenice Piana (12.764/2012), Lei Federal 14.254/2021 e Lei Estadual 17.465/2021.",
    ],
    accessSummary:
      "Descida pelo Sistema Anchieta-Imigrantes (SP-150 / SP-160) até a chegada a Santos pela Nova Entrada de Santos / Zona Noroeste, com acesso direto à Vila São Jorge (CEP 11085-800).",
    logisticsTable: [
      { label: "Sede presencial única", value: "Rua Domingos José Martins, 501 — Vila São Jorge, Santos – SP, CEP 11085-800" },
      { label: "Acesso da Capital e ABC", value: "Rod. dos Imigrantes (SP-160) ou Via Anchieta (SP-150) → Nova Entrada de Santos → Vila São Jorge" },
      { label: "Cobertura presencial agendada", value: "Baixada Santista, Litoral Norte, Litoral Sul, Grande SP, ABC Paulista e Interior de SP" },
      { label: "Modalidade", value: "100% presencial em Santos · Segunda a sexta, das 8h às 18h" },
      { label: "Contato", value: "WhatsApp (13) 99774-2274 · contato@nucleoafetar.com.br" },
    ],
    coveredPlacesTitle: "Regiões do Estado de São Paulo atendidas em Santos e nos nossos guias",
    coveredPlaces: [
      "Baixada Santista (9 cidades)",
      "Litoral Norte de SP",
      "Litoral Sul e Vale do Ribeira",
      "São Paulo (Capital)",
      "ABC Paulista (Santo André, São Bernardo, São Caetano, Diadema, Mauá)",
      "Região Metropolitana de São Paulo",
      "Interior de São Paulo (famílias em deslocamento agendado a Santos)",
    ],
    commonLongTailNeeds: [
      {
        title: "Direitos escolares de crianças com autismo, TDAH ou dislexia no Estado de São Paulo",
        detail: "Informações claras sobre LBI, Lei 12.764/2012, Lei 14.254/2021, Lei Estadual SP 17.465/2021, PEI e AEE.",
      },
      {
        title: "Famílias da Grande São Paulo e ABC que frequentam ou se deslocam até Santos",
        detail: "Atendimento presencial agendado na entrada de Santos (Vila São Jorge), sem necessidade de cruzar toda a cidade.",
      },
      {
        title: "Orientação parental e apoio neuropsicopedagógico com propósito social",
        detail: "Equipe formada na rede pública paulista com pós-graduação em Neuropsicopedagogia, Educação Inclusiva e ABA.",
      },
    ],
    highlightedServiceIds: ["neuropsicopedagogia", "orientacao-parental", "educacao-inclusiva", "familia-escola"],
    relatedGuideSlugs: [
      "tdah-dislexia-lei-14254-escola-estado-sao-paulo",
      "direitos-crianca-autista-escola-sp-pei-aee-profissional-apoio",
      "apoio-escolar-sem-laudo-medico-direitos-sp",
      "diferenca-entre-psicopedagogo-e-neuropsicopedagogo",
    ],
    neighborSlugs: ["santos", "cubatao", "litoral-norte-sp", "litoral-sul-sp"],
    faqs: [
      {
        q: "O Núcleo Afetar atende famílias da Capital ou do ABC Paulista?",
        a: "Sim, de forma 100% presencial na nossa sede em Santos (Vila São Jorge), mediante agendamento prévio. Como ficamos logo na entrada de Santos pela Via Anchieta, o acesso pela Anchieta-Imigrantes é bastante direto.",
      },
      {
        q: "Vocês oferecem atendimento online para o interior de São Paulo?",
        a: "Atualmente não realizamos atendimentos online. Mantemos atendimento 100% presencial em Santos e publicamos guias educacionais gratuitos em nossa Central de Conteúdos para apoiar famílias em todo o Estado de São Paulo.",
      },
      {
        q: "Os guias de direitos escolares valem para escolas públicas e particulares de São Paulo?",
        a: "Sim. As leis federais citadas (LDB, LBI 13.146/2015, Lei 12.764/2012 e Lei 14.254/2021) aplicam-se tanto às redes públicas quanto às particulares; já a Lei Estadual nº 17.465/2021 e as diretrizes da SEDUC-SP tratam especificamente da rede do Estado de São Paulo.",
      },
    ],
  },
];

export function getRegionBySlug(slug: string): RegionPageData | undefined {
  return regionPages.find((region) => region.slug === slug);
}

export const baixadaRegions = regionPages.filter((r) => r.group === "baixada-santista");
export const macroRegions = regionPages.filter((r) => r.group !== "baixada-santista");
