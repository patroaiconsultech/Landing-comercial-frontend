/* R08.2 — canonical public Éfatà source f2fe38025a4203edadfdd64c9d1ea43d30ccd47a; UI binding only. */
(()=>{
"use strict";
/* Approved R07 public institutional corpus + R08.2 editorial ERP clarification; no private agent identity or customer data. */
const FINANCIAL_CORPUS = {
    "schema": "patroai.efata.financial-faq.v1",
    "revision": "R07-DEMO+R08.2",
    "status": "PUBLIC_DEMONSTRATION",
    "language": "pt-BR",
    "purpose": "FAQ institucional pública de demonstração; sem dados pessoais ou transações.",
    "native_integration": "HOLD: validar catálogo/contrato e autorização no núcleo Efatà existente antes de integrar. Não criar agente paralelo.",
    "scope": "respostas institucionais fixas; não decisões de crédito, recomendação de investimento, consulta a clientes, API externa ou coleta de dados",
    "fallback": "Posso explicar as duas frentes da PatroAI, crédito, recebíveis, garantias, FIDCs, viabilidade, agro, governança, segurança e pilotos. Qual desses assuntos você gostaria de conhecer? Não posso avaliar operações ou dados reais nesta demonstração.",
    "intents": [
        {
            "id": "fintech",
            "question": "O que é a PatroAI Fintech?",
            "aliases": [
                "o que e a fintech",
                "o que e a patroai fintech",
                "que fintech e essa",
                "patroai fintech",
                "originacao de credito",
                "o que e uma fintech",
                "originação e estruturação de credito",
                "qual a diferenca entre fintech e b2b"
            ],
            "answer": "A PatroAI Fintech é uma fintech de originação e estruturação de crédito em desenvolvimento. Organiza informações e premissas para estudos de viabilidade, Home Equity, recebíveis, crédito estruturado e agro. Atividades reguladas e encaminhamentos dependem do enquadramento e de parceiros habilitados. A PatroAI não concede crédito nem promete aprovação.",
            "source_section": "fintech"
        },
        {
            "id": "b2b",
            "question": "O que a Éfatà 777 oferece às instituições?",
            "aliases": [
                "o que a efata oferece",
                "o que a efata 777 oferece as instituicoes",
                "o que a efata oferece as instituicoes",
                "b2b",
                "financial intelligence",
                "o que e o b2b",
                "plataforma b2b",
                "como funciona o b2b",
                "inteligencia financeira"
            ],
            "answer": "A Éfatà 777 Financial Intelligence é uma oferta B2B de software e inteligência supervisionada para gestoras, administradoras fiduciárias, securitizadoras e bancos. Apoia documentação, crédito, garantias, recebíveis, carteiras e cenários de viabilidade, com responsabilidade regulada e decisão humana mantidas na instituição.",
            "source_section": "b2b"
        },
        {
            "id": "credito",
            "question": "Como apoia crédito e solvência?",
            "aliases": [
                "como apoia credito e solvencia",
                "credito e solvencia",
                "solvencia",
                "analise de credito",
                "como funciona o credito"
            ],
            "answer": "A tecnologia apoia a organização documental, a análise de premissas e os cenários de fluxo de caixa, garantias e capacidade de pagamento. Solvência e assertividade são indicadores a validar; não há análise individual, aprovação de crédito, promessa de retorno ou recomendação de investimento nesta demonstração.",
            "source_section": "b2b"
        },
        {
            "id": "construcao",
            "question": "Como analisa empreendimentos imobiliários?",
            "aliases": [
                "como analisa empreendimentos imobiliarios",
                "construcao",
                "construcao civil",
                "mercado imobiliario",
                "viabilidade imobiliaria"
            ],
            "answer": "A demonstração considera receita e custo de um empreendimento fictício. FipeZAP, IGMI-R, IVG-R e SINAPI são fontes de mercado e custo a homologar. A plataforma pretende distinguir localização, comparáveis, preços anunciados, índices e custos, com avaliação profissional e sem afirmar preço de mercado de um imóvel concreto.",
            "source_section": "inteligencia"
        },
        {
            "id": "agro",
            "question": "Como funciona a frente agro?",
            "aliases": [
                "como funciona a frente agro",
                "agro",
                "agronegocio",
                "conab"
            ],
            "answer": "A frente agro está em evolução e pretende usar informações setoriais, incluindo a Conab como referência a homologar, para estruturar cenários, documentação, recebíveis e viabilidade. Não concede financiamento rural, emite títulos ou oferece recomendações de investimento.",
            "source_section": "inteligencia"
        },
        {
            "id": "normas",
            "question": "Como trata as regras do BCB, CVM e B3?",
            "aliases": [
                "como trata as regras do bcb cvm e b3",
                "regulacao",
                "governanca normativa",
                "bacen",
                "cvm",
                "b3",
                "reguladores"
            ],
            "answer": "O núcleo em validação de laboratório prevê fontes oficiais de BCB, CMN, CVM e DOU, além das regras operacionais da B3. Registra fonte, versão, publicação e vigência, com revisão humana antes de aplicar alterações. Conexões automáticas e cobertura regulatória estão em homologação; não há certificação ou aprovação desses órgãos.",
            "source_section": "inteligencia"
        },
        {
            "id": "seguranca",
            "question": "Como protege dados e decisões?",
            "aliases": [
                "como protege dados e decisoes",
                "seguranca",
                "privacidade",
                "governanca",
                "dados pessoais"
            ],
            "answer": "O desenho B2B prevê controles de acesso, segregação de dados, trilhas de auditoria, rastreabilidade e revisão profissional, sujeitos à homologação por instituição. Este assistente local não envia nem persiste perguntas; não informe CPF, documentos, dados de clientes ou valores de operações reais.",
            "source_section": "b2b"
        },
        {
            "id": "lab",
            "question": "O que está pronto hoje?",
            "aliases": [
                "o que esta pronto hoje",
                "estagio do produto",
                "esta pronto",
                "laboratorio",
                "status",
                "lab"
            ],
            "answer": "Esta é uma demonstração pública de validação. O simulador de viabilidade com dados fictícios funciona localmente e o núcleo normativo possui validação de laboratório. As integrações e a oferta comercial ainda dependem de homologação. Este assistente é uma demonstração fechada por intenções, não o Josué nativo nem um modelo de linguagem.",
            "source_section": "demonstracao"
        },
        {
            "id": "piloto",
            "question": "Como funciona um piloto B2B?",
            "aliases": [
                "como funciona um piloto b2b",
                "piloto b2b",
                "piloto",
                "proposta b2b",
                "parceria",
                "como contratar"
            ],
            "answer": "O próximo passo proposto é uma conversa institucional, uma demonstração com dados fictícios e a definição de escopo, governança e critérios de aceite do piloto. Indicadores podem incluir tempo de análise, completude documental, retrabalho, divergências e rastreabilidade. Não há contratação ou coleta de contatos nesta versão.",
            "source_section": "piloto"
        },
        {
            "id": "overview",
            "question": "Como funciona a plataforma?",
            "aliases": [
                "como funciona a plataforma",
                "o que a plataforma faz",
                "o que voces fazem",
                "como posso usar",
                "o que e a patroai",
                "como funciona",
                "como a tecnologia funciona",
                "o que o sistema faz",
                "ola",
                "oi",
                "bom dia",
                "boa tarde",
                "boa noite",
                "quais os beneficios",
                "qual a proposta",
                "me explique a plataforma"
            ],
            "answer": "Olá! A PatroAI desenvolve duas frentes: uma fintech de originação e estruturação de crédito e a Éfatà 777 Financial Intelligence, tecnologia B2B para instituições. A base reúne inteligência documental, cenários de viabilidade, crédito, garantias e recebíveis, com governança e revisão humana. Nesta demonstração, você pode testar a viabilidade fictícia e conversar sobre o conceito. Qual frente interessa mais?",
            "source_section": "frentes"
        },
        {
            "id": "fundos",
            "question": "Como apoia gestoras, FIDCs e securitizadoras?",
            "aliases": [
                "gestoras de fundos",
                "gestora",
                "gestoras",
                "fidc",
                "fidcs",
                "securitizadoras",
                "securitizadora",
                "administracao de fundos",
                "administradora fiduciaria",
                "carteira de credito",
                "catalise"
            ],
            "answer": "Para gestoras, administradoras e securitizadoras, a proposta B2B é estruturar dossiês de crédito e recebíveis, conferir completude, premissas e divergências, apoiar análise de carteira e rastrear cada revisão. A instituição mantém seus controles, obrigações e decisões reguladas. O piloto mede tempo, retrabalho, completude e rastreabilidade; não presumimos ganho realizado nem integração homologada.",
            "source_section": "b2b"
        },
        {
            "id": "home",
            "question": "Como funciona Home Equity?",
            "aliases": [
                "home equity",
                "credito com garantia imobiliaria",
                "garantia imobiliaria",
                "credito imobiliario",
                "imovel como garantia"
            ],
            "answer": "Home Equity é uma linha de crédito com garantia imobiliária. A tecnologia proposta organiza documentação do imóvel, premissas de valor, comparáveis e cenários de financiamento para avaliação do parceiro habilitado. Não realiza laudo, oferta, concessão, aprovação ou promessa de crédito.",
            "source_section": "home-equity"
        },
        {
            "id": "recebiveis",
            "question": "Como apoia recebíveis e operações estruturadas?",
            "aliases": [
                "recebiveis",
                "antecipacao de recebiveis",
                "credito estruturado",
                "operacoes estruturadas",
                "duplicatas",
                "contratos e faturas",
                "cri"
            ],
            "answer": "A proposta organiza contratos, duplicatas, faturas, vencimentos, concentração, garantias e cenários de fluxo de caixa. A instituição habilitada conduz análise, estruturação e decisão, incluindo eventual emissão de títulos quando cabível. A PatroAI não realiza antecipação de recursos, oferta ou emissão.",
            "source_section": "recebiveis"
        },
        {
            "id": "valor",
            "question": "Como mede geração de valor?",
            "aliases": [
                "geracao de valor",
                "retorno",
                "roi",
                "indicadores",
                "assertividade",
                "quais resultados",
                "ganhos",
                "quanto custa",
                "preco",
                "valores",
                "precos"
            ],
            "answer": "Medimos valor em piloto comparando uma linha de base combinada com a instituição: tempo de processamento, completude documental, divergências, retrabalho, rastreabilidade e qualidade da revisão. Preços, metas de economia e ganhos precisam de escopo e dados validados; não há valores ou resultados garantidos.",
            "source_section": "piloto"
        },
        {
            "id": "consent",
            "question": "Como trata consentimento e confidencialidade?",
            "aliases": [
                "confidencialidade",
                "consentimento",
                "termo de confidencialidade",
                "lgpd",
                "termo de consentimento",
                "nda"
            ],
            "answer": "O desenho prevê termos versionados, aceite explícito, controle de acesso e trilha de auditoria. A demonstração pública não recolhe dados nem estabelece um acordo de confidencialidade formal. Um piloto com informações reais exige instrumento apropriado, identificação, registro de aceite e autorização da instituição.",
            "source_section": "assistente-financeiro"
        },
        {
            "id": "erp",
            "question": "Vocês integram com meu ERP?",
            "aliases": [
                "erp",
                "voces integram com meu erp",
                "voces integram com o meu erp",
                "como funciona a integracao com erp",
                "como funciona a integracao com meu erp",
                "e possivel integrar com meu erp",
                "e possivel integrar com o erp",
                "a plataforma integra com erp",
                "a plataforma integra com meu erp",
                "o sistema integra com meu erp",
                "voces tem integracao com erp",
                "voces tem integracao com meu erp",
                "conseguem integrar com nosso erp",
                "podem integrar com nosso erp",
                "como integrar com meu sistema"
            ],
            "answer": "Podemos avaliar a integração da Éfatà 777 com o ERP da sua empresa em um piloto B2B. O primeiro passo é conhecer as APIs e interfaces disponíveis, delimitar o escopo e verificar requisitos de segurança, permissões, proteção de dados e homologação em ambiente controlado. Não afirmamos que exista um conector ativo ou homologado para o seu ERP. Não informe credenciais ou dados de clientes nesta demonstração; a integração exige autorização da instituição e validação técnica específica.",
            "source_section": "b2b · orientação editorial R08.2 (base R07)"
        }
    ]
};
const aliases = new Map();
function normalize(input) {
    return input.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
        .trim().replace(/[?.!,;:]+$/g, "").trim().replace(/\s+/g, " ");
}
for (const intent of FINANCIAL_CORPUS.intents) {
    for (const phrase of [intent.question, ...intent.aliases]) {
        const key = normalize(phrase);
        const previous = aliases.get(key);
        if (previous && previous.id !== intent.id)
            throw new Error("Ambiguous public financial intent");
        aliases.set(key, intent);
    }
}
// Narrow editorial paraphrases validated alongside the public R07 corpus.
const naturalPhrases = {
    piloto: ["como funciona o piloto b2b", "como podemos testar a solucao", "como posso conhecer a demonstracao", "como posso contratar o software", "como seria uma parceria"],
    credito: ["como avaliam solvencia", "como voces medem solvencia", "como apoia a analise de credito", "como analisa capacidade de pagamento"],
    normas: ["voces ja tem integracao com a cvm", "voces ja tem integracao com cvm", "como acompanham as regras do bacen", "quais normas regulatorias acompanham", "a plataforma tem certificacao da cvm"],
    seguranca: ["como meus dados estao protegidos", "como protege os dados", "como garantem a seguranca dos dados", "voces guardam os dados da conversa"],
    b2b: ["o que oferecem para bancos", "o que a efata oferece para empresas", "como funciona a solucao b2b"],
    fundos: ["como pode ajudar uma gestora de fidc", "como voces podem ajudar uma gestora de fidc", "como ajudam as gestoras de fundos", "como apoiam securitizadoras", "o que oferecem para gestoras", "como apoiam fidcs"],
    fintech: ["voces concedem credito", "qual e a proposta da fintech", "como funciona a fintech"],
    construcao: ["como analisam o mercado imobiliario", "como calculam a viabilidade de um empreendimento", "quais fontes de precificacao usam"],
    agro: ["o que oferecem para o agronegocio", "como apoiam o agro"],
    home: ["como funciona o home equity", "o que e home equity"],
    recebiveis: ["como organizam os recebiveis", "como funciona a antecipacao de recebiveis"],
    valor: ["como medem os resultados", "quanto custa a plataforma", "como medem a geracao de valor"],
    lab: ["o que ja esta homologado", "a plataforma ja esta em producao", "quais funcionalidades estao prontas"],
    consent: ["preciso me cadastrar", "como funciona o consentimento", "como tratam a confidencialidade"],
    overview: ["qual e a diferenca entre as duas frentes", "o que a plataforma oferece", "como posso usar a plataforma", "quais sao as principais funcionalidades da plataforma", "quais as principais funcionalidades da plataforma", "quais sao as funcionalidades da plataforma", "principais funcionalidades", "funcionalidades da plataforma", "quais funcionalidades a plataforma oferece", "quais servicos oferecem", "quais servicos voces oferecem", "quais sao os servicos", "como a plataforma pode ajudar minha empresa", "de que forma a plataforma pode ajudar minha empresa", "como a efata funciona", "como a efata 777 funciona", "como funciona a efata", "como funciona a efata 777", "quais sao os principais recursos da plataforma"]
};
for (const [id, phrases] of Object.entries(naturalPhrases)) {
    const item = FINANCIAL_CORPUS.intents.find(i => i.id === id);
    if (!item)
        throw new Error("Unknown editorial ID");
    for (const phrase of phrases) {
        const previous = aliases.get(phrase);
        if (previous && previous.id !== id)
            throw new Error("Ambiguous editorial paraphrase");
        aliases.set(phrase, item);
    }
}
// Only known editorial phrases, optionally with one greeting and polite request.
// No broad keyword ranking, no arbitrary calculations, no model inference.
const REQUEST = /^(?:por favor[, ]+|(?:poderia|pode|consegue) (?:me )?(?:explicar|dizer|mostrar)(?:\s+sobre)?\s+|(?:gostaria|queria|quero) (?:de )?(?:saber|entender|conhecer)(?:\s+(?:sobre|mais sobre))?\s+|me fale sobre\s+)/;
const GREETING = /^(?:ola|oi|bom dia|boa tarde|boa noite)[, !]+\s*/;
const SUFFIX = /\s*[, ]+por favor$/;
const FINANCIAL_FALLBACK = "Esta dúvida não está coberta nesta demonstração. Converse com a equipe PatroAI. Não envie informações pessoais nem dados de operações reais.";
function answerFinancial(input) {
    if (typeof input !== "string" || input.length > 160 || input.length < 2)
        return null;
    // Institutional phrases are intentionally free of numbers except approved aliases
    // like B3 and Éfatà 777. Reject potentially sensitive input before matching.
    if (/[<>@\r\n]/.test(input) || /\d{3,}(?:[-.\s]\d{2,})|\b\d{5,}\b/.test(input))
        return null;
    const raw = normalize(input);
    const key = raw.replace(GREETING, "").replace(REQUEST, "").replace(SUFFIX, "").trim();
    const item = aliases.get(raw) ?? aliases.get(key);
    if (!item)
        return null;
    return Object.freeze({ id: item.id, question: item.question, answer: item.answer, source: item.source_section });
}
function selectFinancial(id) {
    const item = FINANCIAL_CORPUS.intents.find(i => i.id === id);
    if (!item)
        return null;
    return Object.freeze({ id: item.id, question: item.question, answer: item.answer, source: item.source_section });
}
const PUBLIC_FINANCIAL_OPTIONS = FINANCIAL_CORPUS.intents.map(({ id, question }) => Object.freeze({ id, question }));


// Camada conversacional local R03; conteúdo financeiro R08.2 preservado integralmente.
const $=id=>document.getElementById(id);
const WELCOME="Olá! Que bom receber você. Sou Josué, o agente financeiro da PatroAI. Posso apresentar nossas soluções de inteligência financeira ou explicar como apoiamos sua empresa. Como posso ajudar?";
const REPLIES=Object.freeze({
  intro:"Sou Josué, o agente financeiro da PatroAI. Posso explicar nossa fintech de originação e estruturação de crédito e a Éfatà 777 Financial Intelligence para instituições. Em qual frente você gostaria de saber mais?",
  thanks:"Por nada! Fico à disposição. Se quiser, podemos falar sobre gestoras, recebíveis, viabilidade, governança ou piloto B2B.",
  bye:"Obrigado pela visita! Volte sempre que quiser conhecer melhor a PatroAI.",
  help:"Claro! Posso explicar como a plataforma funciona, como apoiamos gestoras e securitizadoras, como são analisados crédito, recebíveis e viabilidade, ou como funciona um piloto. Qual desses temas é mais interessante para você?",
  sensitive:"Para proteger você e sua instituição, não use dados pessoais, credenciais ou valores de operações reais nesta demonstração. Podemos conversar sobre o funcionamento da plataforma usando apenas exemplos fictícios.",
  financial:"Entendo a sua dúvida. Esta demonstração não oferece recomendações de investimento, aprova crédito ou decide operações financeiras. Posso explicar como a plataforma apoia a análise e a revisão pelos profissionais responsáveis.",
  demo:"Será um prazer mostrar a solução! Podemos apresentar a plataforma com dados fictícios, entender o fluxo da sua instituição e definir em conjunto o que vale a pena validar. Use o botão Falar com a PatroAI para abrir nosso canal institucional e combinar uma demonstração. Não é necessário informar dados de clientes por aqui.",
  unknown:"Quero ajudar, mas ainda não tenho uma resposta validada para essa pergunta. Você pode reformular ou escolher um dos temas sugeridos. Se preferir, podemos levar a dúvida para uma conversa com nossa equipe pelo botão Falar com a PatroAI."
});
const socialKey=value=>normalize(value).replace(/[,.!?;:]+/g," ").replace(/\s+/g," ").trim();
const social=new Map();
const groups={
  welcome:["ola","oi","oie","opa","ola como vai","oi como vai","como vai","como voce vai","tudo bem","tudo bem com voce","ola tudo bem","oi tudo bem","ola tudo bom","oi tudo bom","tudo bom","como esta","como voce esta","ola como esta","ola como voce esta","oi como voce esta","bom dia","boa tarde","boa noite","bom dia tudo bem","boa tarde tudo bem","boa noite tudo bem","bom dia como vai","boa tarde como vai","boa noite como vai","e ai","como vai voce","tudo certo","ola tudo certo","oi tudo certo"],
  intro:["quem e voce","quem esta falando","qual seu nome","voce e uma ia","voce e humano","o que voce faz","qual a sua funcao","com quem estou falando"],
  thanks:["obrigado","obrigada","muito obrigado","muito obrigada","valeu","agradeco","perfeito obrigado","show obrigado","obrigado pela ajuda"],
  bye:["tchau","ate logo","ate mais","ate breve","boa noite obrigado"],
  help:["me ajuda","pode me ajudar","quero saber mais","gostaria de saber mais","quero conhecer","me conte mais","quero conhecer a plataforma","pode me explicar","quero ajuda","preciso de ajuda","por onde comeco"]
};
for(const [id,phrases] of Object.entries(groups))for(const p of phrases)social.set(p,id);
const commercial=new Set(["quero uma demonstracao","gostaria de uma demonstracao","quero agendar uma demonstracao","como agendar uma demonstracao","podemos marcar uma reuniao","quero falar com alguem","quero falar com a equipe","quero conhecer a solucao","quero uma reuniao","como falo com voces","qual o contato","como entrar em contato","quero conversar com um especialista","quero falar com um especialista","quero conhecer o sistema","gostaria de conhecer a solucao","quero ver o sistema funcionando"]);
const shortTopics=new Map(Object.entries({
  "e as gestoras":"fundos","e os fidcs":"fundos","e as securitizadoras":"fundos","para gestoras":"fundos",
  "como ajuda uma gestora":"fundos","como ajuda uma securitizadora":"fundos","como a plataforma ajuda gestoras":"fundos","como a plataforma ajuda uma gestora":"fundos","como a plataforma pode ajudar uma gestora":"fundos","como a plataforma ajuda uma securitizadora":"fundos","como voces ajudam uma gestora":"fundos",
  "e credito":"credito","e solvencia":"credito","e o credito":"credito","e recebiveis":"recebiveis","e os recebiveis":"recebiveis",
  "e a seguranca":"seguranca","e sobre seguranca":"seguranca","e a confidencialidade":"consent","e os dados":"seguranca",
  "e a cvm":"normas","e o bacen":"normas","e a b3":"normas","e a regulacao":"normas","e regras do mercado":"normas",
  "e o erp":"erp","e integracao com erp":"erp","e as integracoes":"erp","e o piloto":"piloto","como testar":"piloto","quero testar":"piloto","sou gestora de fundos":"fundos","sou gestor de fundos":"fundos","sou uma gestora":"fundos","trabalho em uma gestora":"fundos","trabalho em uma securitizadora":"fundos","sou uma securitizadora":"fundos","tenho uma securitizadora":"fundos","tenho uma gestora":"fundos",
  "e o preco":"valor","e os valores":"valor","quanto custa":"valor","qual o valor da plataforma":"valor","qual o preco da plataforma":"valor","quanto custa o software":"valor","quanto custa a solucao":"valor","qual e o investimento":"valor","e a viabilidade":"construcao","e o agro":"agro","e home equity":"home"
}));
let lastTopic=null; // apenas o identificador editorial em memória da página, sem guardar mensagens.
const followups=new Set(["como assim","me explica melhor","pode explicar melhor","pode detalhar","me fale mais sobre isso","mais detalhes","entendi e agora","quero saber mais sobre isso","pode dar mais detalhes"]);
const nextTopics={overview:"Podemos aprofundar uma das duas frentes: a fintech própria ou a tecnologia B2B para instituições.",fundos:"Podemos detalhar os dossiês de crédito e recebíveis, as trilhas de auditoria ou o piloto supervisionado.",credito:"Podemos falar de garantias, recebíveis ou de como a instituição revisaria a análise.",erp:"Podemos conversar sobre como funciona a avaliação de integração em um piloto B2B.",normas:"Podemos falar de atualização normativa, segurança ou confidencialidade.",piloto:"Podemos falar dos indicadores de resultado ou do que já está disponível para demonstração."};
function casual(text){return {question:"Josué | Agente Financeiro da PatroAI",answer:text,source:null};}
function converse(input){
 if(typeof input!=="string"||input.length>160||/[<>@\r\n]/.test(input)||/\d{3,}(?:[-.\s]\d{2,})|\b\d{5,}\b/.test(input))return casual(REPLIES.sensitive);
 const clean=socialKey(input);
 if(!clean)return casual("Fique à vontade para escrever uma dúvida ou escolher um tema. Estou aqui para ajudar.");
 const socialIntent=social.get(clean);
 if(socialIntent)return casual(socialIntent==="welcome"?WELCOME:REPLIES[socialIntent]);
 const known=answerFinancial(input);if(known)return known;
 const rest=normalize(input).replace(/^(?:ola|oi|bom dia|boa tarde|boa noite)[, !]+(?:tudo bem|tudo bom|como vai|como voce esta)[?!. ,]+/,"").trim();
 if(rest!==normalize(input)){const knownRest=answerFinancial(rest);if(knownRest)return knownRest;}
 const cleanWithoutGreeting=clean.replace(/^(?:ola|oi|bom dia|boa tarde|boa noite)\s+/,'');
 if(commercial.has(clean)||commercial.has(cleanWithoutGreeting))return casual(REPLIES.demo);
 if(new Set(["como funciona a simulacao de fidc","quero testar uma carteira","quero simular um fidc","como funciona o simulador de recebiveis","simulacao de recebiveis","simular uma carteira"]).has(cleanWithoutGreeting))return casual("Na demonstração fictícia de recebíveis, usamos uma carteira nominal de R$ 1 milhão e horizonte de 90 dias. Você pode variar atraso e perda hipotética e observar os efeitos no fluxo, sem informar dados reais. Clique em Simular carteira FIDC. Não é análise de um fundo real ou recomendação de investimento.");
 const topic=shortTopics.get(clean)??shortTopics.get(cleanWithoutGreeting);if(topic)return selectFinancial(topic);
 if(followups.has(clean)&&lastTopic){
  const previous=selectFinancial(lastTopic);if(previous)return casual("Claro! Podemos aprofundar esse assunto. "+(nextTopics[lastTopic]||"Posso retomar a resposta anterior ou explicar como esse tema entra em um piloto B2B.")+" Qual ponto você gostaria de aprofundar?");
 }
 if(/^(?:qual investimento devo comprar|qual investimento comprar|qual ativo devo comprar|recomende um investimento|aprove meu credito|voce pode aprovar meu credito|me conceda credito)$/.test(clean))return casual(REPLIES.financial);
 return casual(REPLIES.unknown);
}
// Conversation history stays in the DOM of this page only; no persistence, no model calls.
const history=$('faq-history'),scrollPane=$('chat-scroll');
function hiddenQuestion(q){
 const low=normalize(q);
 return /[<>@\r\n]/.test(q)||/\d{3,}(?:[-.\s]\d{2,})|\b\d{5,}\b/.test(q)||/\b(?:cpf|cnpj|senha|credencial|telefone|whatsapp|meu nome|me chamo|meu e-mail|meu email|minha empresa e|conta bancaria|endereco)\b/.test(low);
}
function addBubble(role,message,source){
 if(!message)return;
 const bubble=document.createElement('div');bubble.className=role==='user'?'chat-user':'chat-agent';
 const title=document.createElement('b');title.textContent=role==='user'?'Você':'Josué';bubble.appendChild(title);
 const p=document.createElement('p');p.textContent=message;bubble.appendChild(p);
 if(source){const small=document.createElement('small');small.textContent=source;bubble.appendChild(small);}
 history.appendChild(bubble);
 while(history.children.length>16)history.removeChild(history.firstChild);
}
function show(result,question){
 if(question&&question.trim()){
   addBubble('agent',$('faq-answer').textContent,$('faq-source').hidden?'':$('faq-source').textContent);
   addBubble('user',hiddenQuestion(question)?'Mensagem omitida por privacidade.':question.trim().slice(0,160),'');
 }
 $('faq-query').value='';
 if(result?.id)lastTopic=result.id;
 $('faq-topic').textContent=result?.question||"Josué | Agente Financeiro da PatroAI";
 $('faq-answer').textContent=result?.answer||REPLIES.unknown;
 $('faq-source').textContent=result?.source?'Fonte: corpus institucional PatroAI · seção '+result.source:'';
 $('faq-source').hidden=!result?.source;
 scrollPane.scrollTop=scrollPane.scrollHeight;
}
function submit(){const q=$('faq-query').value;show(converse(q),q);}
for(const b of document.querySelectorAll('[data-faq]'))b.addEventListener('click',()=>show(selectFinancial(b.dataset.faq),b.textContent));
for(const b of document.querySelectorAll('[data-quick-topic]'))b.addEventListener('click',()=>show(selectFinancial(b.dataset.quickTopic),b.textContent));
$('faq-ask').addEventListener('click',submit);
$('faq-query').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();submit()}});
$('faq-clear').addEventListener('click',()=>{lastTopic=null;history.replaceChildren();show(casual(WELCOME));});
})();
