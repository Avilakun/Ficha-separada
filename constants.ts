
import { SystemClass, NenType, ItemDbEntry, RaceData, BackgroundData } from './types';

export const CLASSES: SystemClass[] = [
  { id: 'INTENSIFICAÇÃO', color: '#00ff9d', label: 'INTENSIFICAÇÃO', angle: 90, desc: 'Aura expressa maior poder, cura e resistência' }, 
  { id: 'TRANSFORMAÇÃO', color: '#d946ef', label: 'TRANSFORMAÇÃO', angle: 30, desc: 'Aura assume outra(s) propriedades(s)' },
  { id: 'MATERIALIZAÇÃO', color: '#ff0055', label: 'MATERIALIZAÇÃO', angle: 330, desc: 'Aura cria e altera matéria física' },
  { id: 'ESPECIALIZAÇÃO', color: '#00f0ff', label: 'ESPECIALIZAÇÃO', angle: 270, desc: 'Aura se apresenta de maneira inovadora' },
  { id: 'MANIPULAÇÃO', color: '#9ca3af', label: 'MANIPULAÇÃO', angle: 210, desc: 'Aura manipula objetos, matéria ou seres vivos' },
  { id: 'EMISSÃO', color: '#ffe600', label: 'EMISSÃO', angle: 150, desc: 'Aura se mantém forte fora do corpo e em longas distâncias' }
];

export const SKILLS_LIST = [
  'Acrobacia', 'Arcanismo', 'Atletismo', 'Atuação', 'Enganação',
  'Furtividade', 'História', 'Intimidação', 'Intuição', 'Investigação',
  'Lidar com Animais', 'Medicina', 'Natureza', 'Percepção', 'Persuasão',
  'Prestidigitação', 'Religião', 'Sobrevivência'
];

export const SKILL_MAP: Record<string, string[]> = {
    'FOR': ['Atletismo'],
    'DES': ['Acrobacia', 'Furtividade', 'Prestidigitação'],
    'CON': [],
    'INT': ['Arcanismo', 'História', 'Investigação', 'Natureza', 'Religião'],
    'SAB': ['Lidar com Animais', 'Intuição', 'Medicina', 'Percepção', 'Sobrevivência'],
    'CAR': ['Atuação', 'Enganação', 'Intimidação', 'Persuasão']
};

export const ITEM_DB_RAW: Record<string, any> = {
  armas: {
    simples_corpo_a_corpo: [
        { nome: "Adaga", custo: 10, dano: "1d4", tipo_dano: "Corte", peso: 0.5 },
        { nome: "Azagaia", custo: 25, dano: "1d6", tipo_dano: "Perfuração", peso: 1.0 },
        { nome: "Bastão", custo: 5, dano: "1d6", tipo_dano: "Impacto", peso: 1.0 },
        { nome: "Lança", custo: 120, dano: "1d6", tipo_dano: "Perfuração", peso: 1.0 },
        { nome: "Martelo Leve", custo: 10, dano: "1d4", tipo_dano: "Impacto", peso: 0.5 }
    ],
    marciais_corpo_a_corpo: [
        { nome: "Espada Longa", custo: 150, dano: "1d8", tipo_dano: "Corte", peso: 1.0 },
        { nome: "Katana", custo: 180, dano: "1d8", tipo_dano: "Corte", peso: 1.0 },
        { nome: "Espada Grande", custo: 450, dano: "2d6", tipo_dano: "Corte", peso: 1.5 }
    ],
    cientificas_simples: [
        { nome: "Pistola", custo: 2000, dano: "1d10", tipo_dano: "Balístico", peso: 1.0 },
        { nome: "Tazer", custo: 1000, dano: "0", tipo_dano: "Elétrico", peso: 0.5 }
    ]
  },
  itens_medicos: [
      { nome: "Kit Médico", custo: 500, peso: 0.8 },
      { nome: "Pílula Hemoglobina", custo: 5, peso: 0, detalhe: "Cura 2d4 + CON" }
  ],
  equipamentos_gerais: {
      comunicacao: [
          { nome: "Celular", custo: 1500, peso: 0.1, detalhe: "Acessa portal Hunter" }
      ]
  }
};

// Flatten Item DB for easy search
export const FLAT_ITEM_DB: ItemDbEntry[] = [];
const processItems = (obj: any, cat: string) => {
    if (Array.isArray(obj)) {
        obj.forEach(i => FLAT_ITEM_DB.push({ ...i, category: cat }));
    } else {
        Object.keys(obj).forEach(k => processItems(obj[k], cat));
    }
};
processItems(ITEM_DB_RAW.armas, 'Armas');
processItems(ITEM_DB_RAW.itens_medicos, 'Médicos');
processItems(ITEM_DB_RAW.equipamentos_gerais, 'Geral');

export const XP_TABLE = [50, 150, 350, 500, 800, 1000, 1500, 2500, 3200, 4000, 5000, 6500];

