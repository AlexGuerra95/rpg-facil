export const POWERS = [
  // =================================================================================
  // CLASSE: COMBATENTE (Livro pág. 25)
  // =================================================================================
  {
    id: 'armamento_pesado',
    name: 'Armamento Pesado',
    description: 'Você recebe proficiência com armas pesadas.',
    class: 'combatente',
    type: 'classe',
    element: null,
    prerequisite: 'Força 2'
  },
  {
    id: 'artista_marcial_comb',
    name: 'Artista Marcial',
    description: 'Seus ataques desarmados causam 1d6 de dano, podem causar dano letal e se tornam ágeis. Em NEX 35% o dano sobe para 1d8 e em NEX 70% para 1d10.',
    class: 'combatente',
    type: 'classe',
    element: null,
    prerequisite: null
  },
  {
    id: 'ataque_oportunidade',
    name: 'Ataque de Oportunidade',
    description: 'Sempre que um ser sair voluntariamente de um espaço adjacente ao seu, você pode gastar uma reação e 1 PE para fazer um ataque corpo a corpo contra ele.',
    class: 'combatente',
    type: 'classe',
    element: null,
    prerequisite: null
  },
  {
    id: 'combate_duas_armas',
    name: 'Combater com Duas Armas',
    description: 'Se estiver empunhando duas armas (uma leve) e fizer a ação agredir, pode fazer dois ataques. Sofre -1d20 nos testes até o próximo turno.',
    class: 'combatente',
    type: 'classe',
    element: null,
    prerequisite: 'Agi 3, Treinado em Luta ou Pontaria'
  },
  {
    id: 'combate_defensivo',
    name: 'Combate Defensivo',
    description: 'Quando usa a ação agredir, pode combater defensivamente. Sofre -1d20 no ataque, mas recebe +5 na Defesa.',
    class: 'combatente',
    type: 'classe',
    element: null,
    prerequisite: 'Intelecto 2'
  },
  {
    id: 'golpe_demolidor',
    name: 'Golpe Demolidor',
    description: 'Quando usa a manobra quebrar ou ataca um objeto, gasta 1 PE para causar dois dados de dano extra do mesmo tipo da arma.',
    class: 'combatente',
    type: 'classe',
    element: null,
    prerequisite: 'For 2, Treinado em Luta'
  },
  {
    id: 'golpe_pesado',
    name: 'Golpe Pesado',
    description: 'Enquanto estiver empunhando uma arma corpo a corpo, o dano dela aumenta em mais um dado do mesmo tipo.',
    class: 'combatente',
    type: 'classe',
    element: null,
    prerequisite: 'Força 2'
  },
  {
    id: 'incansavel',
    name: 'Incansável',
    description: 'Uma vez por cena, você pode gastar 2 PE para fazer uma ação de investigação adicional (usando For ou Agi).',
    class: 'combatente',
    type: 'classe',
    element: null,
    prerequisite: 'Vigor 2'
  },
  {
    id: 'presteza_atletica',
    name: 'Presteza Atlética',
    description: 'Quando faz um teste de atletismo para facilitar investigação, pode gastar 1 PE para usar For ou Agi. Se passar, o próximo aliado recebe +1d20.',
    class: 'combatente',
    type: 'classe',
    element: null,
    prerequisite: 'Treinado em Atletismo'
  },
  {
    id: 'protecao_pesada',
    name: 'Proteção Pesada',
    description: 'Você recebe proficiência com Proteções Pesadas.',
    class: 'combatente',
    type: 'classe',
    element: null,
    prerequisite: 'NEX 30%'
  },
  {
    id: 'reflexos_defensivos',
    name: 'Reflexos Defensivos',
    description: 'Você recebe +2 em Defesa e em testes de resistência.',
    class: 'combatente',
    type: 'classe',
    element: null,
    prerequisite: 'Agilidade 2'
  },
  {
    id: 'saque_rapido',
    name: 'Saque Rápido',
    description: 'Você pode sacar ou guardar itens como uma ação livre. Se usar regra de munição, recarrega arma de disparo como ação livre 1x por rodada.',
    class: 'combatente',
    type: 'classe',
    element: null,
    prerequisite: 'Treinado em Iniciativa'
  },
  {
    id: 'segurar_gatilho',
    name: 'Segurar o Gatilho',
    description: 'Ao acertar um ataque com arma de fogo, pode gastar 2 PE para fazer outro ataque (custo cumulativo: 2, 4, 8...).',
    class: 'combatente',
    type: 'classe',
    element: null,
    prerequisite: 'NEX 60%'
  },
  {
    id: 'sentido_tatico',
    name: 'Sentido Tático',
    description: 'Gasta ação de movimento e 2 PE para analisar o ambiente: recebe bônus em Defesa e resistência igual ao seu Intelecto até o fim da cena.',
    class: 'combatente',
    type: 'classe',
    element: null,
    prerequisite: 'Int 2, Treinado em Percepção e Tática'
  },
  {
    id: 'tanque_de_guerra',
    name: 'Tanque de Guerra',
    description: 'Se usar proteção pesada, a Defesa e RD que ela fornece aumentam em +2.',
    class: 'combatente',
    type: 'classe',
    element: null,
    prerequisite: 'Proteção Pesada'
  },
  {
    id: 'tiro_certeiro',
    name: 'Tiro Certeiro',
    description: 'Com armas de disparo, soma Agilidade no dano e ignora penalidade contra alvos em combate corpo a corpo.',
    class: 'combatente',
    type: 'classe',
    element: null,
    prerequisite: 'Treinado em Pontaria'
  },
  {
    id: 'tiro_cobertura',
    name: 'Tiro de Cobertura',
    description: 'Ação padrão e 1 PE: Dispara para forçar alvo a se proteger (Pontaria vs Vontade). Se vencer, alvo não sai do lugar e sofre -5 no ataque.',
    class: 'combatente',
    type: 'classe',
    element: null,
    prerequisite: null
  },

  // =================================================================================
  // CLASSE: ESPECIALISTA (Livro pág. 29)
  // =================================================================================
  {
    id: 'artista_marcial_esp',
    name: 'Artista Marcial',
    description: 'Seus ataques desarmados causam 1d6 de dano, podem causar dano letal e se tornam ágeis. (Igual ao de combatente).',
    class: 'especialista',
    type: 'classe',
    element: null,
    prerequisite: null
  },
  {
    id: 'balistica_avancada',
    name: 'Balística Avançada',
    description: 'Você recebe proficiência com armas táticas de fogo e +2 em rolagens de dano com armas de fogo.',
    class: 'especialista',
    type: 'classe',
    element: null,
    prerequisite: 'Agilidade 1'
  },
  {
    id: 'conhecimento_aplicado',
    name: 'Conhecimento Aplicado',
    description: 'Quando faz teste de perícia (exceto Luta/Pontaria), pode gastar 2 PE para mudar atributo-base para Intelecto.',
    class: 'especialista',
    type: 'classe',
    element: null,
    prerequisite: 'Intelecto 2'
  },
  {
    id: 'hacker',
    name: 'Hacker',
    description: 'Recebe +5 em Tecnologia para invadir sistemas e diminui o tempo para ação completa.',
    class: 'especialista',
    type: 'classe',
    element: null,
    prerequisite: 'Treinado em Tecnologia'
  },
  {
    id: 'maos_rapidas',
    name: 'Mãos Rápidas',
    description: 'Ao fazer teste de Crime, pode pagar 1 PE para fazê-lo como uma ação livre.',
    class: 'especialista',
    type: 'classe',
    element: null,
    prerequisite: 'Agi 3, Treinado em Crime'
  },
  {
    id: 'mochila_de_utilidades',
    name: 'Mochila de Utilidades',
    description: 'Um item a sua escolha (exceto armas) conta como uma categoria abaixo e ocupa 1 espaço a menos.',
    class: 'especialista',
    type: 'classe',
    element: null,
    prerequisite: null
  },
  {
    id: 'movimento_tatico',
    name: 'Movimento Tático',
    description: 'Pode gastar 1 PE para ignorar penalidade de terreno difícil e escalar até o fim do turno.',
    class: 'especialista',
    type: 'classe',
    element: null,
    prerequisite: 'Treinado em Atletismo'
  },
  {
    id: 'na_trilha_certa',
    name: 'Na Trilha Certa',
    description: 'Sempre que tiver sucesso em procurar pistas, pode gastar 1 PE para receber +1d20 no próximo teste (cumulativo).',
    class: 'especialista',
    type: 'classe',
    element: null,
    prerequisite: null
  },
  {
    id: 'nerd',
    name: 'Nerd',
    description: '1x por cena, gasta 2 PE para fazer teste de Atualidades (DT 20). Se passar, recebe uma informação útil/dica.',
    class: 'especialista',
    type: 'classe',
    element: null,
    prerequisite: null
  },
  {
    id: 'ninja_urbano',
    name: 'Ninja Urbano',
    description: 'Proficiência em armas táticas corpo a corpo e disparo (não fogo). +2 no dano com elas.',
    class: 'especialista',
    type: 'classe',
    element: null,
    prerequisite: 'Agilidade 2'
  },
  {
    id: 'pensamento_agil',
    name: 'Pensamento Ágil',
    description: '1x por rodada em cena de investigação, gasta 2 PE para fazer ação de procurar pistas adicional.',
    class: 'especialista',
    type: 'classe',
    element: null,
    prerequisite: null
  },
  {
    id: 'perito_explosivos',
    name: 'Perito em Explosivos',
    description: 'Soma Intelecto na DT dos seus explosivos e pode excluir alvos da área igual ao Intelecto.',
    class: 'especialista',
    type: 'classe',
    element: null,
    prerequisite: null
  },
  {
    id: 'primeira_impressao',
    name: 'Primeira Impressão',
    description: 'Recebe +2d20 no primeiro teste de Diplomacia, Enganação, Intimidação ou Intuição na cena.',
    class: 'especialista',
    type: 'classe',
    element: null,
    prerequisite: null
  },

  // =================================================================================
  // CLASSE: OCULTISTA (Livro pág. 33)
  // =================================================================================
  {
    id: 'camuflar_ocultismo',
    name: 'Camuflar Ocultismo',
    description: 'Esconde símbolos como ação livre. Pode gastar +2 PE para lançar ritual sem gestos e componentes.',
    class: 'ocultista',
    type: 'classe',
    element: null,
    prerequisite: null
  },
  {
    id: 'criar_selo',
    name: 'Criar Selo',
    description: 'Pode fabricar selos paranormais de rituais que conheça em interlúdio. Máximo de selos igual a Presença.',
    class: 'ocultista',
    type: 'classe',
    element: null,
    prerequisite: null
  },
  {
    id: 'envolto_misterio',
    name: 'Envolto em Mistério',
    description: 'Recebe +5 em Enganação e Intimidação contra pessoas não treinadas em Ocultismo.',
    class: 'ocultista',
    type: 'classe',
    element: null,
    prerequisite: null
  },
  {
    id: 'especialista_em_elementos',
    name: 'Especialista em Elemento',
    description: 'Escolha um elemento. A DT para resistir aos seus rituais desse elemento aumenta em +2.',
    class: 'ocultista',
    type: 'classe',
    element: null, 
    prerequisite: null
  },
  {
    id: 'ferramentas_paranormais',
    name: 'Ferramentas Paranormais',
    description: 'Reduz a categoria de um item paranormal em I e pode ativar itens sem pagar custo de PE.',
    class: 'ocultista',
    type: 'classe',
    element: null,
    prerequisite: 'Intelecto 2'
  },
  {
    id: 'fluxo_poder',
    name: 'Fluxo de Poder',
    description: 'Pode manter dois efeitos sustentados com apenas uma ação livre (pagando custo de cada um).',
    class: 'ocultista',
    type: 'classe',
    element: null,
    prerequisite: 'NEX 60%'
  },
  {
    id: 'guiado_paranormal',
    name: 'Guiado pelo Paranormal',
    description: '1x por cena, gasta 2 PE para fazer uma ação de investigação adicional.',
    class: 'ocultista',
    type: 'classe',
    element: null,
    prerequisite: null
  },
  {
    id: 'identificacao_paranormal',
    name: 'Identificação Paranormal',
    description: 'Recebe +10 em Ocultismo para identificar criaturas, objetos ou rituais.',
    class: 'ocultista',
    type: 'classe',
    element: null,
    prerequisite: null
  },
  {
    id: 'improvisar_componentes',
    name: 'Improvisar Componentes',
    description: '1x por cena, ação completa e Investigação (DT 15) para encontrar componentes ritualísticos no local.',
    class: 'ocultista',
    type: 'classe',
    element: null,
    prerequisite: null
  },
  {
    id: 'intuicao_paranormal',
    name: 'Intuição Paranormal',
    description: 'Soma Intelecto ou Presença em testes de facilitar investigação.',
    class: 'ocultista',
    type: 'classe',
    element: null,
    prerequisite: null
  },
  {
    id: 'mestre_em_elemento',
    name: 'Mestre em Elemento',
    description: 'O custo para lançar rituais do elemento escolhido (no Especialista) diminui em -1 PE.',
    class: 'ocultista',
    type: 'classe',
    element: null,
    prerequisite: 'Especialista em Elemento, NEX 45%'
  },
  {
    id: 'ritual_potente',
    name: 'Ritual Potente',
    description: 'Soma Intelecto nas rolagens de dano ou cura de seus rituais.',
    class: 'ocultista',
    type: 'classe',
    element: null,
    prerequisite: 'Intelecto 2'
  },
  {
    id: 'ritual_predileto',
    name: 'Ritual Predileto',
    description: 'Escolha um ritual. Reduz o custo dele em -1 PE (cumulativo com outras reduções).',
    class: 'ocultista',
    type: 'classe',
    element: null,
    prerequisite: null
  },
  {
    id: 'tatuagem_ritualistica',
    name: 'Tatuagem Ritualística',
    description: 'Símbolos na pele reduzem em -1 PE o custo de rituais de alcance pessoal em você.',
    class: 'ocultista',
    type: 'classe',
    element: null,
    prerequisite: null
  },

  // =================================================================================
  // PODERES PARANORMAIS (Livro pág. 114)
  // =================================================================================
  {
    id: 'aprender_ritual',
    name: 'Aprender Ritual',
    description: 'Aprende um ritual de 1º círculo. Em NEX 45%+ pode ser 2º, em 75%+ pode ser 3º. Afinidade: Aprende mais um ritual (total 2).',
    class: 'geral',
    type: 'paranormal',
    element: 'Geral', 
    prerequisite: 'Intelecto 1'
  },
  {
    id: 'expansao_de_conhecimento',
    name: 'Expansão de Conhecimento',
    description: 'Aprende um poder de outra classe (não trilha). Afinidade: Aprende um segundo poder de outra classe.',
    class: 'geral',
    type: 'paranormal',
    element: 'Conhecimento',
    prerequisite: 'Conhecimento 1'
  },
  {
    id: 'percepcao_paranormal',
    name: 'Percepção Paranormal',
    description: 'Ao procurar pistas, pode rolar novamente um dado com resultado menor que 10. Afinidade: Pode rolar novamente até dois dados.',
    class: 'geral',
    type: 'paranormal',
    element: 'Conhecimento',
    prerequisite: null
  },
  {
    id: 'precognicao',
    name: 'Precognição',
    description: 'Recebe +2 em Defesa e testes de resistência. Afinidade: Imune à condição desprevenido.',
    class: 'geral',
    type: 'paranormal',
    element: 'Conhecimento',
    prerequisite: 'Conhecimento 1'
  },
  {
    id: 'sensitivo',
    name: 'Sensitivo',
    description: 'Recebe +5 em Diplomacia, Intimidação e Intuição. Afinidade: Em testes opostos com essas perícias, oponente sofre -1d20.',
    class: 'geral',
    type: 'paranormal',
    element: 'Conhecimento',
    prerequisite: null
  },
  {
    id: 'visao_do_oculto',
    name: 'Visão do Oculto',
    description: 'Recebe +5 em Percepção e enxerga no escuro. Afinidade: Ignora camuflagem.',
    class: 'geral',
    type: 'paranormal',
    element: 'Conhecimento',
    prerequisite: null
  },
  {
    id: 'afortunado',
    name: 'Afortunado',
    description: 'Pode rolar novamente um 1 em qualquer dado (exceto d20). Afinidade: Pode rolar novamente também um 1 no d20 uma vez por teste.',
    class: 'geral',
    type: 'paranormal',
    element: 'Energia',
    prerequisite: null
  },
  {
    id: 'campo_protetor',
    name: 'Campo Protetor',
    description: 'Ao usar esquiva, gasta 1 PE para receber +5 na Defesa. Afinidade: Recebe também +5 em Reflexos e, se passar no teste para metade do dano, não sofre dano.',
    class: 'geral',
    type: 'paranormal',
    element: 'Energia',
    prerequisite: 'Energia 1'
  },
  {
    id: 'causalidade_fortuita',
    name: 'Causalidade Fortuita',
    description: 'DT para procurar pistas diminui em -5 até encontrar uma. Afinidade: DT para procurar pistas sempre diminui em -5.',
    class: 'geral',
    type: 'paranormal',
    element: 'Energia',
    prerequisite: null
  },
  {
    id: 'golpe_de_sorte',
    name: 'Golpe de Sorte',
    description: 'Recebe +1 na margem de ameaça. Afinidade: Recebe +1 no multiplicador de crítico.',
    class: 'geral',
    type: 'paranormal',
    element: 'Energia',
    prerequisite: 'Energia 1'
  },
  {
    id: 'manipular_entropia',
    name: 'Manipular Entropia',
    description: 'Gasta 2 PE para forçar outro ser a rolar novamente um dado de um teste. Afinidade: O alvo rola novamente todos os dados.',
    class: 'geral',
    type: 'paranormal',
    element: 'Energia',
    prerequisite: 'Energia 1'
  },
  {
    id: 'encarar_morte',
    name: 'Encarar a Morte',
    description: 'Em cenas de ação, seu limite de PE aumenta em +1. Afinidade: Limite aumenta em +2 (total +3).',
    class: 'geral',
    type: 'paranormal',
    element: 'Morte',
    prerequisite: null
  },
  {
    id: 'escapar_morte',
    name: 'Escapar da Morte',
    description: '1x por cena, ao cair a 0 PV, fica com 1 PV (exceto dano massivo). Afinidade: Evita completamente o dano. Se massivo, fica com 1 PV.',
    class: 'geral',
    type: 'paranormal',
    element: 'Morte',
    prerequisite: 'Morte 1'
  },
  {
    id: 'potencial_aprimorado',
    name: 'Potencial Aprimorado',
    description: 'Recebe +1 PE por nível de NEX. Afinidade: Recebe +1 PE adicional (total +2 PE por NEX).',
    class: 'geral',
    type: 'paranormal',
    element: 'Morte',
    prerequisite: null
  },
  {
    id: 'potencial_reaproveitado',
    name: 'Potencial Reaproveitado',
    description: 'Ao passar em teste de resistência, ganha 2 PE temporários (cumulativos, somem fim da cena). Afinidade: Ganha 3 PE temporários.',
    class: 'geral',
    type: 'paranormal',
    element: 'Morte',
    prerequisite: null
  },
  {
    id: 'surto_temporal',
    name: 'Surto Temporal',
    description: '1x por cena, gasta 3 PE para realizar ação padrão adicional. Afinidade: Pode usar 1x por turno.',
    class: 'geral',
    type: 'paranormal',
    element: 'Morte',
    prerequisite: 'Morte 2'
  },
  {
    id: 'anatomia_insana',
    name: 'Anatomia Insana',
    description: 'Tem 50% de chance de ignorar dano extra de crítico ou furtivo. Afinidade: Imune a crítico e furtivo.',
    class: 'geral',
    type: 'paranormal',
    element: 'Sangue',
    prerequisite: 'Sangue 2'
  },
  {
    id: 'arma_de_sangue',
    name: 'Arma de Sangue',
    description: 'Gasta 2 PE para criar arma (dano 1d6 Sangue). Pode gastar 1 PE para atacar com ela 1x por turno como ataque extra. Afinidade: Arma permanente, dano 1d10.',
    class: 'geral',
    type: 'paranormal',
    element: 'Sangue',
    prerequisite: null
  },
  {
    id: 'sangue_de_ferro',
    name: 'Sangue de Ferro',
    description: 'Recebe +2 PV por nível de NEX. Afinidade: Recebe +5 em Fortitude e imune a veneno/doença.',
    class: 'geral',
    type: 'paranormal',
    element: 'Sangue',
    prerequisite: null
  },
  {
    id: 'sangue_fervente',
    name: 'Sangue Fervente',
    description: 'Enquanto machucado, recebe +1 em Agilidade ou Força (escolha a cada ativação). Afinidade: Bônus aumenta para +2.',
    class: 'geral',
    type: 'paranormal',
    element: 'Sangue',
    prerequisite: 'Sangue 2'
  },
  {
    id: 'sangue_vivo',
    name: 'Sangue Vivo',
    description: 'Ao ficar machucado, ganha cura acelerada 2. Afinidade: Cura acelerada 5.',
    class: 'geral',
    type: 'paranormal',
    element: 'Sangue',
    prerequisite: 'Sangue 1'
  },
  // PODERES DE CLASSE GERAIS
  {
    id: 'transcender_geral',
    name: 'Transcender',
    description: 'Escolha um poder paranormal. Você não ganha Sanidade neste nível.',
    class: 'geral',
    type: 'classe',
    element: null,
    prerequisite: null
  },
  {
    id: 'treinamento_pericia_geral',
    name: 'Treinamento em Perícia',
    description: 'Escolha duas perícias para se tornar treinado, ou aumentar grau de treinamento (veterano/expert).',
    class: 'geral',
    type: 'classe',
    element: null,
    prerequisite: null
  }
];