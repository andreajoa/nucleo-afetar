export const SITE_NAME = "Programa Núcleo Afetar";
export const SITE_SHORT_NAME = "Núcleo Afetar";
export const SITE_TAGLINE = "Onde existe vínculo, existem caminhos para aprender.";
export const INSTAGRAM = "https://www.instagram.com/neuromargarethapoio/";
export const INSTAGRAM_NUCLEO = "https://www.instagram.com/nucleoafetar/";
export const EMAIL = "contato@nucleoafetar.com.br";
export const WHATSAPP = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5513997742274").replace(/\D/g, "");
export const PHONE_DISPLAY = "(13) 99774-2274";
export const PHONE_E164 = "+55-13-99774-2274";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.nucleoafetar.com.br").replace(/\/$/, "");
export const CONTENT_UPDATED_AT = "2026-12-08";

export const ADDRESS = {
  street: "Rua Domingos José Martins, 501",
  neighborhood: "Vila São Jorge",
  zone: "Zona Noroeste",
  city: "Santos",
  state: "SP",
  postalCode: "11085-800",
  country: "BR",
  full: "Rua Domingos José Martins, 501 — Vila São Jorge, Santos – SP, CEP 11085-800",
  mapsQuery: "Rua Domingos José Martins, 501, Vila São Jorge, Santos, SP, Brasil",
  latitude: -23.9488,
  longitude: -46.3685,
} as const;

export const OPENING_HOURS_TEXT = "Segunda a sexta, das 8h às 18h, mediante agendamento prévio";
export const SERVICE_DELIVERY_NOTE =
  "Atendimento 100% presencial na sede em Vila São Jorge, Santos (SP), recebendo famílias de toda a Baixada Santista, do Litoral de São Paulo e do Estado de São Paulo mediante agendamento.";
export const EDUCATIONAL_SCOPE_NOTICE =
  "O Programa Núcleo Afetar oferece apoio educacional, neuropsicopedagógico e orientação familiar. As atividades não substituem avaliação, diagnóstico ou tratamento médico, psicológico, fonoaudiológico ou de outras áreas da saúde.";

export const WHATSAPP_DEFAULT_MESSAGE =
  "Olá! Gostaria de saber mais sobre os atendimentos presenciais do Programa Núcleo Afetar em Santos.";