export const INCLINATIONS = {
    positivas: [
        { nome: "Aliado", custo: 1, desc: "O personagem possui um velho amigo que pode lhe oferecer ajuda, informações e abrigo caso esteja próximo de sua residência." },
        { 
            nome: "Contatos", 
            custo: 1, 
            desc: "Você tem um associado que lhe fornece informações úteis ou faz pequenos favores.",
            hasOptions: true,
            options: [
                { label: "Informação rápida", custo: 1, desc: "Recebe uma informação sobre a dúvida em até 24 horas por $500." },
                { label: "Informação de confiança", custo: 2, desc: "Recebe todas as informações disponíveis, explicando quais se podem confiar ($2000)." },
                { label: "Informação barata", custo: 1, desc: "Diminui o custo da informação rápida de $500 para até $100." }
            ]
        },
        { nome: "Corpo de Gigante", custo: 5, desc: "Você é enorme e por isso tem um nível a mais de vitalidade. +5 HP inicial e +3 por nível. O usuário tem que ficar com altura acima de 2,10m e não consegue utilizar armas leves e pequenas sem depender de uma técnica." },
        { nome: "Empatia com Animais", custo: 1, desc: "Você é talentoso em entender o comportamento dos animais. Superando um teste de INT = 10 você compreende o estado emocional do animal - amigável, assustado, hostil, faminto, etc." },
        { nome: "Fôlego", custo: 2, desc: "Dificilmente alguém terá sucesso te asfixiando ou afogando. Você consegue prender a respiração por 5-7 minutos fazendo esforço e 10-15 apenas nadando de forma despretensiosa ou se concentrando." },
        { 
            nome: "Inventor", 
            custo: 1, 
            desc: "Modifica equipamentos ou cria novos. Selecione os benefícios:",
            hasOptions: true,
            options: [
                { label: "Propriedade de Dano", custo: 1, desc: "Dão até 1d8 de dano natural de qualquer propriedade (max. 3 propriedades)." },
                { label: "Alcance/Alvos", custo: 1, desc: "Atingem até 2 alvos." },
                { label: "Compacto", custo: 1, desc: "Diminuem até 4 de espaço/peso." },
                { label: "Defensivo", custo: 1, desc: "Aumentam até 2 de CA." }
            ]
        },
        { nome: "Ligação com a Máfia", custo: 3, desc: "O personagem tem certa influência com alguma família mafiosa e poderá pedir alguns favores, mas cuidado, é bom não exagerar, pois eles normalmente pedem favores em troca." },
        { 
            nome: "Sentidos Aguçados", 
            custo: 1, 
            desc: "Seus sentidos são mais desenvolvidos (+2 em testes específicos).",
            hasOptions: true,
            options: [
                { label: "Audição Aguçada", custo: 1, desc: "+2 para escutar ou reparar sons incomuns (ex: engatilhar arma no escuro)." },
                { label: "Paladar e Olfato", custo: 1, desc: "+2 para reparar gosto/cheiro. Bônus passivo antes de ingerir (evita veneno)." },
                { label: "Tato Aguçado", custo: 1, desc: "+2 em detectar pelo toque ou Prestidigitação (ex: revistar suspeito)." },
                { label: "Visão Aguçada", custo: 1, desc: "+2 em localizar visualmente, procurar armadilhas ou pegadas." }
            ]
        },
        { nome: "Sorte Grande", custo: 3, desc: "Você pode re-rolar 1 dado por sessão ficando com o maior resultado." },
        { nome: "Tempo de Vida Estendido (Anomalia)", custo: 3, desc: "Independente de que raça pertença, você é uma anomalia. Seu ciclo de vida se estende em uma margem de 20 anos a mais em todos os períodos de desenvolvimento após a infância." },
        { nome: "Visão no Escuro", custo: 2, desc: "Você pode ver 9m no escuro como se fosse dia e não sofre penalidades de escuridão que não conte como bloqueio ou aplique cegueira." }
    ],
    negativas: [
        { nome: "Avareza", valor: 2, desc: "Você fica preocupado demais em conservar sua riqueza. Você deverá procurar sempre o melhor negócio. Faça um teste de autocontrole (SAB/INT ou CAR) toda vez que tiver que gastar algum dinheiro." },
        { nome: "Azar Grande", valor: 3, desc: "Você DEVE re-rolar seu primeiro acerto crítico no d20 da sessão." },
        { nome: "Desatencioso", valor: 1, desc: "Você consegue entender as emoções dos outros, mas não as suas intenções. Isto faz de você desajeitado em situações envolvendo manipulação social. Você é o clássico 'nerd' e sofre -1 para usar ou resistir a Testes de Influência." },
        { nome: "Dívida", valor: 3, desc: "Você deve um favor a alguém que te ajudou em um momento de dificuldade. Essa pessoa poderá te cobrar esse favor a qualquer momento e poderá ser qualquer coisa." },
        { nome: "Esquecido", valor: 1, desc: "Você tem dificuldade de se recordar de nomes, lugares, aparências e informações. É bem comum causar confusão por isso." },
        { nome: "Honestidade", valor: 2, desc: "Você precisa obedecer a lei sempre e dar o melhor de si para que os outros também o façam. Você assumirá também que os outros são honestos até saber o contrário." },
        { nome: "Indeciso", valor: 5, desc: "Você tem muita dificuldade para se decidir, recebendo -3 em rolagens de iniciativa. Além disso, sempre que se deparar com uma escolha, faça um teste simples de INT ou CAR CD 15." },
        { 
            nome: "Inimigo", 
            valor: 1, 
            desc: "Alguém ou algo que ativamente tenta te prejudicar.",
            hasOptions: true,
            options: [
                 { label: "Fraco", valor: 1, desc: "Inimigo chato, objetivos estúpidos, aparece para atrapalhar (Ex: Equipe Rocket)." },
                 { label: "Rival", valor: 2, desc: "Inimigo mediano, mesmos objetivos que você, fará de tudo para atrapalhar inclusive lutar." },
                 { label: "Poderoso", valor: 5, desc: "Chefão maligno. Te caça para recrutar ou matar sem piedade." }
            ]
        },
        { nome: "Inveja", valor: 1, desc: "Você tem uma reação muito ruim frente a qualquer um que pareça mais inteligente, mais atraente, poderoso ou em melhor situação do que a sua!" },
        { nome: "Perda Auditiva", valor: 1, desc: "Você não é surdo, mas perdeu uma parte da audição e sofrerá um redutor de -3 em qualquer teste de Audição." },
        { nome: "Veracidade", valor: 2, desc: "Você odeia dizer uma mentira ou o faz muito mal. Ter que mentir pode fazer literalmente você ficar enjoado ou com peso na consciência (Condição Envenenado ou -5 Sanidade)." }
    ]
};

