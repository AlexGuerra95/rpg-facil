// Origens de Ordem Paranormal v1.3

export const ORIGINS = {
  academico: {
    id: 'academico',
    name: 'Acadêmico',
    description: 'Você dedica sua vida à pesquisa e ao estudo. O conhecimento é sua maior arma.',
    bonusSkills: ['Ciências', 'Investigação'],
    powerName: 'Saber é Poder',
    powerDescription: 'Quando faz um teste de Intelecto, pode gastar 2 PE para ganhar +5 nesse teste.'
  },
  agente_saude: {
    id: 'agente_saude',
    name: 'Agente de Saúde',
    description: 'Você foi treinado para salvar vidas em situações de emergência.',
    bonusSkills: ['Intuição', 'Medicina'],
    powerName: 'Técnica Medicinal',
    powerDescription: 'Sempre que cura PV, você cura +1 PV adicional por dado.'
  },
  amnesico: {
    id: 'amnesico',
    name: 'Amnésico',
    description: 'Você não se lembra de quem era. Seu passado é um mistério.',
    bonusSkills: ['Ciências', 'Atualidades'], // Pode ser alterado pelo mestre (regra diz "escolha duas")
    powerName: 'Vislumbres',
    powerDescription: 'Uma vez por sessão, pode fazer um teste de Intelecto (DT 10) para lembrar de algo útil.'
  },
  artista: {
    id: 'artista',
    name: 'Artista',
    description: 'Sua arte é sua vida, seja pintura, música ou atuação.',
    bonusSkills: ['Artes', 'Enganação'],
    powerName: 'Magnum Opus',
    powerDescription: 'Você ganha +1 PE por NEX. Sua arte inspira seus aliados.'
  },
  atleta: {
    id: 'atleta',
    name: 'Atleta',
    description: 'Seu corpo é seu templo. Você treinou para superar limites físicos.',
    bonusSkills: ['Acrobacia', 'Atletismo'],
    powerName: '110%',
    powerDescription: 'Pode gastar 2 PE para ganhar +5 em um teste de Força ou Agilidade.'
  },
  chef: {
    id: 'chef',
    name: 'Chef',
    description: 'Cozinhar é uma arte e sobrevivência.',
    bonusSkills: ['Fortitude', 'Sobrevivência'], // Ajustado conforme livro (Profissão: Cozinheiro é implícito)
    powerName: 'Ingrediente Secreto',
    powerDescription: 'Durante um interlúdio, pode cozinhar. Aliados alimentados ganham +1d6 PE temporários.'
  },
  criminoso: {
    id: 'criminoso',
    name: 'Criminoso',
    description: 'Você viveu à margem da lei e aprendeu a se virar.',
    bonusSkills: ['Crime', 'Furtividade'],
    powerName: 'O Crime Compensa',
    powerDescription: 'Você começa com um item de Categoria I a mais.'
  },
  cultista: {
    id: 'cultista',
    name: 'Cultista Arrependido',
    description: 'Você serviu ao paranormal, mas agora luta contra ele.',
    bonusSkills: ['Ocultismo', 'Religião'],
    powerName: 'Traços do Outro Lado',
    powerDescription: 'Você começa com um poder paranormal à sua escolha (sem custo de Sanidade inicial).'
  },
  desgarrado: {
    id: 'desgarrado',
    name: 'Desgarrado',
    description: 'Você não tem lar e aprendeu a sobreviver nas ruas.',
    bonusSkills: ['Fortitude', 'Sobrevivência'],
    powerName: 'Calejado',
    powerDescription: 'Você ganha +1 PV por nível de NEX.'
  },
  engenheiro: {
    id: 'engenheiro',
    name: 'Engenheiro',
    description: 'Você entende como as coisas funcionam e como consertá-las.',
    bonusSkills: ['Profissão', 'Tecnologia'],
    powerName: 'Ferramentas Favoritas',
    powerDescription: 'Escolha um item (tipo equipamento). Você reduz a categoria dele em I.'
  },
  executivo: {
    id: 'executivo',
    name: 'Executivo',
    description: 'O mundo corporativo te ensinou a negociar e liderar.',
    bonusSkills: ['Diplomacia', 'Profissão'],
    powerName: 'Processo',
    powerDescription: 'Pode gastar 2 PE para substituir um teste de Perícia por um teste de Profissão (Diplomacia ou Atualidades).'
  },
  investigador: {
    id: 'investigador',
    name: 'Investigador',
    description: 'Seu trabalho é descobrir a verdade, custe o que custar.',
    bonusSkills: ['Investigação', 'Percepção'],
    powerName: 'Faro para Pistas',
    // CORREÇÃO: "Vantagem" -> "+5"
    powerDescription: 'Gasta 1 PE para receber +5 em testes de Investigação para procurar pistas.'
  },
  lutador: {
    id: 'lutador',
    name: 'Lutador',
    description: 'Você resolve seus problemas com os punhos.',
    bonusSkills: ['Luta', 'Reflexos'],
    powerName: 'Mão Pesada',
    powerDescription: '+2 em rolagens de dano com ataques corpo a corpo.'
  },
  magnata: {
    id: 'magnata',
    name: 'Magnata',
    description: 'Você tem recursos ilimitados.',
    bonusSkills: ['Diplomacia', 'Pilotagem'],
    powerName: 'Patrocinador',
    powerDescription: 'Seu limite de crédito é sempre considerado um grau acima do atual.'
  },
  mercenario: {
    id: 'mercenario',
    name: 'Mercenário',
    description: 'Você luta por dinheiro, mas é profissional no que faz.',
    bonusSkills: ['Iniciativa', 'Intimidação'],
    powerName: 'Posição de Vantagem',
    powerDescription: 'Contra inimigos que ainda não agiram na rodada, causa +1d8 de dano extra.'
  },
  militar: {
    id: 'militar',
    name: 'Militar',
    description: 'Treinamento tático e disciplina são sua base.',
    bonusSkills: ['Pontaria', 'Tática'],
    powerName: 'Para Bellum',
    powerDescription: '+2 em jogadas de dano com armas de fogo.'
  },
  operario: {
    id: 'operario',
    name: 'Operário',
    description: 'Trabalho duro e força bruta constroem o mundo.',
    bonusSkills: ['Fortitude', 'Profissão'],
    powerName: 'Ferramenta de Trabalho',
    powerDescription: 'Escolha uma arma (machado, marreta, picareta). Ela conta como uma categoria inferior e você recebe +1 no ataque com ela.'
  },
  policial: {
    id: 'policial',
    name: 'Policial',
    description: 'Servir e proteger. Você conhece as ruas e a lei.',
    bonusSkills: ['Percepção', 'Pontaria'],
    powerName: 'Patrulha',
    powerDescription: '+2 em Defesa.'
  },
  religioso: {
    id: 'religioso',
    name: 'Religioso',
    description: 'Sua fé é sua força contra as trevas.',
    bonusSkills: ['Religião', 'Vontade'],
    powerName: 'Acalentar',
    powerDescription: 'Ao usar a ação Acalmar, cura +1d6 de Sanidade além do normal.'
  },
  servidor: {
    id: 'servidor',
    name: 'Servidor Público',
    description: 'Burocracia e organização são seus aliados.',
    bonusSkills: ['Intuição', 'Vontade'],
    powerName: 'Espírito de Equipe',
    powerDescription: 'Ao realizar a ação Ajudar, o bônus concedido aumenta para +5.'
  },
  teorico: {
    id: 'teorico',
    name: 'Teórico da Conspiração',
    description: 'A verdade está lá fora e você vai provar.',
    bonusSkills: ['Investigação', 'Ocultismo'],
    powerName: 'Eu Já Sabia',
    powerDescription: 'Ganha resistência a dano Mental igual ao seu Intelecto.'
  },
  ti: {
    id: 'ti',
    name: 'Trabalhador de T.I.',
    description: 'O mundo é digital e você fala a língua dele.',
    bonusSkills: ['Investigação', 'Tecnologia'],
    powerName: 'Motor de Busca',
    powerDescription: 'Pode substituir testes de Ocultismo ou Investigação (para pesquisa) por Tecnologia, gastando 2 PE.'
  },
  trabalhador_rural: {
    id: 'trabalhador_rural',
    name: 'Trabalhador Rural',
    description: 'A vida no campo te fez resistente e prático.',
    bonusSkills: ['Adestramento', 'Sobrevivência'],
    powerName: 'Desbravador',
    powerDescription: 'Ignora terreno difícil e não sofre penalidades por clima ou ambiente natural.'
  },
  trambiqueiro: {
    id: 'trambiqueiro',
    name: 'Trambiqueiro',
    description: 'A lábia é sua melhor ferramenta.',
    bonusSkills: ['Crime', 'Enganação'],
    powerName: 'Impostor',
    powerDescription: 'Pode gastar 2 PE para usar Enganação no lugar de outra perícia social em um teste.'
  },
  universitario: {
    id: 'universitario',
    name: 'Universitário',
    description: 'O ambiente acadêmico te preparou para pesquisar e aprender.',
    bonusSkills: ['Atualidades', 'Investigação'],
    powerName: 'Dedicação',
    powerDescription: 'Ganha +1 PE atual e +1 no limite de PE por turno.'
  },
  vitima: {
    id: 'vitima',
    name: 'Vítima',
    description: 'Você sobreviveu ao impossível, mas isso deixou marcas.',
    bonusSkills: ['Reflexos', 'Vontade'],
    powerName: 'Cicatrizes Psicológicas',
    powerDescription: '+1 em testes de resistência (Fortitude, Reflexos e Vontade).'
  }
};

export const getOriginById = (originId) => ORIGINS[originId] || null;