export function buildWhatsAppUrl(message: string = WHATSAPP_DEFAULT_MESSAGE): string {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export const regions = [
  "Santos",
  "São Vicente",
  "Praia Grande",
  "Guarujá",
  "Cubatão",
  "Bertioga",
  "Mongaguá",
  "Itanhaém",
  "Peruíbe",
] as const;

export const LITORAL_NORTE_CITIES = [
  "São Sebastião",
  "Caraguatatuba",
  "Ilhabela",
  "Ubatuba",
] as const;

export const LITORAL_SUL_VALE_CITIES = [
  "Mongaguá",
  "Itanhaém",
  "Peruíbe",
  "Iguape",
  "Ilha Comprida",
  "Cananéia",
  "Itariri",
  "Pedro de Toledo",
  "Registro",
] as const;

export const ALL_SERVED_CITIES = [
  ...regions,
  ...LITORAL_NORTE_CITIES,
  "Iguape",
  "Ilha Comprida",
  "Cananéia",
  "Itariri",
  "Pedro de Toledo",
  "Registro",
  "São Paulo",
  "Santo André",
  "São Bernardo do Campo",
  "São Caetano do Sul",
  "Diadema",
  "Mauá",
] as const;

export type ServiceItem = {
  id: string;
  number: string;
  short: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  description: string;
  detail: string;
  icon: string;
  directAnswer: string;
  need: string;
  process: string;
  homePrep: string;
  whoIsItFor: string[];
  whatItIsNot: string;
  comparisonRows: { aspect: string; summary: string }[];
  faqs: { q: string; a: string }[];
  relatedGuideSlugs: string[];
};

export const services: ServiceItem[] = [
  {
    id: "neuropsicopedagogia",
    number: "01",
    short: "Neuropsicopedagogia",
    title: "Atendimento neuropsicopedagógico",
    seoTitle: "Neuropsicopedagogia em Santos, Baixada Santista e Litoral de SP",
    metaDescription:
      "Atendimento neuropsicopedagógico presencial em Santos (Vila São Jorge) para crianças da Baixada Santista, Litoral e Estado de SP. Apoio em aprendizagem, TDAH, autismo e alfabetização.",
    description:
      "Compreendemos como a criança aprende, identificamos habilidades e dificuldades e construímos estratégias individualizadas para favorecer sua aprendizagem.",
    detail:
      "Observação, avaliação de habilidades relacionadas à aprendizagem e planejamento de intervenções com objetivos possíveis, respeitando a singularidade de cada criança.",
    icon: "brain",
    directAnswer:
      "O atendimento neuropsicopedagógico do Programa Núcleo Afetar observa como a criança processa atenção, memória, linguagem escrita, raciocínio e funções executivas para planejar intervenções educacionais individualizadas. Acontece presencialmente em Santos (Vila São Jorge), de segunda a sexta (8h–18h), recebendo famílias de toda a Baixada Santista, Litoral e Estado de São Paulo.",
    need:
      "Quando a família percebe dificuldades persistentes para alfabetizar, compreender textos, lidar com números, manter a atenção nas tarefas escolares ou organizar o que foi estudado — com ou sem diagnóstico médico —, o atendimento neuropsicopedagógico ajuda a mapear como a criança aprende e qual caminho educacional faz mais sentido.",
    process:
      "O percurso começa pela escuta cuidadosa da família e pela compreensão da trajetória escolar da criança. Em seguida, realizamos observação pedagógica e neuropsicopedagógica das habilidades de aprendizagem para definir metas possíveis e atividades individualizadas. Cada processo respeita o ritmo da criança, sem promessas padronizadas ou prazos iguais.",
    homePrep:
      "Antes do primeiro contato, observe em quais atividades a criança demonstra mais facilidade e onde surgem bloqueios ou frustração, além de estratégias que a escola já aplica. Não é necessário enviar laudos no formulário inicial: documentos escolares ou relatórios são conversados com a equipe no momento apropriado.",
    whoIsItFor: [
      "Crianças com dificuldades persistentes na alfabetização, leitura, escrita ou matemática",
      "Estudantes com sinais ou diagnóstico de TEA (autismo), TDAH, dislexia, discalculia ou deficiência",
      "Crianças sem laudo que apresentam bloqueios escolares, desorganização ou lentidão nas tarefas",
      "Famílias de Santos, São Vicente, Praia Grande, Guarujá, Cubatão, Bertioga, Mongaguá, Itanhaém, Peruíbe, Litoral e Estado de SP que podem comparecer presencialmente em Santos",
    ],
    whatItIsNot:
      "Não emite diagnóstico médico (CID) nem substitui consultas com neuropediatra, psiquiatra infantil, psicólogo clínico ou fonoaudiólogo. Quando a observação educacional indica necessidade de avaliação em saúde, a família recebe orientação clara para buscar profissionais habilitados.",
    comparisonRows: [
      { aspect: "Natureza do trabalho", summary: "Educacional e neuropsicopedagógica, baseada na relação entre cérebro, desenvolvimento e aprendizagem" },
      { aspect: "Exige laudo médico?", summary: "Não. Crianças com ou sem diagnóstico podem ser acolhidas após conversa inicial" },
      { aspect: "Modalidade e local", summary: "100% presencial na Vila São Jorge, Santos (SP), mediante agendamento" },
      { aspect: "Público regional", summary: "Famílias de Santos, toda a Baixada Santista, Litoral Norte/Sul e Estado de SP" },
    ],
    faqs: [
      {
        q: "Precisa de laudo médico para iniciar a neuropsicopedagogia em Santos?",
        a: "Não. O atendimento neuropsicopedagógico educacional pode começar a partir das dificuldades observadas pela família ou pela escola, mesmo sem laudo fechado.",
      },
      {
        q: "Qual a diferença entre neuropsicopedagogia e reforço escolar?",
        a: "O reforço escolar retoma conteúdos curriculares específicos (como leitura ou matemática). A neuropsicopedagogia investiga processos cognitivos e pedagógicos subjacentes — atenção, memória, planejamento e autorregulação — para construir estratégias personalizadas de aprendizagem.",
      },
      {
        q: "Famílias de São Vicente, Praia Grande, Guarujá, Cubatão ou do Litoral Sul podem ser atendidas?",
        a: "Sim. Nossa sala fica na Vila São Jorge, Zona Noroeste de Santos, na divisa com São Vicente e com acesso direto pela Nova Entrada de Santos, Via Anchieta e SP-055. Todos os atendimentos acontecem presencialmente mediante agendamento.",
      },
    ],
    relatedGuideSlugs: [
      "diferenca-entre-psicopedagogo-e-neuropsicopedagogo",
      "como-saber-se-crianca-precisa-de-neuropsicopedagogo",
      "crianca-nao-aprende-a-ler-aos-7-anos-o-que-fazer",
    ],
  },
  {
    id: "orientacao-parental",
    number: "02",
    short: "Orientação parental",
    title: "Orientação parental",
    seoTitle: "Orientação Parental em Santos, Baixada Santista e Litoral de SP",
    metaDescription:
      "Orientação parental presencial em Santos (SP) para famílias da Baixada Santista e Litoral Paulista: rotina de estudos, autonomia, lição de casa e parceria com a escola.",
    description:
      "Escuta e estratégias práticas para que as famílias encontrem caminhos mais seguros na rotina, na autonomia e no acompanhamento dos filhos.",
    detail:
      "Conversas acolhedoras e orientações claras para situações da vida cotidiana, em diálogo com as necessidades de cada família.",
    icon: "heart",
    directAnswer:
      "A orientação parental do Programa Núcleo Afetar oferece escuta sem julgamentos e estratégias práticas para pais e responsáveis lidarem com rotina de estudos, lição de casa, autonomia e comunicação com a escola. Os encontros são presenciais em Santos (Vila São Jorge), abertos a famílias de toda a Baixada Santista, Litoral e Estado de São Paulo.",
    need:
      "Muitas famílias sentem desgaste diário na hora da lição de casa, insegurança para estabelecer limites com acolhimento ou dúvidas sobre como apoiar uma criança neurodivergente ou com dificuldades escolares. A orientação parental transforma angústia em acordos possíveis para a rotina real da casa.",
    process:
      "A equipe escuta o contexto da família — horários, rede de apoio, demandas escolares e perfil da criança — e constrói combinados concretos: previsibilidade visual, pausas planejadas, comunicação clara e estratégias para fortalecer a autonomia sem transformar o estudo em conflito constante.",
    homePrep:
      "Escolha uma ou duas situações recorrentes do cotidiano para trazer ao encontro, como a resistência para iniciar a lição, dificuldade em transições de rotina ou dúvidas sobre como dialogar com professores. Não é preciso chegar com tudo organizado.",
    whoIsItFor: [
      "Pais, mães e responsáveis que enfrentam desgastes diários na hora da lição de casa",
      "Famílias de crianças autistas (TEA) ou com TDAH buscando previsibilidade e autonomia no dia a dia",
      "Responsáveis que desejam alinhar rotina doméstica com o que a escola pede",
      "Famílias de Santos, São Vicente, Praia Grande, Guarujá, Cubatão, Litoral e SP que possam agendar encontro presencial em Santos",
    ],
    whatItIsNot:
      "A orientação parental tem foco educacional e familiar ligado ao desenvolvimento e à aprendizagem. Não substitui psicoterapia individual ou terapia familiar clínica.",
    comparisonRows: [
      { aspect: "Foco principal", summary: "Rotina doméstica, hábitos de estudo, autonomia infantil e comunicação família–escola" },
      { aspect: "Quem participa", summary: "Pais, mães, avós ou adultos responsáveis pela criança" },
      { aspect: "Modalidade", summary: "Presencial na sede em Santos (Vila São Jorge), mediante agendamento" },
      { aspect: "Abordagem", summary: "Escuta respeitosa, estratégias práticas e adaptadas à realidade de cada lar" },
    ],
    faqs: [
      {
        q: "A orientação parental serve apenas para famílias de crianças com diagnóstico?",
        a: "Não. Qualquer família que precise de apoio prático para organizar estudos, fortalecer a autonomia ou melhorar o diálogo escolar pode procurar a orientação parental.",
      },
      {
        q: "A criança precisa participar dos encontros de orientação parental?",
        a: "Os encontros de orientação parental são voltados prioritariamente aos adultos responsáveis, para que possam falar com tranquilidade sobre desafios e dúvidas. A equipe combina previamente o formato mais adequado para cada caso.",
      },
    ],
    relatedGuideSlugs: [
      "crianca-com-tdah-nao-consegue-fazer-licao-de-casa",
      "como-montar-rotina-de-estudos-para-crianca-em-casa",
      "como-conversar-com-a-escola-sobre-dificuldades-de-aprendizagem",
    ],
  },
  {
    id: "acompanhamento-pedagogico",
    number: "03",
    short: "Acompanhamento pedagógico",
    title: "Acompanhamento pedagógico",
    seoTitle: "Acompanhamento Pedagógico em Santos e Baixada Santista (SP)",
    metaDescription:
      "Acompanhamento pedagógico individualizado em Santos (SP) para crianças de toda a Baixada Santista e Litoral de SP. Planejamento contínuo de aprendizagem no ritmo da criança.",
    description:
      "Olhar atento às necessidades escolares, com planejamento de propostas que ajudem cada estudante a avançar no seu percurso.",
    detail:
      "Acompanhamento das demandas educacionais com atividades pensadas a partir das habilidades já desenvolvidas e das que ainda precisam ser construídas.",
    icon: "book",
    directAnswer:
      "O acompanhamento pedagógico do Núcleo Afetar oferece suporte educacional contínuo para crianças que precisam consolidar habilidades escolares, organização de estudos e autonomia ao longo do ano letivo. Realizado presencialmente em Santos (SP), atende famílias da Baixada Santista, Litoral Paulista e Estado de São Paulo.",
    need:
      "Diferente de uma ajuda pontual antes de uma prova, o acompanhamento pedagógico apoia crianças que precisam de continuidade para organizar cadernos, compreender enunciados, consolidar a leitura e construir segurança para participar da sala de aula.",
    process:
      "Partimos do que o estudante já domina para planejar propostas graduais que enfrentam as lacunas reais do percurso escolar. Observamos o avanço ao longo das semanas, ajustamos materiais e mantemos conversa aberta com a família sobre cada conquista.",
    homePrep:
      "Conte como funciona o ano escolar da criança, quais matérias ou tarefas geram maior insegurança e qual é a rotina fora da escola. Se a equipe solicitar, cadernos ou atividades recentes ajudam a visualizar o momento pedagógico.",
    whoIsItFor: [
      "Estudantes do Ensino Fundamental que acumulam lacunas de anos anteriores",
      "Crianças que precisam criar método de estudo, leitura de enunciados e autonomia",
      "Famílias que buscam acompanhamento contínuo e individualizado na Baixada Santista e Litoral de SP",
    ],
    whatItIsNot:
      "Não é aula particular padronizada nem linha de produção de tarefas prontas: o objetivo é ensinar a criança a compreender e avançar com autonomia.",
    comparisonRows: [
      { aspect: "Horizonte", summary: "Contínuo ao longo do percurso escolar, com metas graduais e revisões" },
      { aspect: "Diferencial", summary: "Planejamento individualizado a partir das potencialidades da criança" },
      { aspect: "Local", summary: "Presencial em Vila São Jorge, Santos – SP, segunda a sexta (8h–18h)" },
    ],
    faqs: [
      {
        q: "Quando escolher acompanhamento pedagógico em vez de reforço escolar?",
        a: "Escolha acompanhamento pedagógico quando a necessidade envolve construção contínua de base, organização, hábitos de estudo e autonomia ao longo do ano; escolha reforço escolar quando o foco principal é retomar conteúdos específicos como alfabetização ou matemática.",
      },
      {
        q: "O acompanhamento pedagógico substitui a escola regular?",
        a: "Não. Ele complementa e fortalece a aprendizagem construída na escola regular, respeitando o ritmo de cada estudante.",
      },
    ],
    relatedGuideSlugs: [
      "reforco-escolar-ou-acompanhamento-pedagogico-qual-escolher",
      "como-montar-rotina-de-estudos-para-crianca-em-casa",
      "crianca-nao-aprende-a-ler-aos-7-anos-o-que-fazer",
    ],
  },
  {
    id: "reforco-escolar",
    number: "04",
    short: "Reforço escolar",
    title: "Reforço escolar",
    seoTitle: "Reforço Escolar e Alfabetização em Santos e Baixada Santista",
    metaDescription:
      "Reforço escolar individualizado em Santos (SP) para alfabetização, leitura, escrita e matemática. Atendimento presencial para famílias da Baixada Santista e Litoral de SP.",
    description:
      "Apoio em alfabetização, leitura, escrita, matemática e outros conteúdos, respeitando o ritmo e o momento de aprendizagem.",
    detail:
      "Atividades de apoio aos conteúdos escolares, sem comparações e sem propostas iguais para todas as crianças.",
    icon: "pencil",
    directAnswer:
      "O reforço escolar do Programa Núcleo Afetar apoia crianças em alfabetização, leitura, produção escrita, interpretação e matemática com atividades individualizadas e sem comparações. O atendimento é presencial em Santos (Vila São Jorge), atendendo famílias de Santos, São Vicente, Praia Grande, Guarujá, Cubatão e todo o Litoral de SP.",
    need:
      "Dificuldades na alfabetização, troca frequente de letras, resistência para ler em voz alta, insegurança na interpretação de problemas ou travas em operações matemáticas são sinais frequentes de que a criança precisa retomar a base com acolhimento e tempo dedicado.",
    process:
      "Identificamos exatamente em qual etapa o conteúdo deixou de fazer sentido e propomos atividades concretas, lúdicas e graduais, evitando repetições mecânicas que aumentam a frustração. O ritmo de cada estudante guia o avanço.",
    homePrep:
      "Ao conversar com a equipe, informe a idade, o ano escolar e os conteúdos em que percebe maior dificuldade (por exemplo, junção silábica, leitura fluente, tabuada ou resolução de problemas).",
    whoIsItFor: [
      "Crianças em fase de alfabetização ou que avançaram de série ainda sem consolidar leitura e escrita",
      "Estudantes com dificuldade em matemática básica, raciocínio lógico e interpretação de textos",
      "Famílias da Baixada Santista e Litoral Paulista que buscam reforço acolhedor e individualizado em Santos",
    ],
    whatItIsNot:
      "Não é um espaço para fazer a lição de casa no lugar da criança nem aula expositiva igual para turmas cheias.",
    comparisonRows: [
      { aspect: "Conteúdos centrais", summary: "Alfabetização, leitura, escrita, interpretação e matemática" },
      { aspect: "Formato", summary: "Atendimento individualizado e acolhedor, sem comparações entre crianças" },
      { aspect: "Localização", summary: "Rua Domingos José Martins, 501 — Vila São Jorge, Santos (SP)" },
    ],
    faqs: [
      {
        q: "Meu filho tem 7 ou 8 anos e ainda não lê: o reforço escolar ajuda?",
        a: "Sim, e na primeira conversa avaliamos junto com a família se o reforço escolar já atende ou se vale combinar com um olhar neuropsicopedagógico para investigar habilidades como consciência fonológica, atenção e memória.",
      },
      {
        q: "Vocês atendem dificuldades em matemática e sinais de discalculia?",
        a: "Sim. Trabalhamos senso numérico, compreensão concreta das operações e resolução de problemas passo a passo, encaminhando para avaliação especializada em saúde se houver indícios clínicos.",
      },
    ],
    relatedGuideSlugs: [
      "crianca-nao-aprende-a-ler-aos-7-anos-o-que-fazer",
      "dificuldade-em-matematica-e-discalculia-na-infancia",
      "reforco-escolar-ou-acompanhamento-pedagogico-qual-escolher",
    ],
  },
  {
    id: "intervencoes",
    number: "05",
    short: "Intervenções individualizadas",
    title: "Intervenções pedagógicas individualizadas",
    seoTitle: "Intervenções Pedagógicas Individualizadas em Santos e Litoral SP",
    metaDescription:
      "Intervenções pedagógicas individualizadas presenciais em Santos (SP) focadas em atenção, memória, organização, funções executivas e autonomia escolar.",
    description:
      "Atividades que favorecem atenção, memória, organização e outras habilidades relacionadas à aprendizagem e à participação escolar.",
    detail:
      "Planejamento pedagógico com objetivos específicos, materiais adaptados e acompanhamento do processo ao longo do tempo.",
    icon: "sparkles",
    directAnswer:
      "As intervenções pedagógicas individualizadas do Núcleo Afetar trabalham habilidades essenciais para aprender — como atenção sustentada, memória operacional, organização, planejamento e autorregulação nas tarefas escolares — com materiais adaptados e metas claras, presencialmente em Santos (SP).",
    need:
      "Algumas crianças conhecem parte do conteúdo, mas se perdem ao iniciar uma atividade, esquecem instruções de dois passos, desistem diante de tarefas longas ou têm dificuldade para organizar tempo e materiais. As intervenções miram diretamente essas funções ligadas à aprendizagem.",
    process:
      "Definimos objetivos específicos com a família, selecionamos jogos, recursos visuais e atividades estruturadas para desenvolver cada habilidade na prática e revisamos o plano periodicamente conforme a criança ganha autonomia.",
    homePrep:
      "Anote exemplos concretos do dia a dia escolar e doméstico — por exemplo, se a criança começa várias atividades sem terminar ou precisa de pistas visuais para lembrar a sequência de tarefas.",
    whoIsItFor: [
      "Crianças que se distraem facilmente ou têm dificuldade para concluir atividades escolares",
      "Estudantes com desafios em funções executivas (organização, planejamento, memória de trabalho)",
      "Crianças neurodivergentes (TEA, TDAH) ou com dificuldades de aprendizagem que se beneficiam de materiais adaptados",
    ],
    whatItIsNot:
      "São intervenções de natureza pedagógica e educacional; não substituem terapia ocupacional, psicologia clínica ou fonoaudiologia.",
    comparisonRows: [
      { aspect: "Habilidades trabalhadas", summary: "Atenção, memória, organização, planejamento e autonomia nas tarefas" },
      { aspect: "Recursos", summary: "Materiais adaptados, jogos cognitivo-pedagógicos e pistas visuais" },
      { aspect: "Atendimento", summary: "Presencial em Santos (Vila São Jorge), mediante agendamento" },
    ],
    faqs: [
      {
        q: "Intervenções pedagógicas ajudam crianças com TDAH?",
        a: "Sim. Embora não substituam o acompanhamento médico ou psicológico, intervenções pedagógicas estruturadas ajudam a criança a usar ferramentas concretas de organização, divisão de tarefas e manutenção da atenção nos estudos.",
      },
    ],
    relatedGuideSlugs: [
      "crianca-com-tdah-nao-consegue-fazer-licao-de-casa",
      "autismo-ou-tdah-na-escola-como-apoiar-a-aprendizagem",
      "como-saber-se-crianca-precisa-de-neuropsicopedagogo",
    ],
  },
  {
    id: "educacao-inclusiva",
    number: "06",
    short: "Educação inclusiva",
    title: "Apoio à educação inclusiva",
    seoTitle: "Apoio à Educação Inclusiva em Santos, Baixada Santista e SP",
    metaDescription:
      "Apoio à educação inclusiva presencial em Santos (SP) para crianças autistas (TEA), com TDAH ou deficiência. Adaptações pedagógicas, PEI e parceria com famílias de SP e Litoral.",
    description:
      "Recursos pedagógicos e adaptações para ampliar as oportunidades de participação e aprendizagem de crianças com diferentes necessidades.",
    detail:
      "Construção de estratégias e materiais que consideram barreiras de aprendizagem e participação, em parceria com a família e, quando pertinente, a escola.",
    icon: "people",
    directAnswer:
      "O apoio à educação inclusiva do Programa Núcleo Afetar cria recursos pedagógicos acessíveis, adaptações de atividades e estratégias de participação para crianças autistas (TEA), com TDAH, com deficiência ou barreiras específicas de aprendizagem. O atendimento é presencial em Santos (SP), conduzido por profissionais com vivência prática na Educação Especial da rede pública.",
    need:
      "Quando atividades padronizadas, excesso de estímulos ou falta de recursos visuais impedem a criança de participar das aulas, o apoio à educação inclusiva ajuda a identificar barreiras e construir adaptações que respeitam o jeito de aprender de cada estudante.",
    process:
      "Observamos as potencialidades, formas de comunicação e barreiras enfrentadas pela criança, elaboramos materiais pedagógicos adaptados e apoiamos a família na compreensão de instrumentos escolares como o PEI (Plano Educacional Individualizado) e o AEE (Atendimento Educacional Especializado).",
    homePrep:
      "Conte em quais momentos a participação da criança fica comprometida e quais recursos (como rotinas visuais, atividades fragmentadas ou interesses específicos) já demonstraram ajudar.",
    whoIsItFor: [
      "Crianças autistas (TEA), com TDAH, deficiência intelectual, física ou dificuldades complexas de aprendizagem",
      "Famílias de redes municipais, estaduais (SEDUC-SP) ou particulares da Baixada Santista, Litoral e Estado de SP",
      "Responsáveis que buscam apoio educacional para tornar o estudo mais acessível e respeitoso",
    ],
    whatItIsNot:
      "Não substitui o dever legal da escola regular de ofertar AEE, PEI e acessibilidade (LBI — Lei 13.146/2015 e Lei 12.764/2012), nem oferece assessoria jurídica.",
    comparisonRows: [
      { aspect: "Base prática", summary: "Experiência real da equipe na Educação Especial e no ensino regular público" },
      { aspect: "Foco", summary: "Remoção de barreiras pedagógicas, materiais adaptados e participação real" },
      { aspect: "Localização", summary: "Presencial em Santos (Vila São Jorge), atendendo todo o Litoral e SP" },
    ],
    faqs: [
      {
        q: "O Núcleo Afetar atende crianças autistas (TEA) na Baixada Santista?",
        a: "Sim. A equipe tem experiência prática na Educação Especial, formação em Educação Inclusiva e ABA aplicada ao contexto educacional, acolhendo crianças autistas e suas famílias em Santos.",
      },
      {
        q: "Vocês ajudam a família a entender o PEI e o AEE nas escolas de São Paulo?",
        a: "Sim. Dentro do escopo educacional, orientamos famílias sobre como dialogar com a escola a respeito de adaptações pedagógicas, PEI e AEE, sempre respeitando as atribuições da instituição escolar.",
      },
    ],
    relatedGuideSlugs: [
      "direitos-crianca-autista-escola-sp-pei-aee-profissional-apoio",
      "o-que-e-pei-plano-educacional-individualizado-como-pedir",
      "autismo-ou-tdah-na-escola-como-apoiar-a-aprendizagem",
    ],
  },
  {
    id: "familia-escola",
    number: "07",
    short: "Família e escola",
    title: "Orientação sobre a vida escolar",
    seoTitle: "Orientação Família e Escola em Santos, Baixada Santista e SP",
    metaDescription:
      "Orientação sobre a vida escolar presencial em Santos (SP): diálogo construtivo entre família e escola, compreensão de dificuldades escolares e organização de reuniões.",
    description:
      "Apoio às famílias para compreender os desafios escolares e fortalecer o diálogo com quem participa da aprendizagem da criança.",
    detail:
      "Orientações para favorecer uma parceria construtiva entre família, escola e profissionais, com foco nas necessidades reais da criança.",
    icon: "message",
    directAnswer:
      "A orientação sobre a vida escolar ajuda pais e responsáveis a decifrarem bilhetes, relatórios pedagógicos e dificuldades em sala de aula, preparando conversas construtivas e objetivas com coordenação e professores. O atendimento é presencial em Santos (SP) para famílias da Baixada Santista, Litoral e Estado de São Paulo.",
    need:
      "Muitas famílias saem de reuniões escolares confusas, sobrecarregadas ou sem saber que perguntas fazer para ajudar o filho. Essa orientação traduz o vocabulário pedagógico e organiza um plano de diálogo respeitoso com a escola.",
    process:
      "Escutamos o histórico escolar, analisamos junto à família os pontos de atenção trazidos pelos professores e estruturamos pautas claras para reuniões escolares, com foco nas necessidades educacionais reais da criança.",
    homePrep:
      "Traga suas principais dúvidas sobre o boletim, observações da professora ou pontos que gostaria de alinhar na próxima reunião escolar.",
    whoIsItFor: [
      "Famílias que receberam sinalização da escola sobre atenção, comportamento ou alfabetização",
      "Responsáveis que querem construir uma parceria produtiva com a escola pública ou particular",
      "Pais que precisam entender pedidos de avaliação, adaptações ou reuniões de acompanhamento",
    ],
    whatItIsNot:
      "Não é mediação jurídica nem intervenção administrativa dentro da escola; é orientação educacional à família para fortalecer o diálogo colaborativo.",
    comparisonRows: [
      { aspect: "Objetivo", summary: "Transformar ruídos entre casa e escola em parceria focada na criança" },
      { aspect: "Escopo", summary: "Orientação educacional sobre reuniões, relatórios escolares e adaptações" },
      { aspect: "Atendimento", summary: "Presencial em Santos (Vila São Jorge), mediante agendamento" },
    ],
    faqs: [
      {
        q: "A escola sugeriu procurar avaliação para meu filho, mas não sei por onde começar. Vocês orientam?",
        a: "Sim. Na primeira conversa ouvimos o que a escola observou e ajudamos a família a organizar os próximos passos educacionais e, quando pertinente, entender quais especialidades de saúde conversar com o pediatra.",
      },
    ],
    relatedGuideSlugs: [
      "como-conversar-com-a-escola-sobre-dificuldades-de-aprendizagem",
      "apoio-escolar-sem-laudo-medico-direitos-sp",
      "tdah-dislexia-lei-14254-escola-estado-sao-paulo",
    ],
  },
];

export const faqs = [
  {
    q: "O Núcleo Afetar atende apenas crianças autistas?",
    a: "Não. O programa acolhe crianças com diferentes necessidades de aprendizagem, incluindo crianças autistas (TEA), com TDAH, dislexia, discalculia, deficiência e também aquelas que apresentam dificuldades escolares sem diagnóstico ou laudo fechado.",
  },
  {
    q: "Onde o Programa Núcleo Afetar atua e quais cidades são atendidas?",
    a: "Todos os atendimentos acontecem de forma 100% presencial na nossa sede na Rua Domingos José Martins, 501 — Vila São Jorge (Zona Noroeste), Santos – SP, CEP 11085-800, mediante agendamento. Recebemos famílias de todas as 9 cidades da Baixada Santista (Santos, São Vicente, Praia Grande, Guarujá, Cubatão, Bertioga, Mongaguá, Itanhaém e Peruíbe), de todo o Litoral de São Paulo (Litoral Norte e Litoral Sul) e também do restante do Estado de São Paulo que se deslocam até Santos.",
  },
  {
    q: "O Núcleo Afetar oferece atendimento online?",
    a: "Não. Nosso atendimento é 100% presencial em Santos (Vila São Jorge), de segunda a sexta, das 8h às 18h, com horário agendado. O primeiro contato para tirar dúvidas e verificar disponibilidade pode ser feito pelo WhatsApp (13) 99774-2274, pelo formulário do site ou pelo e-mail contato@nucleoafetar.com.br.",
  },
  {
    q: "É necessário ter laudo médico ou diagnóstico para buscar apoio?",
    a: "Não é necessário ter laudo para conversar sobre dificuldades de aprendizagem e iniciar um apoio educacional. A equipe avalia cada demanda de forma individualizada a partir do relato da família e da observação pedagógica.",
  },
  {
    q: "Como saber qual atendimento procurar (neuropsicopedagogia, reforço escolar ou orientação parental)?",
    a: "Você não precisa chegar com a modalidade definida. A primeira conversa ajuda a compreender a rotina da criança, o que acontece na escola e qual caminho educacional faz mais sentido — seja neuropsicopedagogia, acompanhamento pedagógico, reforço escolar, educação inclusiva ou orientação parental.",
  },
  {
    q: "O acompanhamento do Núcleo Afetar substitui consultas médicas ou terapias de saúde?",
    a: "Não. As atividades do programa têm natureza educacional e de apoio à aprendizagem. Quando a observação indica necessidade de avaliação ou acompanhamento clínico, a família é orientada a buscar profissionais de saúde habilitados, como neuropediatra, psicólogo ou fonoaudiólogo.",
  },
  {
    q: "Como funcionam as contribuições e o propósito social do programa?",
    a: "O Programa Núcleo Afetar nasceu da educação pública com propósito social para ampliar o acesso ao apoio à aprendizagem. As possibilidades de participação e eventuais contribuições acessíveis para manutenção das atividades são explicadas diretamente à família na conversa inicial, com transparência e conforme a disponibilidade do programa.",
  },
  {
    q: "Como chegar à Vila São Jorge (Santos) vindo de São Vicente, Praia Grande, Cubatão, Guarujá ou da Capital?",
    a: "A Vila São Jorge fica na Zona Noroeste de Santos, na divisa imediata com São Vicente e junto aos acessos da Nova Entrada de Santos, Via Anchieta (SP-150), Rodovia dos Imigrantes (SP-160), Rodovia Padre Manoel da Nóbrega (SP-055) e Rodovia Cônego Domênico Rangoni — o que facilita o trajeto tanto para cidades vizinhas do Litoral quanto para famílias que descem a serra a partir de São Paulo e do ABC.",
  },
  {
    q: "O que a família precisa levar ou informar no primeiro contato?",
    a: "Basta o nome do adulto responsável, cidade onde mora, um canal de retorno e um breve resumo da situação escolar. Por segurança e privacidade, não pedimos laudos médicos nem dados sensíveis da criança no formulário do site; documentos escolares relevantes são combinados posteriormente com a equipe.",
  },
  {
    q: "Qual é a formação da equipe do Programa Núcleo Afetar?",
    a: "O programa é conduzido por três educadoras com trajetória na rede pública: Margareth Almeida (pedagoga, neuropsicopedagoga, pós-graduada em Neuropsicopedagogia, Educação Inclusiva e ABA, mestranda em Educação Inclusiva), Karen Cristina Soares da Silva (pedagoga e profissional de apoio à educação inclusiva) e Julia Cerqueira Pedrosa (profissional de apoio à educação inclusiva e estudante de Pedagogia, com formação complementar em ABA).",
  },
] as const;

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  tags: string;
  bio: string;
  initial: string;
  portrait: string;
  credentials: string[];
  knowsAbout: string[];
  sameAs?: string[];
};