export const RACAS: RaceData[] = [
    // Humanos e Tribos
    { nome: "Humano Comum", descricao: "Raça mais comum no mundo.", aumento_atributo: { "FOR": 1, "DES": 1, "CON": 1, "INT": 1, "SAB": 1, "CAR": 1 }, fonte: "[3, 4]", categoria: "Humanos e Tribos" },
    { nome: "Fanalis", descricao: "Composição física descomunal.", aumento_atributo: { "FOR": 4, "CON": 2, "DES": -2, "INT": -2, "SAB": -2, "CAR": -2 }, fonte: "[3, 4]", categoria: "Humanos e Tribos" },
    { nome: "Gyudondond", descricao: "Homens Flauta.", aumento_atributo: "Distribua 3 pontos em qualquer atributo", caracteristicas: [{ nome: "Alarido de Guerra", efeito: "Podem intimidar como ação de movimento ao performar uma dança." }], fonte: "[3, 4]", categoria: "Humanos e Tribos" },
    { 
        nome: "Imuchack", 
        descricao: "Guerreiros gélidos.", 
        aumento_atributo: { "FOR": 2, "CON": 1, "INT": -2 }, 
        opcoes_caracteristica: [
            { nome: "Imunidade ao Frio", efeito: "Você é imune a baixas temperaturas e dano de gelo/frio, assim como suas penalidades." }, 
            { nome: "Caça Aquática", efeito: "Os Imuchack sobrevivem se alimentando de criaturas marinhas que vivem nas geleiras. Com isso adaptaram seus corpos para nadar com mais facilidade (sem penalidade de movimento) e prender a respiração por mais tempo. *Minutos = 1+Constituição x 2.*" }
        ], 
        fonte: "[3, 4]", 
        categoria: "Humanos e Tribos" 
    },
    // Clãs Especiais
    { 
        nome: "Kurta", 
        descricao: "Olhos Escarlates.", 
        aumento_atributo: { "INT_ou_SAB": 2 }, 
        caracteristicas: [
            { nome: "Mudança Escarlate", efeito: "+1 atributos com olhos vermelhos." }, 
            { nome: "Caça Fascinante", efeito: "Procurado." }, 
            { nome: "Sofrimento Profundo", efeito: "Os usuários têm seus olhos alterados para escarlates após sofrerem um estresse mental extenuante de acordo com as possibilidades da tabela: - Estar com menos de 15% de vida - Sofrer dano psíquico em quantidade além da metade da vida - Estar sob efeito de Amedrontado, Assustado, ou Aterrorizado por usuários que já lhe causaram +25% de dano - Ver amigos próximos morrendo." }
        ], 
        fonte: "[5, 6]", 
        categoria: "Clãs Especiais" 
    },
    // Formigas Quimera
    { 
        nome: "Formiga Quimera", 
        descricao: "Sem Antecedentes. Ver Regra.", 
        aumento_atributo: "Nenhum",
        fagogenese_options: ["Ave", "Mamífero", "Réptil/Anfíbio", "Aquático", "Inseto/Insectóide", "Bestas Mágicas"],
        caracteristicas: [
            { nome: "Arma natural (1d8)", efeito: "Dano variado baseado na anatomia.", opcoes: ["Bico", "Cauda", "Chifres", "Espinhos", "Garras", "Presas (Mordida)", "Ferrão (Picada)", "Tentáculos/Cipós"] },
            { nome: "Corpo Adaptável", efeito: "Mudança corporal dramática ou adaptação ambiental.", opcoes: ["Metamorfose (Lagarta->Borboleta)", "Constituição Respiratória (Aéreo)", "Constituição Respiratória (Aquático)", "Corpo Mole (Resistência Impacto)"] },
            { nome: "Criatura de Cerco", efeito: "Dano crítico em construções e Constructos." },
            { nome: "Destreza animal", efeito: "Vantagem em testes de resistência de Destreza." },
            { nome: "Escudo Natural/Carapaça", efeito: "Resistência a tipos específicos de dano físico.", opcoes: ["Resistência a Corte", "Resistência a Perfuração", "Resistência a Impacto"] },
            { nome: "Evasão", efeito: "Manobra de fuga que adiciona +2 na Reação de Esquiva.", opcoes: ["Aérea", "Aquática", "Terrestre"] },
            { nome: "Investida", efeito: "Manobra de ataque que depende do deslocamento para aumentar o dano (Atletismo) ou aplicar alguma condição." },
            { nome: "Rasante", efeito: "Manobra de ataque aéreo sem receber AdO." },
            { nome: "Regeneração", efeito: "Recuperação Gradual de Vida = (CON por rodada)" },
            { nome: "Telepatia", efeito: "Comunicação entre espécies.", opcoes: ["Ativa (Inferior)", "Passiva (Superior)"] },
            { nome: "Tração Animal", efeito: "Capacidade de carga aumentada e/ou salto dobrado." },
            { nome: "Veneno/Peçonha (1d8)", efeito: "Aplicação de Veneno no contato ou ataque. Normalmente criaturas venenosas ou peçonhentas são imunes a seus materiais venenosos." }
        ], 
        fonte: "[1, 2]", 
        categoria: "Formigas Quimera" 
    },
    // Modificados e Fantasia
    { nome: "Wormorfos", descricao: "Povo verme.", aumento_atributo: "Nenhum", caracteristicas: [{ nome: "Visão", efeito: "Ecolocalização." }, { nome: "Corpo Malemolente", efeito: "Resistência concussão." }, { nome: "Enterrada", efeito: "Submergir." }], fonte: "[5, 6]", categoria: "Modificados e Fantasia" },
    { nome: "Elfos e Meio-Elfos", descricao: "Herança feérica.", aumento_atributo: "Escolha +2", caracteristicas: [{ nome: "Ancestral Feérico", efeito: "Vantagem social." }], fonte: "[5, 6]", categoria: "Modificados e Fantasia" },
    { nome: "Meio-Orcs", descricao: "Guerreiros robustos.", aumento_atributo: { "FOR": 1, "CON": 1 }, caracteristicas: [{ nome: "Resistência Implacável", efeito: "Volta a 1 HP." }], fonte: "[5, 6]", categoria: "Modificados e Fantasia" },
    { nome: "Anões", descricao: "Robustos.", aumento_atributo: { "CON": 2 }, caracteristicas: [{ nome: "Resiliência Anã", efeito: "Vantagem veneno." }], fonte: "[7]", categoria: "Modificados e Fantasia" },
    { nome: "Draconatos", descricao: "Herança dragão.", aumento_atributo: "Escolha +2", caracteristicas: [{ nome: "Arma de Sopro", efeito: "2d6 dano." }], fonte: "[7]", categoria: "Modificados e Fantasia" },
    { nome: "Halflings", descricao: "Pequenos e sortudos.", aumento_atributo: { "DES": 1, "INT": 2 }, opcoes_caracteristica: [{ nome: "Sortudo", efeito: "Rerolar 1." }, { nome: "Bravura", efeito: "Vantagem medo." }, { nome: "Agilidade", efeito: "Passar por maiores." }], fonte: "Extra", categoria: "Modificados e Fantasia" },
    { nome: "Gnomos", descricao: "Inventores.", aumento_atributo: "Escolha +2", caracteristicas: [{ nome: "Esperteza Gnômica", efeito: "Vantagem mental magia." }], fonte: "Extra", categoria: "Modificados e Fantasia" },
    { nome: "Golias", descricao: "Gigantes de pedra.", aumento_atributo: "Escolha +2", caracteristicas: [{ nome: "Resistência de Pedra", efeito: "Reduz dano." }], fonte: "Extra", categoria: "Modificados e Fantasia" },
    // Tecnológicos e Sobrenaturais
    { nome: "Neans", descricao: "Andróides.", aumento_atributo: "Varia", caracteristicas: [{ nome: "Atualização", efeito: "Muda atributos." }, { nome: "Curto Circuito", efeito: "Dano elétrico." }], fonte: "[8, 9]", categoria: "Tecnológicos e Sobrenaturais" },
    { nome: "Vampiros", descricao: "Seres noturnos.", aumento_atributo: { "INT": 2, "Físico": 1 }, caracteristicas: [{ nome: "Sugar Aura", efeito: "Rouba aura." }, { nome: "Sol", efeito: "-CA." }], fonte: "[8, 9]", categoria: "Tecnológicos e Sobrenaturais" },
    { nome: "Djins", descricao: "Nen Post-Mortem.", aumento_atributo: "Escolha +2", caracteristicas: [{ nome: "Interpretação Travessa", efeito: "Ignora sorte." }], fonte: "Extra", categoria: "Tecnológicos e Sobrenaturais" },
    // Raças Incomuns
    { nome: "Bugbears", descricao: "Brutais.", aumento_atributo: { "FOR": 2, "DES": 1 }, caracteristicas: [{ nome: "Ataque Surpresa", efeito: "Dano extra." }], fonte: "Extra", categoria: "Raças Incomuns" },
    { nome: "Dahllans", descricao: "Meio-Dríades.", aumento_atributo: { "SAB": 4, "INT": -1, "CAR": -1 }, caracteristicas: [{ nome: "Herança Natural", efeito: "Visão penumbra." }], fonte: "Extra", categoria: "Raças Incomuns" },
    { nome: "Firbolgs", descricao: "Guardiões.", aumento_atributo: { "SAB": 2, "FOR": 1 }, caracteristicas: [{ nome: "Passo Oculto", efeito: "Invisibilidade." }], fonte: "Extra", categoria: "Raças Incomuns" },
    { nome: "Goblins", descricao: "Maliciosos.", aumento_atributo: "Escolha +2", caracteristicas: [{ nome: "Fúria do Pequeno", efeito: "Dano extra." }], fonte: "Extra", categoria: "Raças Incomuns" }
];

export const BACKGROUNDS: BackgroundData[] = [
    {
      "nome": "Amigo dos Animais",
      "descricao": "Pessoas que se importam com o equilíbrio da natureza, mas que também adoram um desafio, andam pelas florestas e pântanos buscando encontrar criaturas fantásticas e desconhecidas. Por outro lado, muitos amigos dos animais são simplesmente amados pela natureza como se fizessem parte dela.",
      "proficiencias": "Escolha um Kit dentre os recebidos e Adestrar Animais e Natureza",
      "equipamento": [
        "Qualquer arma simples (corpo-a-corpo ou à distância)",
        "Qualquer arma simples (corpo-a-corpo ou à distância)",
        "Kit de Caça e Rastreio de Criaturas ou Kit Médico"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Habitat Natural",
          "efeito": "Animais e Feras (inclusive hostis) normalmente o consideram outra criatura não hostil. Seus companheiros são tratados como membros aliados do seu bando, desde que não atuem de forma hostil."
        },
        {
          "nome": "Tarzan/Jane",
          "efeito": "De alguma forma você se acostumou com a linguagem de animais e feras. Ao passar um minuto interagindo com uma criatura não hostil você pode identificar alguma informação que ela já tenha conhecimento sobre o ambiente ou uma outra criatura."
        },
        {
          "nome": "Companheiro Inabalável",
          "efeito": "Você tem um companheiro que te concede a Ação 'Ajuda' no turno dele. Ele te entende e obedece comandos simples. Tendo 10 HP, 12 CA, 1d4 de dano, 12m, +1 para o ataque, e +4 em uma perícia, ou +2 em duas perícias. Você pode abrir mão das perícias e 6m de deslocamento para o dano se tornar 1d8."
        }
      ],
      "fonte": "[1]"
    },
    {
      "nome": "Aristocrata",
      "descricao": "Pessoas que entendem de riqueza, poder e privilégios. Mas não só entendem, elas desfrutam e estão acostumadas a isso. Através de algum título de nobreza, sua família exerce algum tipo de influência política significativa.",
      "proficiencias": "História e Religião",
      "equipamento": [
        "Celular ou Câmera",
        "Computador",
        "Mochila 3 (Mala)",
        "Qualquer arma simples (corpo-a-corpo ou à distância)"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Posição Privilegiada",
          "efeito": "Você é bem-vindo na alta sociedade e as pessoas assumem que você tem o direito de estar onde está. As pessoas comuns fazem todos os esforços para acomodá-lo e evitar seu desprazer, e outros nobres o tratam como um membro da mesma classe social. Você pode conseguir uma audiência com uma figura de autoridade local se precisar."
        },
        {
          "nome": "Mauricinho / Patricinha",
          "efeito": "Você é acostumado a viver abastado, comendo, festejando e usufruindo do bom e do melhor... às custas de sua família. É desejável que haja algum acordo estabelecido pela família para essa 'mesada' ser repassada ao jogador. Você recebe toda semana uma quantia correspondente aos recursos financeiros de sua família de acordo com a tabela ao rolar 1d4: (1) Classe Média Alta: 50-150; (2) Classe Alta: 200-500; (3) Rico: 600-1500; (4) Jogador de aviãozinho de nota de $100: 2000-5000."
        }
      ],
      "fonte": "[1]"
    },
    {
      "nome": "Artista",
      "descricao": "Pessoas com as mais variadas capacidades de entretenimento se aventuram no mundo artístico para realizar seus sonhos vivendo daquilo que amam ou buscando alcançar fama e dinheiro.",
      "proficiencias": "Kit de Ferramenta de Ofício e escolha 3 dentre: Acrobacia, Atuação, Intuição ou Prestidigitação",
      "equipamento": [
        "Mala de Roupas ou Mochila Comum/Maleta",
        "Câmera ou Celular",
        "Kit de Ferramentas de Ofício"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Tudo no @",
          "efeito": "Comerciantes que negociam com você reconhecem seu trabalho como artista, você tem chance (50%) de pagar suas compras com merchandising (apresentação ou divulgação pública dos produtos) nas suas mídias de comunicação."
        },
        {
          "nome": "Virando a Cadeira - Fascinar Espectadores",
          "efeito": "Apresentar sua arte às pessoas antes de conversar ou negociar, faz com que fiquem fascinadas por você e tenham uma inclinação a concordar com sua opinião, tomando sua palavra com mais peso. Vantagem em testes (checks) de Carisma. (Não TRs)"
        }
      ],
      "fonte": "[2]"
    },
    {
      "nome": "Assassino (Marcial)",
      "descricao": "Assassinos famosos como a família Zoldyck e ainda outros, desenvolvem habilidades próprias para sua profissão e, com isso, se tornam peritos naquilo que fazem. A arte de matar de forma rápida.",
      "proficiencias": "Escolha um Kit dentre os recebidos e Acrobacia e Furtividade",
      "equipamento": [
        "Adaga/Faca",
        "Veneno Variante: 1 frasco (Beijo do Vampiro)",
        "Pochete de Perna",
        "Kit de disfarce ou Kit de Falsificação"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Eco do Ritmo",
          "efeito": "Se concentrar em seu turno completo (sem sofrer danos de ataques ou realizar ações) projeta um padrão hipnótico da sua imagem para quem o olha, fazendo com que todas as criaturas hostis tenham desvantagem em jogadas de ataque direcionadas a você até que seja acertado."
        },
        {
          "nome": "Sumidão",
          "efeito": "Vantagem em testes de furtividade de qualquer natureza e não é descoberto ao realizar um ataque enquanto se está furtivo."
        },
        {
          "nome": "Máquina de Matar",
          "efeito": "Dano dobrado (nos dados) em ataques realizados enquanto se está oculto/furtivo."
        }
      ],
      "fonte": "[2]"
    },
    {
      "nome": "Caçador de Feras",
      "descricao": "Nesse mundo existem diversas criaturas desconhecidas e hostis que se reproduzem nas sombras enquanto sobrepujam habitat naturais de outras criaturas. Com isso, o risco para a população humana e civilizada aumenta.",
      "proficiencias": "Escolha um Kit dentre os recebidos e Natureza e Sobrevivência",
      "equipamento": [
        "Espingarda Carregada ou Tazer",
        "Kit de Caça e Rastreio de Criaturas ou Kit Antídoto",
        "Qualquer arma simples ou Marcial (corpo-a-corpo ou à distância) e Rede"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Temos que Pegar!",
          "efeito": "Vantagem em todos os testes relacionados a rastrear feras naturais e bestas mágicas (inclusive bestas de NEN)."
        },
        {
          "nome": "Desbravador",
          "efeito": "Você recebe +2 em sobrevivência e anula qualquer penalidade de sobrevivência não causadas por Hatsus, como Exaustão. Além disso não sofre penalidades de deslocamento por terrenos difíceis ou clima ruim."
        }
      ],
      "fonte": "[2, 3]"
    },
    {
      "nome": "Cientista/Técnico",
      "descricao": "Após muito estudo e dedicação, começam a arriscar a vida também no campo experimental para comprovar suas teorias e hipóteses. Podem usar dos mais diversos recursos à sua disposição de forma engenhosa para fazer com que as probabilidades se dobrem a seu favor.",
      "proficiencias": "Escolha 2 perícias com Kits e 3 dentre: História, Investigação, Medicina, Natureza, Prestidigitação, Religião ou Sobrevivência. Incremento no Valor de Habilidade: Aumente em 1 o valor de Inteligência ou Sabedoria.",
      "equipamento": [
        "Qualquer arma simples (corpo-a-corpo ou à distância)",
        "1 Mochila Comum/Maleta",
        "Kit Antídoto ou Kit Médico",
        "Kit de Armas ou Kit Forense ou Kit de Hacker"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Explorar Fraqueza (Marcial)",
          "efeito": "O personagem pode utilizar sua ação principal para analisar o oponente ou situação tendo vantagem no próximo ataque contra um inimigo ou teste baseado em inteligência. Se utilizado em combate, depois da primeira análise, a característica pode ser usada outras vezes como ação bônus em um mesmo oponente."
        },
        {
          "nome": "Mestre do Planejamento",
          "efeito": "Ao utilizar um item / kit escolhido no antecedente, você ganha um 1d6 para rolar em qualquer jogada ou teste cabível 3 vezes por dia. Não aplicável a danos."
        }
      ],
      "fonte": "[3]"
    },
    {
      "nome": "Criminoso",
      "descricao": "Essas pessoas normalmente vivem à margem da lei, desprezando e quebrando os regulamentos da sociedade. Estão quase sempre envolvidos com roubo e violência, abundantes na sociedade.",
      "proficiencias": "Escolha um Kit dentre os recebidos e Enganação e Furtividade",
      "equipamento": [
        "Qualquer arma simples ou Marcial",
        "1 Pochete",
        "Opção Cleptomaníaco: 1 Celular roubado com 5 informações, Kit Ferramentas Ofício",
        "Opção Estelionatário: Kit de Falsificação ou Kit de Disfarce",
        "Opção Político Corrupto: Pen-Drive com informações de 1 nome conhecido",
        "Opção Traficante: Pochete, Um maço com 1.500 $, Celular com contato de fornecedor"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Cleptomaníaco",
          "efeito": "Inicia com celular roubado e kit de ferramentas de ofício."
        },
        {
          "nome": "Estelionatário",
          "efeito": "Acesso a kits de falsificação ou disfarce para golpes."
        },
        {
          "nome": "Político Corrupto",
          "efeito": "Possui informações privilegiadas (Pen-Drive) para manipular poder e influência."
        },
        {
          "nome": "Traficante",
          "efeito": "Inicia com recursos financeiros de vendas ilícitas e contatos de fornecedores."
        }
      ],
      "fonte": "[3]"
    },
    {
      "nome": "Discípulo",
      "descricao": "Uma pessoa que é orientada por um mestre e normalmente continua seguindo suas orientações. Dependendo do mestre o discípulo pode se desenvolver em áreas diferentes a partir de suas aptidões.",
      "proficiencias": "Kit de Ferramenta de Ofício e Escolha 3 perícias quaisquer",
      "equipamento": [
        "Celular com contato ou anotações de seu mestre",
        "Qualquer arma simples ou Marcial (corpo-a-corpo ou à distância)",
        "Kit de Ferramentas de Ofício"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Abre-te Sésamo",
          "efeito": "Você consegue acessar alguns lugares ou pessoas e informações a partir da fama do seu mestre e da credibilidade que o nome lhe confere."
        },
        {
          "nome": "Mateus 28.18-20 (Possivelmente Marcial)",
          "efeito": "Seu mestre supostamente morreu ou desapareceu, porém ele lhe concedeu um ensinamento, poder, item, equipamento ou marca que te permite continuar sua história."
        }
      ],
      "fonte": "[3]"
    },
    {
      "nome": "Guarda Costas",
      "descricao": "Arduamente treinados para trabalhos físicos, guarda-costas podem ser pessoas dispostas a fazer um trabalho perigoso por dinheiro, mas também é um papel que costumeiramente é possível encontrar antigos militares e lutadores treinados.",
      "proficiencias": "Atletismo e Intimidação",
      "equipamento": [
        "Pistola",
        "Qualquer arma simples ou Marcial (corpo-a-corpo ou à distância)"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Artista Marcial (Marcial)",
          "efeito": "Você treinou técnicas e desenvolveu seu corpo ao máximo para o combate corpo-a-corpo. Seus golpes desarmados causam 1d6 no lugar de 1d4."
        },
        {
          "nome": "Horário de Trabalho",
          "efeito": "Você consegue escolher uma pessoa para manter sua atenção de forma constante em batalha ou fora de batalha. Você tem vantagem e +2 em jogadas de percepção para encontrar essa pessoa."
        }
      ],
      "fonte": "[4]"
    },
    {
      "nome": "Líder",
      "descricao": "Você é uma pessoa que procura mudar a sociedade ao seu redor jogando na arena da política, pessoas e personalidades. Liderando seus aliados, amigos e rivais com base em seus caprichos.",
      "proficiencias": "Escolha três entre Enganação, História, Investigação ou Persuasão",
      "equipamento": [
        "1 pílula de Hemoglobina",
        "1 pílula de Hemoglobina variante: (Paracetamol & Dipirona concentrada)",
        "Qualquer arma simples (corpo-a-corpo ou à distância)",
        "Qualquer outro Kit"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Presença de Liderança",
          "efeito": "Sua presença notável e inspiradora concede 1d4 (grau básico) que pode ser utilizado em qualquer jogada de seus aliados (cada um) até o fim do dia. Se a jogada tiver sucesso por causa do dado, o dado aumenta um grau (torna-se 1d6) e assim por diante. Se falhar no grau básico, não pode ser usada no dia. Se falhar com dado aumentado, o grau apenas diminui. Se chegar a 1d20, o aliado recebe o benefício de transformar o dado básico em 1d6 em outros dias."
        }
      ],
      "fonte": "[4]"
    },
    {
      "nome": "Marinheiro",
      "descricao": "Você navegou em um navio pelo mar durante anos, nesse período, enfrentou poderosas tormentas, monstros abissais e os malditos piratas que tentavam enviar seu ganha-pão para as profundezas insondáveis do oceano.",
      "proficiencias": "Atletismo e Percepção",
      "equipamento": [
        "Corrente Pesada ou Rede",
        "Qualquer arma simples ou Marcial (corpo-a-corpo ou à distância)"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Grande Herói da Marinha",
          "efeito": "Todas as forças armadas te reconhecem por um grande feito conquistado. Você não gasta passagem em navios, jatos, aviões e dirigíveis. Possui Documento de patente, Experiência de Convés (imune a ser derrubado) e Mala de Roupas."
        },
        {
          "nome": "Imperador do Mar",
          "efeito": "Buscando mais poder você ouviu falar de NEN e precisa descobrir como acessar isso. Possui Experiência de Convés (imune a ser derrubado), Pistola ou Mosquete, Arma simples ou Marcial e Relógio à prova d’água com Bússola."
        }
      ],
      "fonte": "[4, 5]"
    },
    {
      "nome": "Mentalista",
      "descricao": "Conhecedores do funcionamento da mente, mentalistas são profissionais que trabalham com a realidade do pensamento ou com a ilusão. Normalmente Psicólogos, Psiquiatras e Mágicos Ilusionistas possuem essa capacidade.",
      "proficiencias": "Escolha um Kit dentre os recebidos e Enganação ou Persuasão e Intuição",
      "equipamento": [
        "Qualquer arma simples (corpo-a-corpo ou à distância)",
        "Kit de Falsificação ou Kit de Ferramenta de Ofício"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Perceptivo",
          "efeito": "+2 em testes de Percepção."
        },
        {
          "nome": "Referência Bibliográfica",
          "efeito": "Possui vantagem em todos os testes de Carisma contra humanoides com inteligência igual ou superior a Modificador 0 para convencê-los, ou enganá-los dentro de qualquer argumento."
        }
      ],
      "fonte": "[5]"
    },
    {
      "nome": "Negociante",
      "descricao": "Indivíduos acostumados a lidar com o público e, por isso, possuem facilidade na oratória e na persuasão.",
      "proficiencias": "Atuação, Persuasão e Prestidigitação",
      "equipamento": [
        "Qualquer equipamento dentro do orçamento de 2.000 $",
        "1 Mala de Roupas"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Camelô",
          "efeito": "Quando vender qualquer item seu usado, você consegue vendê-lo com o custo oficial, desde que esteja funcional."
        },
        {
          "nome": "Pechincheiro",
          "efeito": "Desconsiderando os itens iniciais, você consegue comprar qualquer item com desconto de 30% do valor de mercado desde que use a frase 'Mas a gente não pode conversar melhor esse preço, meu chefe?!'. Essa característica não é válida para armas de fogo, explosivos e itens de nível 'Místico / Especial'."
        }
      ],
      "fonte": "[5]"
    },
    {
      "nome": "Ninja (Marcial)",
      "descricao": "Esgueirando-se na noite ou no meio da multidão, submetendo seus corpos à torturas para acostumarem-se com a dor e aplicando técnicas nunca antes vistas por outros artistas marciais.",
      "proficiencias": "Escolha um Kit dentre os recebidos e Acrobacia ou Atletismo e Furtividade",
      "equipamento": [
        "Adaga/Faca; Fuma-Shuriken; Agulha Senbon (5); Soqueira com Lâminas (2); Shuriken (5)",
        "Kit de disfarce ou Kit de Falsificação",
        "Bola de gude expl. ou Granada de Luz/Fumaça",
        "Qualquer arma simples ou Marcial (corpo-a-corpo ou à distância)"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Furtividade Superior",
          "efeito": "Vantagem em testes de furtividade de qualquer natureza."
        },
        {
          "nome": "Jutsu: Clone das Sombras",
          "efeito": "Habilidade em Anexo (Manual do Hunter p. 81). Cria um clone sólido. 5/5 PV, mesmas características sem NEN. Pode usar ação bônus para comandar clones."
        },
        {
          "nome": "Jutsu: Substituição",
          "efeito": "Habilidade em Anexo (Manual do Hunter p. 81). Reação para fuga rápida com CA +5 e chance de aparecer em até 3m de onde estava."
        }
      ],
      "fonte": "[5, 6]"
    },
    {
      "nome": "Órfão",
      "descricao": "Você cresceu nas ruas, sozinho, órfão e pobre. Você não tinha ninguém para cuidar de você ou te alimentar, então, aprendeu a se virar sozinho.",
      "proficiencias": "Escolha 2 perícias com Kits recebidos. Recebe ainda Furtividade e Intuição ou Prestidigitação",
      "equipamento": [
        "Kit de Disfarce",
        "Kit de Ferramentas de Ofício ou Kit de Armas",
        "Qualquer arma simples (corpo-a-corpo ou à distância)"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Segredos da Cidade",
          "efeito": "Você conhece os padrões secretos e o fluxo das cidades e pode encontrar passagens através da expansão urbana que os outros deixariam passar. Quando não em combate, você e companheiros podem viajar entre dois locais na cidade com o dobro da velocidade ou metade do custo."
        },
        {
          "nome": "Zé-Pequeno",
          "efeito": "Vantagem em todos os testes de Carisma quando se tratam de assuntos, pessoas e temas relacionados à máfia e ao conhecimento do submundo."
        },
        {
          "nome": "Insignificante",
          "efeito": "Os inimigos tendem a te ignorar se você não fizer nada que os ameace e nem for o foco inicial de um conflito. Você também pode passar por terrenos ocupados por oponentes em um combate como se passasse adjacente, não recebendo AdO."
        }
      ],
      "fonte": "[7]"
    },
    {
      "nome": "Recluso",
      "descricao": "Você viveu em reclusão – ou em uma comunidade isolada como um monastério ou completamente sozinho – por um período importante da sua vida.",
      "proficiencias": "Escolha 1 perícia com Kit recebido e Intuição, Medicina e Religião",
      "equipamento": [
        "Qualquer arma simples ou Marcial (corpo-a-corpo ou à distância)",
        "Kit de Armas ou Kit de Caça e Rastreio de Criaturas"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Monge (Marcial)",
          "efeito": "Vantagem em qualquer teste de constituição. Treinou técnicas corporais para o combate desarmado. Seus golpes desarmados causam 1d6 no lugar de 1d4."
        },
        {
          "nome": "Escravo",
          "efeito": "Resistente a intimidação com ou sem aura. Pessoas com posição de autoridade alheias a você tem desvantagem em qualquer teste de carisma que não lhe beneficie. Em batalha, tentativa de intimidação resistida concede ataque de oportunidade (sem reação preparada necessária)."
        }
      ],
      "fonte": "[7]"
    },
    {
      "nome": "Soldado",
      "descricao": "A guerra sempre esteve na vida de soldados. Treinando desde jovem, estudando o uso das armas e armaduras, aprendendo técnicas básicas de sobrevivência.",
      "proficiencias": "Escolha 1 perícia com Kit recebido e Atletismo e Intimidação ou Sobrevivência",
      "equipamento": [
        "Qualquer arma simples ou Marcial (corpo-a-corpo ou à distância)",
        "Kit de Armas ou Kit de Caça e Rastreio de Criaturas",
        "1 Mala de Roupas ou Mochila Comum/Maleta"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Batedor",
          "efeito": "Acostumado a abrir caminho para investigar planos do inimigo (Vantagem em Investigação e Furtividade quando estiver sozinho ou 20 metros separado do grupo investigando inimigos)."
        },
        {
          "nome": "Médico de Combate",
          "efeito": "Conhece procedimento que impede malefícios das pílulas de hemoglobina e suas variações e consegue aplicar em uma pessoa por dia."
        },
        {
          "nome": "Atirador de Elite",
          "efeito": "Habilidade de Atirador Aguçado (Manual do Hunter p. 80). Atacar alvos além da distância normal não impõe desvantagem. Ataques ignoram meia cobertura e três-quartos. Pode escolher sofrer -5 no acerto para adicionar +10 no dano."
        }
      ],
      "fonte": "[6, 7]"
    },
    {
      "nome": "Agente de Saúde",
      "descricao": "Um amor pela saúde dos outros, ou ainda um compromisso com a vida (seja por promessa ou dinheiro) domina todos dessa origem, como médicos, enfermeiros, veterinários...",
      "proficiencias": "Kit Médico ou Antídoto e Medicina e Percepção",
      "equipamento": [
        "Qualquer arma simples (corpo-a-corpo ou à distância)",
        "Kit Médico",
        "Kit Antídoto ou 3 pílulas de Hemoglobina variante: (Paracetamol e Dipirona Concentrado)"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Técnica Medicinal",
          "efeito": "Sempre que cura um personagem, você adiciona seu INTx2 no total de PV curados."
        },
        {
          "nome": "Primeiros Socorros",
          "efeito": "+3 em testes para estabilizar outros personagens. Aumenta o proveito do Kit de primeiros socorros de 3 usos para 6 usos."
        },
        {
          "nome": "Médico Experimental",
          "efeito": "Pode fazer qualquer antídoto com kit de primeiros socorros e algum item da natureza ao redor. Margem de funcionamento é de 30% (evolui para 50% no nível 3, 70% no nível 6 e 85% no nível 10)."
        }
      ],
      "fonte": "[8]"
    },
    {
      "nome": "Atleta",
      "descricao": "Você tem um físico primoroso e bem trabalhado, você competia/compete em algum tipo de esporte, individual ou coletivo.",
      "proficiencias": "Atletismo e Acrobacia ou Intuição ou Percepção",
      "equipamento": [
        "Qualquer arma simples (corpo-a-corpo ou à distância)",
        "1 pílula de Hemoglobina variante: (Morfina)"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Bolt",
          "efeito": "Seu físico primoroso lhe permite fazer uma ação de movimento extra ou saltar em distância metade de seu deslocamento."
        },
        {
          "nome": "Implacável",
          "efeito": "Se falhar em um teste de resistência, você pode rolar novamente para o teste, mas é obrigado a manter o novo resultado. Pode usar esse traço igual ao seu bônus de proficiência por dia."
        }
      ],
      "fonte": "[8]"
    },
    {
      "nome": "Chef",
      "descricao": "Um ótimo cozinheiro, com habilidades de impressionar qualquer um.",
      "proficiencias": "Com todos os kits recebidos e Sobrevivência, Percepção e História",
      "equipamento": [
        "Qualquer arma simples (corpo-a-corpo ou à distância)",
        "Kit de Cozinha",
        "Kit de Caça e Rastreio de Criaturas"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Sabor Único",
          "efeito": "Com os ingredientes você pode fazer qualquer um dos tipos de pratos, além de você ter um bônus de 1d6 em testes de CAR 'contra' pessoas que comeram sua comida em até uma semana."
        },
        {
          "nome": "Sabor de Casa",
          "efeito": "Com os ingredientes certos (teste de sobrevivência CD 10), você pode fazer uma comida que vale por um descanso curto (Um mesmo personagem não pode se beneficiar disso mais de uma vez a cada 24h)."
        }
      ],
      "fonte": "[8]"
    },
    {
      "nome": "Circense",
      "descricao": "Você sobrevivia com base em seu corpo e suas performances, fazendo malabares, piruetas e o que mais estivesse em seu arsenal. Poderia ser um artista de rua, ou ainda integrante de uma grande trupe.",
      "proficiencias": "Kit de Disfarce, Acrobacia, Atuação e Persuasão ou Enganação",
      "equipamento": [
        "Qualquer arma simples (corpo-a-corpo ou à distância)",
        "Kit de Disfarce",
        "Roupa Chique"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Performance",
          "efeito": "Você tem +5 em acrobacia ou prestidigitação para seus números."
        },
        {
          "nome": "Mimetismo",
          "efeito": "Você consegue imitar sons que já tenha escutado, incluindo vozes. Uma criatura que ouve os sons feitos por você pode perceber que são imitações com um sucesso em um teste de Sabedoria (Intuição) contestado por um teste seu de Carisma (Enganação)."
        }
      ],
      "fonte": "[8]"
    },
    {
      "nome": "Gamer",
      "descricao": "Alguém que vivia em casa jogando os mais diversos jogos, talvez um famoso pro-player, talvez apenas alguém que fugia da realidade nos games, mas uma coisa é certa, as telas eram o seu mundo.",
      "proficiencias": "Kit de Hacker, História e Intuição",
      "equipamento": [
        "Qualquer arma simples (corpo-a-corpo ou à distância)",
        "Dispositivo de PEM",
        "Computador, Celular e Pen Drive",
        "Kit de Hacker"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Dormir não dá XP",
          "efeito": "Ao invés de descansar, algumas latas de enérgico te fazem passar por um descanso normal, porém da próxima vez você precisará descansar."
        },
        {
          "nome": "Procrastinador",
          "efeito": "Você é acostumado a deixar tudo para a última hora, você consegue fazer tudo na metade do tempo, mas nem sempre ficará bom."
        }
      ],
      "fonte": "[9]"
    },
    {
      "nome": "Investigador",
      "descricao": "Um detetive, de renome ou não, trabalhando em busca de saber os mistérios do mundo, de casos policiais, ou daquilo que pegar mais.",
      "proficiencias": "Kit Forense, Investigação e Atuação ou Intuição ou Percepção ou Enganação",
      "equipamento": [
        "Pistola",
        "Kit Forense",
        "Ponto de rádio"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Detetive",
          "efeito": "O mestre sempre irá te falar uma coisa extra, sem precisar jogar investigação em toda cena de investigação."
        },
        {
          "nome": "Rede de Contatos",
          "efeito": "Graças à influência da sua agência, você pode obter cinco informações por campanha sem custo."
        }
      ],
      "fonte": "[9]"
    },
    {
      "nome": "Piloto",
      "descricao": "Alguém que manda muito bem no volante, um piloto de fuga, um corredor de Fórmula 1. Pra que frear se eu posso acelerar e dar um drift?",
      "proficiencias": "Percepção, Intuição e Prestidigitação (Pilotar)",
      "equipamento": [
        "Qualquer arma simples (corpo-a-corpo ou à distância)",
        "Moto (pode pagar a diferença para ter um carro)"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Manobras Maníacas",
          "efeito": "Com uma ação bônus, e desde que esteja dentro de um veículo, o jogador desvia de qualquer coisa menor que seu veículo automaticamente. Caso o objeto ou pessoa seja maior que seu veículo você pode realizar um teste de reflexos (CD 15)."
        },
        {
          "nome": "Piloto de Fuga",
          "efeito": "Com uma ação normal você pressiona o acelerador como nunca, dobrando sua velocidade atual enquanto em um veículo. O jogador não sofre penalidades resultantes da velocidade quando usando este poder."
        },
        {
          "nome": "Experiência no Volante",
          "efeito": "Você recebe +3 em testes para pilotar."
        }
      ],
      "fonte": "[9]"
    },
    {
      "nome": "Religioso",
      "descricao": "Talvez um padre, um pastor, talvez um fanático de uma religião pouco conhecida. Mas com certeza alguém a procura de mais pessoas para o seu 'culto' ou seita e suas ações o impulsionarão a acreditar no que você acredita... ou diz acreditar.",
      "proficiencias": "Religião e História",
      "equipamento": [
        "Qualquer arma simples (corpo-a-corpo ou à distância)",
        "Bíblia, ou qualquer outro livro sagrado (item de Roleplay)"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Pregar",
          "efeito": "Você recebe +3 em teste de Religião para acalmar. E quando acalmar alguém, a pessoa acalmada receberá uma ação protagonista para gastar no próximo turno."
        },
        {
          "nome": "Orador Público",
          "efeito": "Sempre que realizar um teste de Carisma (Persuasão) enquanto estiver falando para um grupo grande de pessoas, você é considerado proficiente na perícia de Persuasão e adiciona o dobro do seu bônus de proficiência para o teste, ao invés do seu bônus normal de proficiência."
        },
        {
          "nome": "Benção Divina",
          "efeito": "Após fazer uma oração a seu deus você se sente momentaneamente motivado e revigorado (seu modificador de SAB sobe um ponto)."
        }
      ],
      "fonte": "[9]"
    },
    {
      "nome": "Mestre de RPG",
      "descricao": "Você viveu sua vida narrando feitos incríveis, mas cansou de contar a história dos outros e resolveu começar sua própria aventura épica, e que os céus narrem suas conquistas.",
      "proficiencias": "Atuação, História e Enganação",
      "equipamento": [
        "Celular e Um kit de dados",
        "Computador",
        "Casaco reforçado"
      ],
      "caracteristicas_escolha": [
        {
          "nome": "Mestre do Improviso",
          "efeito": "Seus jogadores já botaram você em tanta enrascada que nada mais te surpreende, você se torna imune a condição 'surpreso', além disso você é capaz de pensar em uma solução para tudo que parece impossível, você tem vantagem em testes de carisma para convencer alguém de algo que você acabou de pensar."
        },
        {
          "nome": "Sombra do Verdadeiro Mestre",
          "efeito": "Uma vez por missão casualmente seu personagem diz algo que vai virar verdade, você não escolhe o que será isso, tudo que seu personagem falar poderá ser escolhido pelo mestre para isso, porém o mestre deve avisar a frase que se tornou verdade, no momento que ela for dita."
        }
      ],
      "fonte": "[10]"
    }
];