export const team: TeamMember[] = [
  {
    id: "margareth-almeida",
    name: "Margareth Almeida",
    role: "Pedagoga e neuropsicopedagoga",
    tags: "Educação Inclusiva · ABA · Orientação parental",
    bio: "Com mais de dez anos na Educação, atua no ensino regular e na Educação Especial da rede pública. É pós-graduada em Neuropsicopedagogia, Educação Inclusiva e ABA, além de mestranda em Educação Inclusiva. Defende um acompanhamento responsável, individualizado e fundamentado no conhecimento científico.",
    initial: "MA",
    portrait: "/images/campanha/margareth-recorte.webp",
    credentials: [
      "Graduação em Pedagogia",
      "Pós-graduação em Neuropsicopedagogia",
      "Pós-graduação em Educação Inclusiva",
      "Pós-graduação em ABA (Análise do Comportamento Aplicada)",
      "Mestranda em Educação Inclusiva",
    ],
    knowsAbout: [
      "Neuropsicopedagogia",
      "Educação Inclusiva",
      "Educação Especial",
      "Análise do Comportamento Aplicada (ABA)",
      "Orientação Parental",
      "Alfabetização e dificuldades de aprendizagem",
    ],
    sameAs: [INSTAGRAM],
  },
  {
    id: "karen-cristina-soares-da-silva",
    name: "Karen Cristina Soares da Silva",
    role: "Pedagoga e profissional de apoio à educação inclusiva",
    tags: "Acolhimento · Participação · Aprendizagem",
    bio: "Sua atuação é marcada pela escuta, pela sensibilidade e pelo compromisso com a inclusão. Acredita que cada criança precisa sentir-se pertencente e encontrar oportunidades reais para participar e aprender.",
    initial: "KS",
    portrait: "/images/campanha/karen-recorte.webp",
    credentials: [
      "Graduação em Pedagogia",
      "Atuação como profissional de apoio à educação inclusiva",
    ],
    knowsAbout: [
      "Pedagogia",
      "Educação Inclusiva",
      "Acompanhamento pedagógico",
      "Participação escolar",
    ],
  },
  {
    id: "julia-cerqueira-pedrosa",
    name: "Julia Cerqueira Pedrosa",
    role: "Profissional de apoio à educação inclusiva e estudante de Pedagogia",
    tags: "Alfabetização · Espanhol · Formação complementar em ABA",
    bio: "Dedica-se à construção de práticas que respeitem o ritmo, as potencialidades e a individualidade de cada criança. Busca ampliar o acesso de famílias a uma educação humana e acolhedora.",
    initial: "JP",
    portrait: "/images/campanha/julia-recorte.webp",
    credentials: [
      "Graduanda em Pedagogia",
      "Formação complementar em ABA",
      "Atuação como profissional de apoio à educação inclusiva",
    ],
    knowsAbout: [
      "Alfabetização",
      "Educação Inclusiva",
      "Apoio escolar",
      "Espanhol",
    ],
  },
];

export const EXTERNAL_ARTICLES = [
  {
    title: "Neurodivergência: o que é, como identificar e como lidar na infância",
    category: "NEURODIVERGÊNCIA",
    publisher: "O Centro-Oeste",
    datePublished: "2026-02",
    author: "Margareth Almeida",
    url: "https://www.ocentroeste.com.br/2026/02/neurodivergencia-o-que-e-como.html",
  },
  {
    title: "Autismo ou TDAH: como diferenciar e por que muitas famílias se confundem",
    category: "AUTISMO E TDAH",
    publisher: "O Centro-Oeste",
    datePublished: "2026-03",
    author: "Margareth Almeida",
    url: "https://www.ocentroeste.com.br/2026/03/autismo-ou-tdah-como-diferenciar-e-por.html",
  },
  {
    title: "O papel da família no desenvolvimento infantil: o que muita gente ainda subestima",
    category: "FAMÍLIA E DESENVOLVIMENTO",
    publisher: "O Centro-Oeste",
    datePublished: "2026-04",
    author: "Margareth Almeida",
    url: "https://www.ocentroeste.com.br/2026/04/o-papel-da-familia-no-desenvolvimento.html",
  },
] as const;
