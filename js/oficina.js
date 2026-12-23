try {
/*
 * Filtro local e preventivo para textos que alimentam imagens.
 *
 * Deliberadamente não há armazenamento, envio, IA, rede ou dependências.
 * A lista é finita e conservadora: não promete cobrir todas as ofensas.
 * A decisão é textual; ela não tenta inferir a identidade de uma pessoa.
 */
(function () {
  'use strict';

  var documentRoot = typeof document !== 'undefined' ? document : null;
  var root = documentRoot && typeof documentRoot.querySelector === 'function'
    ? documentRoot.querySelector('#eo-app')
    : null;

  // Sem a raiz da página, este arquivo não cria estado global nem faz nada.
  if (!root) {
    return;
  }

  /*
   * Termos pedidos explicitamente e derivações escritas de forma explícita.
   * "gay" entra somente porque foi solicitado; não são adicionados outros
   * nomes neutros de sexualidade, raça ou religião.
   */
  var REQUESTED_TERMS = [
    'viado', 'viada', 'viadinho', 'viadinha', 'viadão', 'viadona',
    'viadagem', 'viadice', 'viadaria',
    'gay', 'gays', 'gayzinho', 'gayzinha', 'gayzão', 'gayzona',
    'gayzice', 'gayzada',
    'puta', 'puto', 'putinha', 'putinho', 'putão', 'putona',
    'putaria', 'putice', 'putedo',
    'viadões', 'gayzões', 'putões', 'putasso', 'putassa', 'putanheiro',
  ];

  /*
   * Palavrões e insultos inequívocos comuns em PT-BR, incluindo algumas
   * derivações frequentes. Acrescente termos novos aqui, não na expressão.
   */
  var COMMON_INSULTS = [
    'merda', 'merdinha', 'merdão', 'merdoso', 'merdosa',
    'porra', 'porrinha', 'porrão', 'porraria',
    'caralho', 'caralhudo', 'cacete',
    'foda', 'foder', 'fodendo', 'fodido', 'fodida', 'fudido', 'fudida',
    'fodase',
    'buceta', 'boceta', 'piroca', 'sacanagem', 'sacana',
    'idiota', 'imbecil', 'babaca', 'otário', 'otária',
    'escroto', 'escrota', 'cretino', 'cretina', 'canalha',
    'desgraçado', 'desgraçada', 'arrombado', 'arrombada',
    'vagabundo', 'vagabunda', 'lazarento', 'lazarenta',
    'retardado', 'retardada', 'nojento', 'nojenta',
    'safado', 'safada', 'ridículo', 'ridícula',
    'filhodaputa', 'filhadaputa', 'fdp',
  ];

  /*
   * Não entram intencionalmente: "Cu" (símbolo químico do cobre), macaco,
   * pau e veado como palavras de animais/objetos. Também não há catálogo de
   * identidades neutras nem de insultos raciais ou religiosos.
   */
  var ALL_TERMS = REQUESTED_TERMS.concat(COMMON_INSULTS);
  var ZERO_WIDTH_RE = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u206f\ufeff]/g;
  var COMBINING_MARKS_RE = /[\u0300-\u036f]/g;
  var WORD_CHAR_RE = /^[a-z0-9]$/;
  var LEET_MAP = {
    '@': 'a',
    '4': 'a',
    '0': 'o',
    '1': 'i',
    '!': 'i',
    '3': 'e',
    '$': 's',
    '5': 's',
    '7': 't',
  };

  function isWordChar(value) {
    return WORD_CHAR_RE.test(value || '');
  }

  function mapLeet(value) {
    var output = '';
    var index;
    var character;
    var previous;
    var next;

    for (index = 0; index < value.length; index += 1) {
      character = value.charAt(index);
      previous = value.charAt(index - 1);
      next = value.charAt(index + 1);

      /*
       * Arroba e cifrão também podem substituir letras nas extremidades.
       * ! só vira i no meio da palavra, preservando exclamações no final.
       */
      if (character === '!' &&
          !(isWordChar(previous) && isWordChar(next))) {
        output += character;
      } else {
        output += LEET_MAP[character] || character;
      }
    }

    return output;
  }

  function normalizeText(value) {
    var normalized = value;

    if (typeof normalized.normalize === 'function') {
      normalized = normalized.normalize('NFKD');
    }

    normalized = normalized
      .replace(COMBINING_MARKS_RE, '')
      .replace(ZERO_WIDTH_RE, '')
      .toLowerCase();

    return mapLeet(normalized);
  }

  function canonicalTerm(value) {
    return normalizeText(value).replace(/[^a-z0-9]/g, '');
  }

  function escapeForRegExp(value) {
    return value.replace(/[\\^$.*+?()[\]{}|]/g, '\\$&');
  }

  function termBody(term) {
    var characters = term.split('');
    var separator = '[.\\-\\s_]*';
    var body = '';
    var index;

    for (index = 0; index < characters.length; index += 1) {
      if (index > 0) {
        body += separator;
      }
      body += escapeForRegExp(characters[index]);
    }

    return body;
  }

  function buildRestrictedExpression() {
    var unique = Object.create(null);
    var bodies = [];
    var index;
    var term;
    var canonical;

    for (index = 0; index < ALL_TERMS.length; index += 1) {
      term = ALL_TERMS[index];
      canonical = canonicalTerm(term);
      if (canonical && !unique[canonical]) {
        unique[canonical] = true;
        bodies.push(termBody(canonical));
        // Plurais regulares também devem ser restringidos, sem buscar substrings.
        if (canonical.slice(-1) !== 's') bodies.push(termBody(canonical + 's'));
      }
    }

    /* Mais longos primeiro reduz tentativas desnecessárias entre derivações. */
    bodies.sort(function (left, right) {
      return right.length - left.length;
    });

    return new RegExp(
      '(?:^|[^a-z0-9])(?:' + bodies.join('|') + ')(?=$|[^a-z0-9])'
    );
  }

  var RESTRICTED_RE = buildRestrictedExpression();
  var SCIENTIFIC_NAME_RES = [
    /(?:^|[^a-z0-9])josephlouisgaylussac(?=$|[^a-z0-9])/g,
    /(?:^|[^a-z0-9])gay(?:[\s-]+)lussac(?=$|[^a-z0-9])/g,
  ];

  function blankMatch(match) {
    return match.replace(/[a-z0-9]/g, ' ');
  }

  function maskScientificNames(value) {
    var masked = value;
    var index;

    for (index = 0; index < SCIENTIFIC_NAME_RES.length; index += 1) {
      masked = masked.replace(SCIENTIFIC_NAME_RES[index], blankMatch);
    }

    return masked;
  }

  function allowed(text) {
    var normalized;

    /* Entradas que não são texto falham fechadas; texto vazio é permitido. */
    if (typeof text !== 'string') {
      return false;
    }

    normalized = normalizeText(text);
    if (normalized.length === 0) {
      return true;
    }

    return !RESTRICTED_RE.test(maskScientificNames(normalized));
  }

  var BLOCK_MESSAGE = 'Conteúdo indisponível / Revise o texto para gerar sua imagem';

  function blockCanvas(canvas) {
    if (!canvas || typeof canvas.getContext !== 'function') return;
    var width = Number(canvas.width) || 1080;
    var height = Number(canvas.height) || 1350;
    // Limpar todos os pixels e estados gráficos, sem substituir o nó DOM.
    canvas.width = width;
    canvas.height = height;
    canvas._eoContentAllowed = false;
    var context = canvas.getContext('2d');
    if (!context) return;
    context.fillStyle = '#eef1f4';
    context.fillRect(0, 0, width, height);
    context.fillStyle = '#334155';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.font = '700 44px Montserrat, system-ui, sans-serif';
    context.fillText('CONTEÚDO INDISPONÍVEL', width / 2, height / 2 - 42, width - 100);
    context.font = '500 30px Montserrat, system-ui, sans-serif';
    context.fillText('Revise o texto para gerar sua imagem.', width / 2, height / 2 + 32, width - 100);
    if (canvas.setAttribute) canvas.setAttribute('aria-label', BLOCK_MESSAGE);
  }

  root._eoSafety = {
    allowed: allowed,
    blockCanvas: blockCanvas,
  };
}());

} catch(error) { if(window.console)console.error("Filtro da Oficina:",error); }

;
(function () {
  'use strict';
  const root=document.getElementById('eo-app');
  if(!root || root.dataset.eoReady)return;
  root.dataset.eoReady='true';
  root.setAttribute('data-initialized','true');
  const DATA={"areas":[{"key":"linguagens","letter":"l","name":"Linguagens","color":"#6DD3F3","ink":"#0D1B36"},{"key":"humanas","letter":"h","name":"Humanas","color":"#FFE566","ink":"#0D1B36"},{"key":"natureza","letter":"n","name":"Natureza","color":"#6FCF97","ink":"#0D1B36"},{"key":"matematica","letter":"m","name":"Matemática","color":"#FF8A96","ink":"#0D1B36"}],"topics":[{"id":"l0-0","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo do texto: as sequências discursivas e os gêneros textuais no sistema de comunicação e informação","title":"Modos de organização da composição textual","explanation":"Um texto pode narrar (contar fatos), descrever (mostrar como algo é), expor (explicar), argumentar (defender uma ideia) ou instruir (dar comandos, a sequência injuntiva), e quase sempre mistura esses modos. Uma receita é injuntiva, mas também descreve o ponto da massa. No Enem, a pergunta costuma ser qual modo predomina e por quê."},{"id":"l0-1","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo do texto: as sequências discursivas e os gêneros textuais no sistema de comunicação e informação","title":"Atividades de produção escrita e de leitura de textos gerados nas diferentes esferas sociais — públicas e privadas","explanation":"Cada lugar da vida social tem os seus textos: em casa, um bilhete; na escola, um resumo; no governo, uma lei; no trabalho, um e-mail. Ler bem é perceber quem escreveu, para quem e com que objetivo. É como perceber se uma roupa é de festa ou de academia: o contexto define o que é adequado."},{"id":"l1-0","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","title":"Performance corporal e identidades juvenis","explanation":"Passinho, skate e breaking podem expressar gostos, experiências e vínculos entre jovens. É como vestir a camisa de uma banda para mostrar que você curte aquele som. No Enem, observe que sentidos os gestos e os estilos ganham para as pessoas que praticam ou acompanham essas manifestações."},{"id":"l1-1","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","title":"Possibilidades de vivência crítica e emancipada do lazer","explanation":"Lazer não é só passatempo: é um direito e também algo que pode ser vendido como produto. Vivê-lo de forma crítica é perguntar quem tem acesso a ele e quem lucra. Uma pista de skate pública num bairro de periferia amplia o acesso; um parque caro e distante, não. No Enem, aparece essa leitura de acesso e consumo."},{"id":"l1-2","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","title":"Mitos e verdades sobre os corpos masculino e feminino na sociedade atual","explanation":"A sociedade cria ideias sobre o que o corpo do homem e da mulher pode ou deve fazer, por exemplo, que meninas não jogam futebol. Muitas dessas ideias são culturais, não biológicas. O Enem cobra a diferença entre o que é do corpo e o que é preconceito ou estereótipo construído ao longo do tempo."},{"id":"l1-3","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","title":"Exercício físico e saúde","explanation":"Atividade física é qualquer movimento que gasta energia, como subir escadas. Exercício físico é a atividade planejada e repetida com um objetivo, como seguir um treino de bicicleta para ganhar resistência. Os dois ajudam o coração, os músculos e o humor. No Enem, aparecem os benefícios e os cuidados com o excesso."},{"id":"l1-4","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","title":"Corpo e expressão artística e cultural","explanation":"O corpo também cria arte: dança, teatro, capoeira e performance usam gestos para expressar ideias e emoções. Cada cultura tem os seus movimentos, que contam a sua história. No Enem, a questão costuma pedir que você interprete o que um movimento ou uma manifestação corporal está comunicando."},{"id":"l1-5","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","title":"O corpo no mundo dos símbolos e como produção da cultura","explanation":"O corpo carrega símbolos: tatuagens, cortes de cabelo, gestos e roupas podem ter significados que mudam de cultura para cultura. Um aceno pode ser cumprimento num lugar e ofensa em outro. Entender isso é ler o corpo como uma linguagem construída na interação entre natureza, cultura e sociedade."},{"id":"l1-6","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","title":"Práticas corporais e autonomia","explanation":"Ter autonomia nas práticas corporais é saber escolher, planejar e cuidar da própria atividade física, sem depender sempre de um professor ou de uma moda. É como aprender a cozinhar em vez de só pedir comida: você entende o que faz bem e decide com consciência."},{"id":"l1-7","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","title":"Condicionamentos e esforços físicos","explanation":"Condicionamento físico reúne capacidades como força, resistência, flexibilidade e velocidade. Pense numa subida de bicicleta: com um treino que aumenta aos poucos e descanso para o corpo se recuperar, você sobe a mesma ladeira com menos cansaço. Treinar demais, sem pausa, pode causar lesões. No Enem, observe qual capacidade está em jogo e como o esforço foi dosado."},{"id":"l1-8","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","title":"O esporte","explanation":"Esporte é uma prática corporal com regras reconhecidas, que pode ser vivida de jeitos diferentes. O futebol pode ser uma pelada entre amigos, com foco na diversão, ou um campeonato com arbitragem e regras oficiais, com foco no rendimento. No Enem, observe como o esporte se relaciona com lazer, mídia, negócio, rendimento e inclusão."},{"id":"l1-9","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","title":"A dança","explanation":"A dança é uma linguagem: usa ritmo, espaço e gestos para expressar sentimentos, ideias e experiências. Frevo, samba, hip-hop e balé carregam marcas das culturas e dos contextos em que se desenvolveram. Pense na dança como uma conversa sem palavras entre o corpo, a música e o público."},{"id":"l1-10","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","title":"As lutas","explanation":"Lutas são práticas de ataque e defesa com técnica, regras e respeito ao oponente, como judô, jiu-jítsu e capoeira; é isso que as diferencia de uma briga. A capoeira foi criada por africanos escravizados e seus descendentes no Brasil e tem vínculos com a resistência à escravidão. Hoje, a roda de capoeira é patrimônio cultural."},{"id":"l1-11","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","title":"Os jogos","explanation":"Jogos são atividades feitas pelo prazer de jogar, com regras que dizem como participar e o que vale como ponto ou vitória. Muitas regras podem ser adaptadas pelo grupo: na queimada, a turma combina o tamanho da quadra; no tabuleiro, pode seguir o manual ou criar regras da casa. Isso ensina convivência e negociação."},{"id":"l1-12","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","title":"As brincadeiras","explanation":"Brincadeiras são práticas lúdicas, geralmente espontâneas ou organizadas, como amarelinha, pipa e pega-pega. Muitas são transmitidas entre gerações e variam de região para região, guardando aspectos da cultura de um povo. No Enem, aparecem como patrimônio cultural e forma de aprender a conviver."},{"id":"l2-0","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Produção e recepção de textos artísticos: interpretação e representação do mundo para o fortalecimento dos processos de identidade e cidadania","title":"Artes Visuais: estrutura morfológica, sintática, o contexto da obra artística, o contexto da comunidade","explanation":"Uma obra visual tem elementos (linha, cor, forma, textura), que são a parte \"morfológica\", e o jeito como eles se combinam na composição, que é a parte \"sintática\". Mas o sentido também depende de quando, onde e para quem a obra foi feita. É como uma frase: as palavras importam, a ordem importa e o contexto muda tudo."},{"id":"l2-1","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Produção e recepção de textos artísticos: interpretação e representação do mundo para o fortalecimento dos processos de identidade e cidadania","title":"Teatro: estrutura morfológica, sintática, o contexto da obra artística, o contexto da comunidade, as fontes de criação","explanation":"No teatro, o texto é só o ponto de partida: a peça acontece na encenação, quando atores, direção, cenário, luz e figurino se juntam diante do público. Uma cena pode nascer de uma notícia, de uma memória do bairro ou de uma improvisação. Gestos e falas ganham sentidos diferentes conforme a época e o público."},{"id":"l2-2","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Produção e recepção de textos artísticos: interpretação e representação do mundo para o fortalecimento dos processos de identidade e cidadania","title":"Música: estrutura morfológica, sintática, o contexto da obra artística, o contexto da comunidade, as fontes de criação","explanation":"Ritmo, melodia, harmonia e timbre são como ingredientes: a combinação dá à música um jeito próprio. Uma canção pode nascer de uma festa, de uma história ou de um protesto. No Enem, ligue o contexto às pistas disponíveis, como a letra, os instrumentos ou a maneira de cantar."},{"id":"l2-3","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Produção e recepção de textos artísticos: interpretação e representação do mundo para o fortalecimento dos processos de identidade e cidadania","title":"Dança: estrutura morfológica, sintática, o contexto da obra artística, o contexto da comunidade, as fontes de criação","explanation":"Na dança, os elementos são corpo, movimento, espaço, tempo e ritmo; a coreografia organiza tudo isso. Cada dança tem origem e fontes de criação, como rituais, festas e protestos. Entender uma dança é perguntar de onde ela veio e o que quer comunicar."},{"id":"l2-4","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Produção e recepção de textos artísticos: interpretação e representação do mundo para o fortalecimento dos processos de identidade e cidadania","title":"Conteúdos estruturantes das linguagens artísticas (Artes Visuais, Dança, Música, Teatro), elaborados a partir de suas estruturas morfológicas e sintáticas","explanation":"Cada arte tem peças que podem ser combinadas de vários jeitos, como num jogo de montar. Numa pintura, cores podem criar contraste. Na música, sons podem formar um ritmo. Na dança, passos podem desenhar caminhos no espaço. No teatro, gestos e luz podem mudar o clima de uma cena."},{"id":"l2-5","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Produção e recepção de textos artísticos: interpretação e representação do mundo para o fortalecimento dos processos de identidade e cidadania","title":"Inclusão, diversidade e multiculturalidade: a valorização da pluralidade expressada nas produções estéticas e artísticas das minorias sociais e das pessoas com deficiência","explanation":"Imagine uma mostra de arte da escola com obras de artistas indígenas, negros, de periferia e com deficiência. Cada obra traz um jeito de ver o mundo. Se a mostra usa audiodescrição, mais pessoas podem conhecer as obras visuais. No Enem, observe quem cria, quem tem acesso e quais visões ganham espaço."},{"id":"l3-0","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo do texto literário: relações entre produção literária e processo social, concepções artísticas, procedimentos de construção e recepção de textos","title":"Produção literária e processo social","explanation":"A literatura nasce da sociedade e também fala sobre ela: um romance pode denunciar a escravidão, a seca ou a desigualdade. Ler bem é perceber como o texto conversa com o momento histórico em que foi escrito. É como uma fotografia: mostra a cena, mas também revela o olhar de quem fotografou."},{"id":"l3-1","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo do texto literário: relações entre produção literária e processo social, concepções artísticas, procedimentos de construção e recepção de textos","title":"Processos de formação literária e de formação nacional","explanation":"No século XIX, sobretudo depois da Independência, escritores românticos buscaram criar uma literatura com a cara do Brasil, valorizando a natureza, a língua falada aqui e o indígena, muitas vezes idealizado como herói. Foi como montar um álbum do país para construir uma ideia de nação. No Enem, observe o que essa imagem mostra e o que ela esconde."},{"id":"l3-2","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo do texto literário: relações entre produção literária e processo social, concepções artísticas, procedimentos de construção e recepção de textos","title":"Produção de textos literários, sua recepção e a constituição do patrimônio literário nacional","explanation":"O patrimônio literário reúne obras que seguem circulando e ganhando novos leitores. É como um caderno de receitas que passa de mão em mão: algumas páginas são copiadas muitas vezes, outras ficam esquecidas. Escolas, editoras, bibliotecas, críticos e leitores influenciam quais obras ficam conhecidas e quais podem ser redescobertas."},{"id":"l3-3","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo do texto literário: relações entre produção literária e processo social, concepções artísticas, procedimentos de construção e recepção de textos","title":"Relações entre a dialética cosmopolitismo/localismo e a produção literária nacional","explanation":"A literatura brasileira combina referências estrangeiras e experiências locais. O cosmopolitismo amplia o diálogo com outras culturas; o localismo valoriza questões do próprio país. O Modernismo buscou reelaborar influências externas, como na antropofagia de Oswald de Andrade: “devorar” o estrangeiro e transformá-lo em algo nosso."},{"id":"l3-4","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo do texto literário: relações entre produção literária e processo social, concepções artísticas, procedimentos de construção e recepção de textos","title":"Elementos de continuidade e ruptura entre os diversos momentos da literatura brasileira","explanation":"A literatura é como uma playlist que mistura faixas antigas e novas. O Modernismo brasileiro questionou o apego parnasiano aos versos regulares e retomou uma pergunta que já aparecia no Romantismo: como representar o Brasil? No Enem, compare os textos e veja o que cada um retoma e o que transforma."},{"id":"l3-5","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo do texto literário: relações entre produção literária e processo social, concepções artísticas, procedimentos de construção e recepção de textos","title":"Associações entre concepções artísticas e procedimentos de construção do texto literário em seus gêneros (épico/narrativo, lírico e dramático) e formas diversas","explanation":"Os gêneros mudam o jeito de apresentar uma mesma situação, como uma despedida. No narrativo, um narrador conta o que aconteceu. No lírico, uma voz subjetiva, o eu lírico, explora impressões e emoções. No dramático, não há narrador: as personagens agem e falam em diálogo. No Enem, identifique quem fala e que efeito a forma cria."},{"id":"l3-6","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo do texto literário: relações entre produção literária e processo social, concepções artísticas, procedimentos de construção e recepção de textos","title":"Articulações entre os recursos expressivos e estruturais do texto literário e o processo social relacionado ao momento de sua produção","explanation":"Os recursos de um texto literário, como as metáforas, a pontuação e o ritmo, não são enfeite: eles se ligam ao momento histórico. Frases curtas e secas podem refletir uma vida dura, como em \"Vidas Secas\". O Enem pede para ligar a forma do texto ao contexto social."},{"id":"l3-7","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo do texto literário: relações entre produção literária e processo social, concepções artísticas, procedimentos de construção e recepção de textos","title":"Representação literária: natureza, função, organização e estrutura do texto literário","explanation":"A literatura recria o mundo como um mapa que destaca certos caminhos. Um romance pode fazer isso com narrador e personagens. Um poema pode usar imagens e ritmo para mudar o jeito de olhar uma cena. No Enem, veja quais escolhas da obra moldam a realidade que ela apresenta."},{"id":"l3-8","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo do texto literário: relações entre produção literária e processo social, concepções artísticas, procedimentos de construção e recepção de textos","title":"Relações entre literatura, outras artes e outros saberes","explanation":"A literatura conversa com a pintura, a música, o cinema, a história e a ciência. Um poema pode virar canção, um romance pode virar filme, e um quadro pode inspirar um conto. No Enem, é comum comparar uma obra literária com outra linguagem e perguntar o que elas têm em comum."},{"id":"l4-0","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo dos aspectos linguísticos em diferentes textos: recursos expressivos da língua, procedimentos de construção e recepção de textos","title":"Organização da macroestrutura semântica e a articulação entre ideias e proposições (relações lógico-semânticas)","explanation":"Um texto é uma rede de ideias ligadas por relações lógicas: causa, consequência, oposição, conclusão, condição. Palavras como \"porque\", \"mas\" e \"portanto\" são as pontes entre essas ideias. Se você trocar \"mas\" por \"portanto\", o sentido inteiro muda. O Enem adora perguntar qual relação um conectivo estabelece."},{"id":"l5-0","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo do texto argumentativo, seus gêneros e recursos linguísticos: argumentação — tipo, gêneros e usos em Língua Portuguesa","title":"Formas de apresentação de diferentes pontos de vista","explanation":"Um texto pode trazer a opinião do autor e também dar voz a outras pessoas: com a fala delas entre aspas (discurso direto), contando o que disseram com as palavras do autor (discurso indireto) ou citando especialistas. É como um debate na TV: você precisa saber quem defende o quê antes de concordar ou discordar."},{"id":"l5-1","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo do texto argumentativo, seus gêneros e recursos linguísticos: argumentação — tipo, gêneros e usos em Língua Portuguesa","title":"Organização e progressão textual","explanation":"Um texto bem organizado avança como uma escada: cada degrau se apoia no anterior. Um parágrafo pode retomar uma ideia para dar um exemplo, acrescentar um dado ou mostrar uma consequência. No Enem, observe como cada trecho se conecta ao que veio antes e ajuda a desenvolver o assunto."},{"id":"l5-2","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo do texto argumentativo, seus gêneros e recursos linguísticos: argumentação — tipo, gêneros e usos em Língua Portuguesa","title":"Papéis sociais e comunicativos dos interlocutores, relação entre usos e propósitos comunicativos, função sociocomunicativa do gênero, aspectos da dimensão espaçotemporal em que se produz o texto","explanation":"Todo texto tem quem fala, para quem, com que objetivo, onde e quando. Um cartaz de vacinação na escola, por exemplo, é feito por uma equipe de saúde para estudantes e famílias, e quer informar e mobilizar ao mesmo tempo. Entender o gênero e a situação explica as escolhas de linguagem. No Enem, procure o objetivo do texto."},{"id":"l6-0","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo dos aspectos linguísticos da Língua Portuguesa: usos da língua — norma culta e variação linguística","title":"Uso dos recursos linguísticos em relação ao contexto em que o texto é constituído: elementos de referência pessoal, temporal, espacial, registro linguístico, grau de formalidade, seleção lexical, tempos e modos verbais","explanation":"Os recursos da língua mudam com o contexto. O registro, ou grau de formalidade, se ajusta à situação: “Bora lá amanhã?” para um amigo, “Podemos nos reunir amanhã?” num e-mail de trabalho. Já palavras como “eu”, “lá” e “amanhã” só ganham sentido quando se sabe quem fala, onde e quando. Em situações formais, a norma-padrão costuma ser esperada."},{"id":"l6-1","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo dos aspectos linguísticos da Língua Portuguesa: usos da língua — norma culta e variação linguística","title":"Uso dos recursos linguísticos em processo de coesão textual: elementos de articulação das sequências dos textos ou à construção da microestrutura do texto","explanation":"Coesão é a costura do texto: pronomes, sinônimos e conectivos ligam frases e evitam repetições. Quando você escreve \"Maria chegou. Ela estava cansada\", o \"ela\" retoma Maria. É como os elos de uma corrente: sem eles, as frases ficam soltas. O Enem pede muito para identificar a quem um termo se refere."},{"id":"l7-0","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo dos gêneros digitais: tecnologia da comunicação e informação — impacto e função social","title":"Texto literário típico da cultura de massa: o suporte textual em gêneros digitais","explanation":"A literatura digital pode ser um microconto, uma fanfic de muitos capítulos ou um poema com som e movimento. O suporte é como o palco de uma apresentação: oferece recursos que a obra pode usar. No Enem, observe se links, imagens ou comentários mudam o jeito de ler ou participar."},{"id":"l7-1","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo dos gêneros digitais: tecnologia da comunicação e informação — impacto e função social","title":"Caracterização dos interlocutores na comunicação tecnológica","explanation":"Numa transmissão ao vivo, o público pode escrever na hora. Num fórum, alguém pode responder horas depois. É como a diferença entre conversar por telefone e deixar um recado. No Enem, observe quem produz a mensagem, quem a recebe e quando o leitor também contribui com conteúdo."},{"id":"l7-2","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo dos gêneros digitais: tecnologia da comunicação e informação — impacto e função social","title":"Recursos linguísticos e os gêneros digitais","explanation":"Emojis, hashtags, links, abreviações e memes cumprem tarefas diferentes. Uma hashtag reúne posts sobre um assunto. Um emoji pode marcar o tom de uma mensagem. É como uma piada interna: o mesmo símbolo pode soar carinhoso ou irônico dependendo de quem conversa. No Enem, veja que efeito o recurso produz naquele texto."},{"id":"l7-3","areaKey":"linguagens","areaName":"Linguagens","color":"#6DD3F3","ink":"#0D1B36","group":"","topic":"Estudo dos gêneros digitais: tecnologia da comunicação e informação — impacto e função social","title":"Função social das novas tecnologias","explanation":"As tecnologias mudaram o jeito de estudar, trabalhar, se informar e participar da política. Trazem acesso e conexão, mas também desinformação, exclusão digital e vigilância. O Enem costuma pedir uma leitura crítica: quais são os benefícios e quais são os riscos?"},{"id":"h0-0","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Diversidade cultural, conflitos e vida em sociedade","title":"Cultura material e imaterial: patrimônio e diversidade cultural no Brasil","explanation":"Patrimônio é o que uma sociedade decide preservar porque conta a sua história. O material dá para tocar, como igrejas e sítios arqueológicos; o imaterial são saberes e celebrações, como o frevo, a roda de capoeira e o ofício das baianas de acarajé. É como o álbum de família de um país: guarda o que nos faz ser quem somos."},{"id":"h0-1","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Diversidade cultural, conflitos e vida em sociedade","title":"A Conquista da América: conflitos entre europeus e indígenas na América colonial","explanation":"A chegada dos europeus à América foi uma conquista violenta: guerras, doenças trazidas pelos colonizadores, trabalho forçado e imposição da religião. Os indígenas resistiram de várias formas. O Enem costuma mostrar essa história pelo olhar dos povos conquistados, e não só dos europeus."},{"id":"h0-2","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Diversidade cultural, conflitos e vida em sociedade","title":"A escravidão e as formas de resistência indígena e africana na América","explanation":"Indígenas e africanos escravizados não aceitaram a escravidão passivamente: fugiram, fizeram revoltas, preservaram religiões e culturas e criaram formas de resistência. Quilombos foram comunidades formadas principalmente por africanos escravizados e seus descendentes. Pense na resistência como tudo o que mantinha a dignidade, das armas às músicas e festas."},{"id":"h0-3","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Diversidade cultural, conflitos e vida em sociedade","title":"História cultural dos povos africanos: a luta dos negros no Brasil e o negro na formação da sociedade brasileira","explanation":"Os povos africanos tinham reinos, comércio, ciência e arte muito antes da escravidão. No Brasil, a população negra construiu a economia, a cultura, a culinária e a língua, e lutou por liberdade e direitos. O Enem cobra a valorização dessa história e o combate ao racismo."},{"id":"h0-4","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Diversidade cultural, conflitos e vida em sociedade","title":"História dos povos indígenas e a formação sócio-cultural brasileira","explanation":"Os povos indígenas são muitos, com línguas e culturas diferentes, e estavam aqui antes dos europeus. Eles deixaram marcas no vocabulário, na alimentação e nos costumes brasileiros e continuam lutando por terra e por direitos. O Enem destaca a diversidade desses povos e as suas lutas atuais."},{"id":"h0-5","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Diversidade cultural, conflitos e vida em sociedade","title":"Movimentos culturais no mundo ocidental e seus impactos na vida política e social","explanation":"Movimentos como o Renascimento, o Iluminismo, o Romantismo e a contracultura dos anos 1960 mudaram ideias, valores e formas de expressão, influenciando a política e a sociedade. Essas mudanças não foram automáticas, mas ajudaram a questionar autoridades e costumes. É como uma onda que começa em certos grupos e se espalha pela vida social."},{"id":"h1-0","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","title":"Cidadania e democracia na Antiguidade","explanation":"Em Atenas, a democracia era direta: os cidadãos participavam pessoalmente das assembleias. Mas mulheres, estrangeiros e escravizados não eram cidadãos. Em Roma, a República tinha Senado, magistrados e assembleias, mas não era uma democracia representativa como as atuais. O Enem compara essas experiências antigas, limitadas, com a democracia de hoje."},{"id":"h1-1","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","title":"Estado e direitos do cidadão a partir da Idade Moderna","explanation":"Na Idade Moderna, fortaleceram-se os Estados centralizados e, depois, a ideia de que as pessoas têm direitos que o governo deve respeitar, como liberdade e propriedade. Pensadores como Locke e Rousseau defenderam princípios diferentes. É uma transformação gradual: de súdito do rei para cidadão com direitos, embora eles não fossem universais."},{"id":"h1-2","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","title":"Democracia direta, indireta e representativa","explanation":"Na democracia direta, o próprio povo decide, como nas assembleias da Atenas antiga. Na indireta, ou representativa, o povo elege quem decide por ele, como vereadores e deputados. O Brasil mistura as duas: elege representantes, mas a Constituição prevê plebiscito, referendo e iniciativa popular. É como uma turma que elege um representante, mas vota direto nas decisões mais importantes."},{"id":"h1-3","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","title":"Revoluções sociais e políticas na Europa Moderna","explanation":"Na Europa dos séculos XVII e XVIII, revoluções e conflitos limitaram o poder absoluto em alguns países. A Revolução Inglesa fortaleceu o Parlamento, e a Revolução Francesa derrubou a monarquia e difundiu o lema “liberdade, igualdade, fraternidade”. Esses processos contribuíram para novas ideias de direitos e Estado, mas não os criaram sozinhos."},{"id":"h1-4","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","title":"Formação territorial brasileira","explanation":"O território brasileiro foi se formando aos poucos: tratados como o de Tordesilhas e o de Madri, as bandeiras, a mineração, a pecuária e a diplomacia ampliaram as fronteiras. É como um quebra-cabeça montado ao longo de séculos, com peças conquistadas, negociadas e compradas."},{"id":"h1-5","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","title":"Regiões brasileiras","explanation":"Regionalizar é como separar os mesmos livros por tema ou por autor: o resultado muda com o critério. O IBGE divide o Brasil em cinco grandes regiões que respeitam os limites estaduais. Os complexos regionais consideram a formação histórica e econômica e podem atravessar esses limites. No Enem, veja qual divisão o mapa usa."},{"id":"h1-6","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","title":"Políticas de reordenamento territorial","explanation":"Às vezes o governo muda a organização do território: cria estados, como Tocantins em 1988, transfere a capital, como Brasília, ou cria áreas especiais de desenvolvimento. O objetivo costuma ser ocupar regiões, distribuir melhor a população ou estimular a economia."},{"id":"h1-7","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","title":"Lutas pela conquista da independência política das colônias da América","explanation":"As independências americanas aconteceram em momentos diferentes, como um mapa que se redesenha aos poucos. As Treze Colônias romperam com a Inglaterra em 1776. No Haiti, uma revolução de escravizados levou à independência em 1804: foi o primeiro país governado por ex-escravizados e aboliu a escravidão. A América espanhola deu origem a vários países. O Brasil virou império e enfrentou revoltas pela manutenção da unidade."},{"id":"h1-8","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","title":"Grupos sociais em conflito no Brasil imperial e a construção da nação","explanation":"No Império, houve muitas revoltas, como a Cabanagem, a Balaiada, a Sabinada e a Farroupilha, entre elites regionais, camadas pobres e o governo central. Construir a nação foi uma disputa sobre quem mandava e quem tinha direitos. O Enem pede para entender os interesses de cada grupo."},{"id":"h1-9","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","title":"Desenvolvimento do pensamento liberal na sociedade capitalista e seus críticos nos séculos XIX e XX","explanation":"O liberalismo valoriza liberdades individuais, propriedade e mercado, mas suas correntes divergem sobre o papel do Estado. Críticos como Marx e os socialistas denunciaram a exploração dos trabalhadores. No século XX, o Estado de bem-estar ampliou direitos e intervenção pública em alguns países, sem ser simplesmente um meio-termo."},{"id":"h1-10","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","title":"Políticas de colonização, migração, imigração e emigração no Brasil nos séculos XIX e XX","explanation":"No fim do século XIX, o Brasil atraiu imigrantes europeus, como italianos e alemães, para as lavouras de café e para colônias no Sul, substituindo a mão de obra escravizada. Por trás disso estava a ideia de \"branquear\" a população, uma teoria racista aceita na época. No século XX chegaram os japoneses (a partir de 1908), muitos nordestinos migraram para São Paulo e, nos anos 1980, brasileiros emigraram para os EUA e o Japão. O Enem cobra causas e consequências desses movimentos."},{"id":"h1-11","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","title":"Atuação dos grupos sociais e os grandes processos revolucionários do século XX: Revolução Bolchevique, Revolução Chinesa, Revolução Cubana","explanation":"No século XX, revoluções socialistas envolveram diferentes grupos e contextos: na Rússia (1917), os bolcheviques tomaram o poder; na China (1949), os comunistas liderados por Mao tiveram forte apoio camponês; em Cuba (1959), a revolução derrubou Batista e depois se aproximou do socialismo. O Enem compara participantes e mudanças."},{"id":"h1-12","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","title":"Geopolítica e conflitos entre os séculos XIX e XX: Imperialismo, a ocupação da Ásia e da África, as Guerras Mundiais e a Guerra Fria","explanation":"Potências europeias dividiram áreas da África e da Ásia para ampliar seu poder, controlar mercados e explorar recursos: isso foi o imperialismo. Rivalidades imperialistas contribuíram para a Primeira Guerra Mundial, mas as guerras tiveram várias causas. Depois, EUA e URSS disputaram influência sem confronto direto entre si: a Guerra Fria redesenhou o mapa político."},{"id":"h1-13","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","title":"Sistemas totalitários na Europa do século XX: nazifascista, franquismo, salazarismo e stalinismo","explanation":"Regimes totalitários buscaram controlar amplamente a sociedade com partido único, mobilização das massas, propaganda, repressão e culto ao líder. Nazismo e fascismo são exemplos; o stalinismo também é frequentemente estudado nessa categoria. Franquismo e salazarismo foram ditaduras autoritárias: reprimiam a oposição, mas não buscavam mobilizar as massas da mesma forma. O Enem cobra características e consequências."},{"id":"h1-14","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","title":"Ditaduras políticas na América Latina: Estado Novo no Brasil e ditaduras na América","explanation":"No Brasil, o Estado Novo de Vargas (1937–1945) foi uma ditadura com censura e trabalhismo. Nas décadas de 1960 a 1980, militares tomaram o poder no Brasil, no Chile, na Argentina e em outros países, com censura, tortura e perseguição. O Enem destaca a memória dessas ditaduras e a luta pela democracia."},{"id":"h1-15","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","title":"Conflitos político-culturais pós-Guerra Fria, reorganização política internacional e os organismos multilaterais nos séculos XX e XXI","explanation":"Depois da Guerra Fria, conflitos regionais, nacionalismos, disputas étnicas e religiosas e o terrorismo ganharam destaque, como nos Bálcãs e em Ruanda nos anos 1990, enquanto novas potências cresceram. A ONU cuida da paz e da segurança; a OMC, das regras do comércio. É como um condomínio global: há regras e conselhos, mas os moradores têm poderes diferentes."},{"id":"h1-16","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","title":"Luta pela conquista de direitos pelos cidadãos: direitos civis, humanos, políticos e sociais","explanation":"Os direitos foram conquistados aos poucos: civis (liberdade de expressão), políticos (votar e ser votado) e sociais (saúde, educação, trabalho). Muitos vieram de lutas, como a dos trabalhadores, das mulheres e do movimento negro, e alguns ainda estão em disputa. O Enem mostra que direito não é presente: é conquista."},{"id":"h1-17","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","title":"Direitos sociais nas constituições brasileiras","explanation":"As constituições brasileiras foram incluindo direitos sociais: a de 1934 ampliou direitos trabalhistas, e a de 1988, a “Constituição Cidadã”, garantiu saúde, educação, trabalho e outros direitos. A moradia foi reconhecida explicitamente como direito social por emenda posterior. É como um contrato que ganhou novas cláusulas ao longo do tempo."},{"id":"h1-18","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","title":"Políticas afirmativas.","explanation":"Ações afirmativas buscam reduzir barreiras que limitam o acesso de certos grupos. Imagine uma corrida em que alguns encontram obstáculos extras no caminho. Cotas em universidades, por exemplo, ajudam a ampliar o acesso de grupos historicamente excluídos. No Enem, identifique a desigualdade que a medida procura enfrentar."},{"id":"h1-19","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","title":"Vida urbana: redes e hierarquia nas cidades, pobreza e segregação espacial","explanation":"As cidades formam redes com diferentes níveis de influência: metrópoles concentram serviços e decisões, mas não simplesmente “comandam” todas as cidades menores. Dentro delas, há segregação socioespacial: grupos pobres são frequentemente empurrados para áreas com menos empregos e serviços. O Enem cobra como desigualdades se distribuem no espaço urbano."},{"id":"h2-0","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Características e transformações das estruturas produtivas","title":"Diferentes formas de organização da produção: escravismo antigo, feudalismo, capitalismo, socialismo e suas diferentes experiências","explanation":"Cada sociedade organizou o trabalho de um jeito: no escravismo antigo, pessoas escravizadas produziam; no feudalismo, servos trabalhavam a terra; no capitalismo, trabalhadores assalariados produzem para empresas; no socialismo, diferentes experiências buscaram propriedade social ou estatal dos meios de produção. A pergunta é quem trabalha, controla e se apropria do produzido."},{"id":"h2-1","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Características e transformações das estruturas produtivas","title":"Economia agroexportadora brasileira: complexo açucareiro, mineração no período colonial, economia cafeeira e borracha na Amazônia","explanation":"Por séculos, o Brasil viveu de vender produtos para fora: açúcar no Nordeste colonial, ouro em Minas no século XVIII, café no Sudeste no século XIX e borracha na Amazônia na virada para o século XX. É uma economia de ciclos, que enriquecia uma região e depois entrava em crise."},{"id":"h2-2","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Características e transformações das estruturas produtivas","title":"Revolução Industrial: criação do sistema de fábrica na Europa e transformações no processo de produção","explanation":"A Revolução Industrial começou na Inglaterra no século XVIII e expandiu o uso de máquinas, fábricas e novas fontes de energia, transformando o trabalho artesanal e outras formas de produção. A produção aumentou, mas os operários enfrentaram jornadas longas e condições duras. Ela ajudou a formar o mundo do trabalho moderno."},{"id":"h2-3","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Características e transformações das estruturas produtivas","title":"Formação do espaço urbano-industrial","explanation":"Com as indústrias, as pessoas saíram do campo e foram para as cidades em busca de emprego, e as cidades cresceram rápido, muitas vezes sem planejamento. Surgiram bairros operários, periferias e problemas de moradia e transporte. Fábrica e cidade cresceram juntas."},{"id":"h2-4","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Características e transformações das estruturas produtivas","title":"Transformações na estrutura produtiva no século XX: fordismo, toyotismo, novas técnicas de produção e seus impactos","explanation":"No fordismo, cada trabalhador fazia uma tarefa repetitiva numa linha de montagem, produzindo em massa. No toyotismo, a produção é flexível, sob demanda (just in time), com trabalhadores que fazem várias funções. Hoje, a automação e a robótica mudam o emprego mais uma vez."},{"id":"h2-5","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Características e transformações das estruturas produtivas","title":"Industrialização brasileira, urbanização e transformações sociais e trabalhistas","explanation":"A industrialização brasileira começou ainda no século XIX, ganhou impulso a partir de 1930 com Vargas e acelerou no governo Juscelino Kubitschek. As cidades cresceram, expandiram-se as leis trabalhistas e formou-se uma classe operária. O país se urbanizou, mas a economia rural continuou importante e desigual."},{"id":"h2-6","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Características e transformações das estruturas produtivas","title":"Globalização e novas tecnologias de telecomunicação e suas consequências econômicas, políticas e sociais","explanation":"A globalização intensifica conexões entre países por comércio, finanças, tecnologia e comunicação. Ela aproxima mercados e pessoas, mas distribui benefícios e custos de forma desigual, podendo reforçar dependências e vulnerabilidades. É como uma grande vizinhança: as casas ficam mais conectadas, mas não têm os mesmos recursos."},{"id":"h2-7","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Características e transformações das estruturas produtivas","title":"Produção e transformação dos espaços agrários","explanation":"O espaço rural muda conforme o que se produz e como: monoculturas, pecuária, agricultura familiar, uso de máquinas. Essas mudanças alteram a paisagem e a vida de quem mora no campo. O Enem pede para ler essas transformações em mapas, imagens e textos."},{"id":"h2-8","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Características e transformações das estruturas produtivas","title":"Modernização da agricultura e estruturas agrárias tradicionais","explanation":"Modernização conservadora é como trocar as ferramentas de uma oficina e manter as chaves nas mesmas mãos. Máquinas, insumos e sementes mudaram a produção rural. Em muitas áreas, a terra continuou concentrada e trabalhadores perderam postos. No Enem, observe o contraste entre inovação na produção e permanência da desigualdade no acesso à terra."},{"id":"h2-9","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Características e transformações das estruturas produtivas","title":"Agronegócio, agricultura familiar, assalariados do campo e lutas sociais no campo","explanation":"O agronegócio reúne atividades em grande escala e frequentemente voltadas à exportação; a agricultura familiar é diversificada e tem papel importante no abastecimento interno. No campo há disputas por terra e políticas públicas, como nas lutas do MST pela reforma agrária. O Enem cobra quem produz, para quem e em quais condições."},{"id":"h2-10","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Características e transformações das estruturas produtivas","title":"Relação campo-cidade","explanation":"Campo e cidade dependem um do outro: o campo fornece alimentos e matérias-primas, e a cidade fornece máquinas, serviços e mercado. Hoje, as fronteiras se misturam, com gente que mora no campo e trabalha na cidade. É uma troca constante, e não dois mundos separados."},{"id":"h3-0","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Os domínios naturais e a relação do ser humano com o ambiente","title":"Relação homem-natureza e a apropriação dos recursos naturais pelas sociedades ao longo do tempo","explanation":"Ao longo da história, as sociedades transformaram a natureza para obter alimento, abrigo, energia e matérias-primas. Agricultura, indústria e mineração ampliaram a escala e a velocidade dessas mudanças, mas os impactos variam conforme tecnologia, consumo e organização social. O Enem cobra diferentes formas de apropriação e suas consequências ambientais."},{"id":"h3-1","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Os domínios naturais e a relação do ser humano com o ambiente","title":"Impacto ambiental das atividades econômicas no Brasil","explanation":"Cada atividade econômica deixa marcas: desmatamento pode acompanhar a expansão agropecuária, a indústria pode poluir, a mineração pode causar rompimentos de barragens, e hidrelétricas alagam áreas para formar reservatórios. O Enem explora casos brasileiros, como Mariana e Brumadinho, relacionando atividade, território, população e risco ambiental."},{"id":"h3-2","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Os domínios naturais e a relação do ser humano com o ambiente","title":"Recursos minerais e energéticos: exploração e impactos","explanation":"Recursos minerais, como ferro e bauxita, e energéticos, como petróleo, carvão e água para hidrelétricas, sustentam a economia. Mas extrair esses recursos gera impactos: desmatamento, poluição, conflitos com comunidades. O Enem pergunta sobre o custo ambiental da energia e da mineração."},{"id":"h3-3","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Os domínios naturais e a relação do ser humano com o ambiente","title":"Recursos hídricos","explanation":"O Brasil tem muita água doce, distribuída de forma desigual. A Amazônia concentra grande disponibilidade, enquanto o Semiárido tem chuvas mais irregulares. Uma cidade pode estar perto de um rio e ainda ter problemas de abastecimento, como uma caixa-d’água cheia ligada a canos ruins. No Enem, diferencie disponibilidade, qualidade e acesso."},{"id":"h3-4","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Os domínios naturais e a relação do ser humano com o ambiente","title":"Bacias hidrográficas e seus aproveitamentos","explanation":"Bacia hidrográfica é a área drenada por um rio principal e seus afluentes, delimitada por divisores de água. As bacias brasileiras são usadas para gerar energia, transportar cargas e irrigar. É como um funil gigante: a água escoa para uma saída comum, levando também efeitos da ocupação da área."},{"id":"h3-5","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Os domínios naturais e a relação do ser humano com o ambiente","title":"Questões ambientais contemporâneas: mudança climática, ilhas de calor, efeito estufa, chuva ácida, destruição da camada de ozônio","explanation":"O efeito estufa é natural e aquece a Terra, mas a queima de combustíveis o intensifica e causa mudança climática. As ilhas de calor são cidades mais quentes que o entorno, e a chuva ácida vem de poluentes no ar. Já a destruição da camada de ozônio, causada por gases como os CFCs, é um problema diferente do aquecimento: o ozônio filtra os raios ultravioleta. O Enem cobra causas e soluções."},{"id":"h3-6","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Os domínios naturais e a relação do ser humano com o ambiente","title":"Nova ordem ambiental internacional","explanation":"Desde os anos 1970, os países discutem o meio ambiente em conferências, como Estocolmo (1972) e a Rio-92, e firmam acordos, como o Protocolo de Kyoto (1997) e o Acordo de Paris (2015). O impasse é quem paga a conta: os países ricos poluíram mais ao longo da história, e os países em desenvolvimento querem crescer. Daí o princípio das \"responsabilidades comuns, porém diferenciadas\": todos cuidam do planeta, mas quem poluiu mais faz mais."},{"id":"h3-7","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Os domínios naturais e a relação do ser humano com o ambiente","title":"Políticas territoriais ambientais","explanation":"O governo cria regras para proteger o ambiente no território: o Código Florestal, as áreas de preservação, a fiscalização e os licenciamentos. Essas políticas definem onde se pode produzir e onde se deve preservar. É como o plano diretor de uma cidade, aplicado à natureza."},{"id":"h3-8","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Os domínios naturais e a relação do ser humano com o ambiente","title":"Uso e conservação dos recursos naturais, unidades de conservação, corredores ecológicos, zoneamento ecológico e econômico","explanation":"Unidades de conservação são áreas protegidas, como parques nacionais. Corredores ecológicos ligam áreas verdes para os animais circularem. O zoneamento ecológico-econômico divide o território conforme o uso mais adequado. Tudo isso tenta usar a natureza sem destruí-la."},{"id":"h3-9","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Os domínios naturais e a relação do ser humano com o ambiente","title":"Origem e evolução do conceito de sustentabilidade","explanation":"Sustentabilidade é atender às necessidades de hoje sem prejudicar as gerações futuras. O conceito ganhou força com o Relatório Brundtland (1987) e envolve três pilares: ambiental, social e econômico. É como gastar o rendimento da poupança sem mexer no valor guardado."},{"id":"h3-10","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Os domínios naturais e a relação do ser humano com o ambiente","title":"Estrutura interna da terra","explanation":"Pense na Terra como um pêssego: casca fina (a crosta), polpa grossa (o manto) e caroço (o núcleo, dividido em externo e interno). O manto é rocha sólida que se deforma muito devagar. A crosta e o topo rígido do manto formam a litosfera, partida em placas que se movem sobre a astenosfera. Esses movimentos explicam terremotos e vulcões."},{"id":"h3-11","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Os domínios naturais e a relação do ser humano com o ambiente","title":"Estruturas do solo e do relevo","explanation":"O solo resulta da ação do clima, dos organismos, do relevo, da rocha e do tempo; pode ser fértil ou não. O relevo são as formas da superfície, como planaltos, planícies, depressões e montanhas. Solo e relevo influenciam agricultura, ocupação e riscos, como erosão e deslizamentos."},{"id":"h3-12","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Os domínios naturais e a relação do ser humano com o ambiente","title":"Agentes internos e externos modeladores do relevo","explanation":"O relevo é moldado por forças de dentro da Terra (agentes internos, como tectonismo e vulcanismo), que levantam e dobram o terreno, e por forças de fora (agentes externos, como chuva, vento, rios e ação humana), que desgastam e depositam. É como uma escultura: uma força cria a forma, e a outra lixa e esculpe."},{"id":"h3-13","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Os domínios naturais e a relação do ser humano com o ambiente","title":"Situação geral da atmosfera e classificação climática","explanation":"A atmosfera é a camada de gases que envolve a Terra, e o clima é o comportamento médio do tempo num lugar ao longo dos anos. Os climas são classificados por temperatura e chuva, como equatorial, tropical, temperado e polar. Tempo é o que acontece hoje; clima é o padrão de anos."},{"id":"h3-14","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Os domínios naturais e a relação do ser humano com o ambiente","title":"Características climáticas do território brasileiro","explanation":"O Brasil tem vários climas: equatorial (quente e úmido, na Amazônia), tropical (com estação seca e chuvosa), semiárido (pouca chuva, no Sertão), tropical de altitude e subtropical (no Sul, com invernos mais frios). O clima explica a vegetação e a agricultura de cada região."},{"id":"h3-15","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Os domínios naturais e a relação do ser humano com o ambiente","title":"Grandes domínios da vegetação no Brasil e no mundo","explanation":"Os grandes domínios de vegetação dependem do clima, do solo, do relevo e da ação humana: florestas tropicais, savanas, desertos, tundras e florestas temperadas. No Brasil, destacam-se Amazônia, Cerrado, Caatinga, Mata Atlântica, Pampa e Pantanal. O Enem cobra características, distribuição e ameaças de cada domínio."},{"id":"h4-0","areaKey":"humanas","areaName":"Humanas","color":"#FFE566","ink":"#0D1B36","group":"","topic":"Representação espacial","title":"Projeções cartográficas; leitura de mapas temáticos, físicos e políticos; tecnologias modernas aplicadas à cartografia","explanation":"Achatar a casca de uma laranja ajuda a imaginar uma projeção: sempre há distorção. Mercator amplia áreas perto dos polos. Mapas físicos mostram relevo ou rios. Políticos mostram fronteiras. Temáticos destacam dados como população. GPS e imagens de satélite ajudam a localizar e mapear. No Enem, confira legenda, escala e projeção."},{"id":"n0-0","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Conhecimentos básicos e fundamentais","title":"Noções de ordem de grandeza","explanation":"Ordem de grandeza é a potência de 10 mais próxima de um número: serve para estimar sem calcular tudo. Um prédio tem altura na ordem de 10 metros ou 100 metros, nunca de 1 milímetro. É como saber se uma compra custa dezenas ou milhares de reais. No Enem, ajuda a eliminar alternativas absurdas."},{"id":"n0-1","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Conhecimentos básicos e fundamentais","title":"Notação Científica","explanation":"Notação científica escreve números muito grandes ou pequenos como um número entre 1 e 10 multiplicado por uma potência de 10: 300.000.000 vira 3 × 10⁸. É uma forma compacta, como abreviar um nome muito longo. Para multiplicar, multiplique os números e some os expoentes."},{"id":"n0-2","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Conhecimentos básicos e fundamentais","title":"Sistema Internacional de Unidades","explanation":"O Sistema Internacional (SI) é a \"língua comum\" das medidas: metro para comprimento, quilograma para massa, segundo para tempo, ampere para corrente elétrica e kelvin para temperatura. Usar as mesmas unidades evita confusão, como todos usarem o mesmo idioma numa conversa. No Enem, saber converter unidades ajuda a resolver muitos problemas."},{"id":"n0-3","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Conhecimentos básicos e fundamentais","title":"Metodologia de investigação: a procura de regularidades e de sinais na interpretação física do mundo","explanation":"A física procura padrões na natureza: observa, mede, levanta hipóteses e testa. Se algo se repete sempre do mesmo jeito, pode virar uma lei. É como um detetive juntando pistas até descobrir a regra por trás dos fatos. O Enem cobra a leitura de experimentos e de conclusões."},{"id":"n0-4","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Conhecimentos básicos e fundamentais","title":"Observações e mensurações: representação de grandezas físicas como grandezas mensuráveis","explanation":"Medir é comparar uma grandeza com um padrão: a régua compara com o centímetro, o relógio com o segundo. Toda medida tem uma unidade e uma incerteza. Dizer \"5\" não basta: são 5 metros, 5 quilos ou 5 segundos? No Enem, ler tabelas e instrumentos com atenção às unidades é essencial."},{"id":"n0-5","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Conhecimentos básicos e fundamentais","title":"Ferramentas básicas: gráficos e vetores","explanation":"Gráficos mostram como uma grandeza muda em relação a outra, como a posição ao longo do tempo. Vetores são setas que mostram intensidade, direção e sentido. É como um mapa com setas de \"siga por aqui\". No Enem, a inclinação de um gráfico e o tamanho da seta trazem informação."},{"id":"n0-6","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Conhecimentos básicos e fundamentais","title":"Conceituação de grandezas vetoriais e escalares","explanation":"Grandeza escalar precisa só de um número e de uma unidade: massa, tempo, temperatura. Grandeza vetorial precisa também de direção e sentido: força, velocidade, aceleração. Dizer \"10 km/h\" não basta para um GPS; ele precisa saber \"para o norte\". Essa é a diferença."},{"id":"n0-7","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Conhecimentos básicos e fundamentais","title":"Operações básicas com vetores","explanation":"Somar vetores é juntar setas: se apontam no mesmo sentido, os valores se somam; em sentidos opostos, se subtraem; em ângulo reto, usa-se Pitágoras. É como duas pessoas puxando uma caixa: o resultado depende de para onde cada uma puxa."},{"id":"n1-0","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O movimento, o equilíbrio e a descoberta de leis físicas","title":"Grandezas fundamentais da mecânica: tempo, espaço, velocidade e aceleração","explanation":"Tempo diz quando, espaço diz onde, velocidade diz quão rápido a posição muda (v = Δs/Δt) e aceleração diz quão rápido a velocidade muda (a = Δv/Δt). É como dirigir: o velocímetro mostra a velocidade; pisar no acelerador ou no freio muda a velocidade, e isso é aceleração."},{"id":"n1-1","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O movimento, o equilíbrio e a descoberta de leis físicas","title":"Relação histórica entre força e movimento","explanation":"Aristóteles achava que, para algo continuar se movendo, era preciso uma força constante. Galileu e Newton mostraram o contrário: sem atrito, um objeto em movimento continua se movendo sozinho. A força serve para mudar o movimento, não para mantê-lo. Essa virada é muito cobrada no Enem."},{"id":"n1-2","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O movimento, o equilíbrio e a descoberta de leis físicas","title":"Descrições do movimento e sua interpretação: quantificação do movimento e sua descrição matemática e gráfica","explanation":"Descrever um movimento é dizer posição, velocidade e aceleração ao longo do tempo, por equações ou gráficos. No gráfico posição × tempo, a inclinação é a velocidade; no gráfico velocidade × tempo, a área sob a curva é o deslocamento. Ler gráficos é a habilidade número um aqui."},{"id":"n1-3","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O movimento, o equilíbrio e a descoberta de leis físicas","title":"Casos especiais de movimentos e suas regularidades observáveis","explanation":"Alguns movimentos têm padrões: no uniforme (MU), a velocidade é constante; no uniformemente variado (MUV), a aceleração é constante; na queda livre, todos os corpos caem com a mesma aceleração, se não houver ar. É como reconhecer um ritmo numa música: depois que você vê o padrão, prevê o resto."},{"id":"n1-4","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O movimento, o equilíbrio e a descoberta de leis físicas","title":"Conceito de inércia","explanation":"Inércia é a tendência de um corpo a continuar como está: parado, se estiver parado, ou em movimento, se estiver se movendo. Por isso você é jogado para a frente quando o ônibus freia de repente. Quanto maior a massa, maior a inércia. É a base da 1ª Lei de Newton."},{"id":"n1-5","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O movimento, o equilíbrio e a descoberta de leis físicas","title":"Noção de sistemas de referência inerciais e não inerciais","explanation":"Referencial é o ponto de vista usado para descrever o movimento. Quem está dentro de um trem vê o colega parado; quem está na plataforma pode vê-lo passar. Um referencial inercial é aquele em que um corpo sem força resultante permanece em repouso ou em movimento retilíneo uniforme. No ônibus freando, o referencial é não inercial, e surgem forças aparentes."},{"id":"n1-6","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O movimento, o equilíbrio e a descoberta de leis físicas","title":"Noção dinâmica de massa e quantidade de movimento (momento linear)","explanation":"Massa mede a resistência de um corpo a mudar de movimento. Quantidade de movimento é massa vezes velocidade (Q = m·v). Um caminhão devagar pode ter mais quantidade de movimento que uma bicicleta rápida. É por isso que é mais difícil parar um caminhão."},{"id":"n1-7","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O movimento, o equilíbrio e a descoberta de leis físicas","title":"Força e variação da quantidade de movimento","explanation":"Para mudar a quantidade de movimento de um corpo, é preciso aplicar força durante um tempo: isso é o impulso (I = F·Δt = ΔQ). Airbags aumentam o tempo da colisão e, assim, diminuem a força sobre o corpo. É como dobrar os joelhos ao pular: você amortece porque leva mais tempo para parar."},{"id":"n1-8","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O movimento, o equilíbrio e a descoberta de leis físicas","title":"Leis de Newton","explanation":"1ª lei (inércia): se a força resultante é zero, o corpo mantém o repouso ou o movimento retilíneo uniforme. 2ª lei: a força resultante é massa vezes aceleração (F = m·a). 3ª lei (ação e reação): se você empurra a parede, ela empurra você de volta com a mesma força. As duas forças agem em corpos diferentes, por isso não se anulam."},{"id":"n1-9","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O movimento, o equilíbrio e a descoberta de leis físicas","title":"Centro de massa e a ideia de ponto material","explanation":"Centro de massa é o ponto onde podemos imaginar que toda a massa do corpo está concentrada. Ponto material é um corpo cujo tamanho não importa no problema, como um carro numa viagem de 500 km. É como olhar um avião no mapa: ele vira um ponto, e isso simplifica as contas."},{"id":"n1-10","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O movimento, o equilíbrio e a descoberta de leis físicas","title":"Conceito de forças externas e internas","explanation":"Forças internas acontecem entre partes do mesmo sistema; forças externas vêm de fora. Num carro, você empurrar o painel não move o carro (força interna); o atrito do pneu com o chão move (força externa). Só forças externas mudam o movimento do sistema como um todo."},{"id":"n1-11","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O movimento, o equilíbrio e a descoberta de leis físicas","title":"Lei da conservação da quantidade de movimento (momento linear) e teorema do impulso","explanation":"Se nenhuma força externa atua, a quantidade de movimento total de um sistema se conserva. Na explosão de um fogo de artifício ou no recuo de uma arma, o que vai para um lado é compensado pelo que vai para o outro. Teorema do impulso: impulso = variação da quantidade de movimento."},{"id":"n1-12","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O movimento, o equilíbrio e a descoberta de leis físicas","title":"Momento de uma força (torque)","explanation":"Torque é a capacidade de uma força de girar algo: depende da força e da distância perpendicular até o eixo, chamada braço de alavanca (M = F·d). Por isso a maçaneta fica longe da dobradiça e uma chave de roda comprida facilita soltar o parafuso. Para o mesmo torque, um braço maior exige menos força."},{"id":"n1-13","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O movimento, o equilíbrio e a descoberta de leis físicas","title":"Condições de equilíbrio estático de ponto material e de corpos rígidos","explanation":"Um corpo está em equilíbrio quando não acelera nem gira. Para um ponto, basta a soma das forças ser zero. Para um corpo extenso, como uma gangorra, a soma dos torques também precisa ser zero. É por isso que uma criança leve consegue equilibrar um adulto sentando mais longe do centro."},{"id":"n1-14","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O movimento, o equilíbrio e a descoberta de leis físicas","title":"Força de atrito, força peso, força normal de contato e tração","explanation":"Peso é a força com que a Terra puxa o corpo (P = m·g). Normal é a força de apoio da superfície, perpendicular a ela. Atrito é a força que se opõe ao deslizamento. Tração é a força transmitida por cordas e cabos. Saber nomear cada uma é o primeiro passo para resolver qualquer questão de dinâmica."},{"id":"n1-15","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O movimento, o equilíbrio e a descoberta de leis físicas","title":"Diagramas de forças","explanation":"Diagrama de forças é um desenho do corpo isolado com uma seta para cada força que atua nele. É como um raio X das forças: mostra tudo o que puxa e empurra. Com o diagrama pronto, basta aplicar F = m·a em cada direção."},{"id":"n1-16","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O movimento, o equilíbrio e a descoberta de leis físicas","title":"Identificação das forças que atuam nos movimentos circulares","explanation":"Em todo movimento circular, a força resultante aponta para o centro da curva: é a força centrípeta. Ela não é uma força a mais, e sim o papel que outra força cumpre: num carro, o atrito dos pneus; num satélite, a gravidade; numa bola presa a um barbante, a tração. Sem ela, o corpo sairia pela tangente, em linha reta."},{"id":"n1-17","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O movimento, o equilíbrio e a descoberta de leis físicas","title":"Noção de força centrípeta e sua quantificação","explanation":"Força centrípeta é a força resultante que aponta para o centro e mantém o corpo na curva: Fc = m·v²/r. Mais velocidade ou curva mais fechada exigem mais força. Por isso curvas fechadas em alta velocidade são perigosas: o atrito pode não dar conta."},{"id":"n1-18","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O movimento, o equilíbrio e a descoberta de leis físicas","title":"A hidrostática: aspectos históricos e variáveis relevantes","explanation":"Hidrostática estuda fluidos parados, como água e ar. As variáveis principais são densidade (massa por volume) e pressão (força por área). Arquimedes, Pascal e Stevin descobriram as leis básicas. É a física por trás de barragens, mergulho e elevadores hidráulicos."},{"id":"n1-19","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O movimento, o equilíbrio e a descoberta de leis físicas","title":"Empuxo","explanation":"Um fluido empurra um corpo para cima com uma força igual ao peso do fluido deslocado. Se o empuxo superar o peso do corpo, ele acelera para cima. Quando o navio fica parado na superfície, desloca água suficiente para que o empuxo iguale seu peso."},{"id":"n1-20","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O movimento, o equilíbrio e a descoberta de leis físicas","title":"Princípios de Pascal, Arquimedes e Stevin: condições de flutuação, relação entre diferença de nível e pressão hidrostática","explanation":"Stevin: a pressão aumenta com a profundidade (p = d·g·h), por isso o ouvido dói no fundo da piscina. Pascal: a pressão aplicada num líquido se transmite igualmente para todo ele, como no macaco hidráulico. Arquimedes: o empuxo é igual ao peso do líquido deslocado. Flutua quem tem densidade menor que o líquido."},{"id":"n2-0","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Energia, trabalho e potência","title":"Conceituação de trabalho, energia e potência","explanation":"Energia é a capacidade de realizar trabalho; trabalho é a energia transferida quando uma força desloca algo (τ = F·d); potência é a rapidez dessa transferência (P = τ/Δt). Subir a escada correndo ou andando exige o mesmo trabalho, mas correndo a potência é maior."},{"id":"n2-1","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Energia, trabalho e potência","title":"Conceito de energia potencial e de energia cinética","explanation":"Energia cinética é a do movimento (Ec = m·v²/2): dobrar a velocidade quadruplica essa energia. Energia potencial é a energia guardada pela posição, como a de um objeto no alto (Ep = m·g·h) ou de uma mola esticada. Numa montanha-russa, uma se transforma na outra o tempo todo."},{"id":"n2-2","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Energia, trabalho e potência","title":"Conservação de energia mecânica e dissipação de energia","explanation":"Sem atrito, a energia mecânica (cinética + potencial) se conserva: o que diminui em uma forma aumenta na outra. Com atrito, parte dela vira calor e som: é a dissipação. A energia total não some, ela muda de forma. É como passar água de um copo para outro: um pouco respinga na mesa, mas não desaparece."},{"id":"n2-3","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Energia, trabalho e potência","title":"Trabalho da força gravitacional e energia potencial gravitacional","explanation":"O trabalho da força gravitacional depende apenas da diferença de altura, não do caminho: ao subir por uma rampa ou escada até a mesma altura, a gravidade realiza o mesmo trabalho (negativo), enquanto você realiza trabalho positivo de valor m·g·h. Esse trabalho aumenta a energia potencial gravitacional: Ep = m·g·h."},{"id":"n2-4","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Energia, trabalho e potência","title":"Forças conservativas e dissipativas","explanation":"Forças conservativas, como o peso e a força elástica, guardam a energia e devolvem depois: o trabalho não depende do caminho. Forças dissipativas, como o atrito e a resistência do ar, transformam energia mecânica em calor, que não volta. Freios esquentam por causa disso."},{"id":"n3-0","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"A Mecânica e o funcionamento do Universo","title":"Força peso","explanation":"Peso é a força com que um planeta atrai um corpo: P = m·g. Massa é a quantidade de matéria e não muda; o peso muda conforme o lugar. Na Lua, você teria a mesma massa, mas pesaria cerca de seis vezes menos."},{"id":"n3-1","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"A Mecânica e o funcionamento do Universo","title":"Aceleração gravitacional","explanation":"Aceleração gravitacional é o quanto a velocidade de um corpo em queda livre aumenta a cada segundo: na Terra, cerca de 9,8 m/s², arredondada para 10 no Enem. Sem ar, uma pena e um martelo cairiam juntos, como mostraram os astronautas na Lua."},{"id":"n3-2","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"A Mecânica e o funcionamento do Universo","title":"Lei da Gravitação Universal","explanation":"Newton mostrou que todos os corpos com massa se atraem: a força é maior quanto maiores as massas e menor quanto maior a distância, caindo com o quadrado dela (F = G·M·m/d²). Dobrar a distância divide a força por quatro. A mesma lei explica a maçã caindo e a Lua girando."},{"id":"n3-3","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"A Mecânica e o funcionamento do Universo","title":"Leis de Kepler","explanation":"1ª: as órbitas dos planetas são elipses, com o Sol em um dos focos. 2ª: o planeta se move mais rápido perto do Sol e mais lentamente longe dele. 3ª: quanto maior o semieixo maior da órbita, maior o período orbital (T² é proporcional a a³). Kepler descreveu como os planetas se movem; Newton explicou por quê."},{"id":"n3-4","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"A Mecânica e o funcionamento do Universo","title":"Movimentos de corpos celestes","explanation":"Planetas, luas, cometas e satélites se movem sob a ação da gravidade, em órbitas. A rotação da Terra (24 h) causa o dia e a noite; a translação (cerca de 365 dias), com o eixo inclinado, causa as estações do ano. As fases da Lua dependem da posição dela em relação à Terra e ao Sol."},{"id":"n3-5","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"A Mecânica e o funcionamento do Universo","title":"Influência na Terra: marés e variações climáticas","explanation":"As marés acontecem porque a Lua (e, em menor grau, o Sol) puxa a água dos oceanos com intensidades diferentes em cada lado da Terra. A inclinação do eixo e a órbita da Terra influenciam as estações e o clima ao longo do ano. A gravidade mexe até com o mar."},{"id":"n3-6","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"A Mecânica e o funcionamento do Universo","title":"Concepções históricas sobre a origem do universo e sua evolução","explanation":"Muitos povos explicaram a origem do universo com mitos. A ciência passou do modelo geocêntrico (Terra no centro) para o heliocêntrico (Sol no centro) e, no século XX, desenvolveu o modelo do Big Bang: o universo evoluiu de um estado muito quente e denso, há cerca de 13,8 bilhões de anos, e continua se expandindo."},{"id":"n4-0","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Fenômenos Elétricos e Magnéticos","title":"Carga elétrica e corrente elétrica","explanation":"Carga elétrica é uma propriedade das partículas: prótons são positivos e elétrons, negativos. Cargas iguais se repelem e opostas se atraem. Corrente elétrica é o movimento organizado de cargas num fio, medido em ampères. É como água correndo num cano: a corrente é quanto passa por segundo."},{"id":"n4-1","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Fenômenos Elétricos e Magnéticos","title":"Lei de Coulomb","explanation":"A Lei de Coulomb diz que a força entre duas cargas é proporcional ao produto delas e cai com o quadrado da distância (F = k·Q·q/d²). Afastar as cargas o dobro reduz a força a um quarto. É a \"gravidade\" das cargas, só que pode atrair ou repelir."},{"id":"n4-2","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Fenômenos Elétricos e Magnéticos","title":"Campo elétrico e potencial elétrico","explanation":"Campo elétrico é a força que cada unidade de carga sente num ponto: diz para onde e com que intensidade a carga é empurrada. Potencial elétrico é a energia por unidade de carga nesse ponto, medida em volts. Pense num terreno: o campo é a inclinação, e o potencial é a altura. A diferença de potencial (tensão) é o que empurra a corrente num circuito."},{"id":"n4-3","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Fenômenos Elétricos e Magnéticos","title":"Linhas de campo","explanation":"Linhas de campo são desenhos que mostram a direção da força elétrica: saem das cargas positivas e chegam nas negativas. Onde as linhas estão mais juntas, o campo é mais forte. É como as setas de vento num mapa do tempo."},{"id":"n4-4","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Fenômenos Elétricos e Magnéticos","title":"Superfícies equipotenciais","explanation":"Superfícies equipotenciais reúnem pontos com o mesmo potencial elétrico e são sempre perpendiculares às linhas de campo. Mover uma carga ao longo delas não gasta energia. É como andar numa curva de nível de um mapa de montanha: você não sobe nem desce."},{"id":"n4-5","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Fenômenos Elétricos e Magnéticos","title":"Poder das pontas","explanation":"Em um condutor carregado, as cargas se acumulam mais nas regiões pontiagudas, onde o campo elétrico é mais intenso. A ponta favorece a ionização do ar e a descarga elétrica. Por isso, o para-raios oferece um caminho preferencial e seguro para a corrente do raio chegar ao solo; ele não “atrai” o raio de forma garantida."},{"id":"n4-6","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Fenômenos Elétricos e Magnéticos","title":"Blindagem","explanation":"Dentro de um condutor fechado, o campo elétrico externo é anulado: é a gaiola de Faraday. Por isso, dentro de um carro ou de um avião, você fica protegido de raios, e o celular perde sinal num elevador de metal. A casca metálica \"segura\" o campo do lado de fora."},{"id":"n4-7","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Fenômenos Elétricos e Magnéticos","title":"Capacitores","explanation":"Capacitor é um componente que armazena carga e energia elétrica entre duas placas separadas por um isolante, para liberar depois. É como uma caixa d'água do circuito: enche e depois solta de uma vez. O flash de uma câmera usa esse princípio."},{"id":"n4-8","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Fenômenos Elétricos e Magnéticos","title":"Efeito Joule","explanation":"Efeito Joule é o aquecimento de um condutor quando a corrente passa por ele: os elétrons esbarram nos átomos e geram calor. É assim que funcionam o chuveiro, o ferro de passar e a torradeira. Também explica por que fios finos demais esquentam e podem causar incêndio."},{"id":"n4-9","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Fenômenos Elétricos e Magnéticos","title":"Lei de Ohm","explanation":"Num resistor ôhmico, a resistência fica constante, e a tensão é proporcional à corrente: U = R·i. Por isso o gráfico U × i é uma reta. Com mais resistência, passa menos corrente para a mesma tensão. É como uma mangueira: apertar a ponta (mais resistência) diminui a vazão (corrente) para a mesma pressão (tensão)."},{"id":"n4-10","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Fenômenos Elétricos e Magnéticos","title":"Resistência elétrica e resistividade","explanation":"Resistência é a dificuldade que um material oferece à passagem da corrente. Ela depende do material (resistividade), do comprimento e da espessura do fio: R = ρ·L/A. Fio longo e fino resiste mais. É por isso que os fios do chuveiro são grossos."},{"id":"n4-11","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Fenômenos Elétricos e Magnéticos","title":"Relações entre grandezas elétricas: tensão, corrente, potência e energia","explanation":"Tensão (V) funciona como um empurrão, corrente (A) é o que passa, potência (W) é a energia por segundo (P = U·i) e energia é potência vezes tempo (E = P·Δt). Um chuveiro de 5.000 W ligado por 1 h consome 5 kWh. No Enem, essas contas de luz aparecem muito."},{"id":"n4-12","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Fenômenos Elétricos e Magnéticos","title":"Circuitos elétricos simples","explanation":"Circuito é um caminho fechado para a corrente: fonte, fios e aparelhos. Em série, os componentes ficam um atrás do outro e a mesma corrente passa por todos; se um queima, tudo apaga. Em paralelo, cada um tem o seu caminho e recebe a mesma tensão, como as tomadas de uma casa."},{"id":"n4-13","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Fenômenos Elétricos e Magnéticos","title":"Correntes contínua e alternada","explanation":"Na corrente contínua (CC), os elétrons apresentam fluxo preferencial em um sentido, como nas pilhas e baterias. Na alternada (CA), esse movimento oscila e muda de sentido 60 vezes por segundo no Brasil, como na tomada. A CA facilita a transformação para alta tensão, reduzindo perdas no transporte por longas distâncias."},{"id":"n4-14","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Fenômenos Elétricos e Magnéticos","title":"Medidores elétricos","explanation":"O amperímetro mede a corrente e é ligado em série, no caminho da corrente. O voltímetro mede a tensão e é ligado em paralelo, entre dois pontos. O multímetro faz as duas coisas. Ligar errado pode estragar o aparelho ou dar leitura falsa."},{"id":"n4-15","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Fenômenos Elétricos e Magnéticos","title":"Representação gráfica de circuitos","explanation":"Circuitos são desenhados com esquemas: linhas para os fios e símbolos para os componentes. O esquema mostra a lógica das ligações, não a aparência real. É como o mapa do metrô: não mostra as ruas, mas deixa claro como as estações se conectam."},{"id":"n4-16","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Fenômenos Elétricos e Magnéticos","title":"Símbolos convencionais","explanation":"Cada componente tem um símbolo: zigue-zague ou retângulo para resistor, traços longo e curto para pilha, círculo com A para amperímetro, com V para voltímetro, e uma chave aberta ou fechada. Conhecer os símbolos é como conhecer as placas de trânsito: sem isso, não dá para ler o mapa."},{"id":"n4-17","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Fenômenos Elétricos e Magnéticos","title":"Potência e consumo de energia em dispositivos elétricos","explanation":"A potência de um aparelho (em watts) diz quanta energia ele usa por segundo. O consumo é potência vezes tempo de uso, em kWh, que é o que a conta de luz cobra. Um chuveiro potente ligado por pouco tempo pode gastar mais que uma lâmpada ligada o dia todo."},{"id":"n4-18","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Fenômenos Elétricos e Magnéticos","title":"Campo magnético","explanation":"Campo magnético é a região ao redor de um ímã ou de uma corrente elétrica onde podem surgir forças magnéticas. Correntes elétricas criam campos magnéticos, e a variação do campo magnético pode induzir correntes em condutores. Esse é o princípio dos motores e geradores. Eletricidade e magnetismo estão relacionados."},{"id":"n4-19","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Fenômenos Elétricos e Magnéticos","title":"Imãs permanentes","explanation":"Ímãs permanentes têm polo norte e polo sul: polos iguais se repelem e diferentes se atraem. Se você corta um ímã ao meio, cada pedaço vira um ímã completo, com os dois polos. Não existe um polo sozinho."},{"id":"n4-20","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Fenômenos Elétricos e Magnéticos","title":"Linhas de campo magnético","explanation":"As linhas de campo magnético saem do polo norte e entram no polo sul, formando caminhos fechados. Limalha de ferro sobre um papel em cima de um ímã mostra essas linhas. Onde estão mais juntas, o campo é mais forte, como perto dos polos."},{"id":"n4-21","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Fenômenos Elétricos e Magnéticos","title":"Campo magnético terrestre","explanation":"A ponta norte da bússola se alinha à direção do campo magnético local. Em muitos lugares ela aponta aproximadamente para o norte geográfico, com um desvio chamado declinação magnética. O campo terrestre também desvia muitas partículas solares. Parte delas interage com a atmosfera e ajuda a produzir auroras."},{"id":"n5-0","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Oscilações, ondas, óptica e radiação","title":"Feixes e frentes de ondas","explanation":"Uma onda se espalha a partir de uma fonte, como os círculos de uma pedra jogada na água. A frente de onda é a linha formada pelos pontos que estão na mesma fase da onda; o raio é a seta que mostra a direção de propagação. Raio e frente de onda são sempre perpendiculares."},{"id":"n5-1","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Oscilações, ondas, óptica e radiação","title":"Reflexão e refração","explanation":"Reflexão: a onda bate numa superfície e volta, como a luz no espelho ou o eco do som. Refração: a onda muda de meio e de velocidade, e por isso desvia, como o canudo que parece quebrado dentro do copo d'água. Na reflexão, o ângulo de chegada é igual ao de saída."},{"id":"n5-2","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Oscilações, ondas, óptica e radiação","title":"Óptica geométrica: lentes e espelhos","explanation":"Espelhos refletem a luz: o espelho plano forma imagens do mesmo tamanho; o côncavo pode ampliar (espelho de maquiagem); o convexo amplia o campo de visão (retrovisor). Lentes refratam a luz: a convergente junta os raios (lupa) e a divergente os espalha. Óculos corrigem a visão com lentes."},{"id":"n5-3","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Oscilações, ondas, óptica e radiação","title":"Formação de imagens","explanation":"Uma imagem se forma onde os raios de luz se encontram, ou parecem se encontrar. Imagem real pode ser projetada numa tela, como no cinema; imagem virtual só é vista olhando para o espelho ou a lente. Ela pode ser direita ou invertida, maior ou menor."},{"id":"n5-4","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Oscilações, ondas, óptica e radiação","title":"Instrumentos ópticos simples","explanation":"Lupa, câmera, projetor, telescópio e microscópio usam lentes e espelhos para ampliar ou formar imagens. O olho humano também é um instrumento óptico: o cristalino é uma lente, e a retina é a tela. Miopia e hipermetropia são problemas de foco corrigidos com lentes."},{"id":"n5-5","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Oscilações, ondas, óptica e radiação","title":"Fenômenos ondulatórios","explanation":"As ondas fazem coisas que partículas não fazem: difração (contornar obstáculos, por isso você ouve alguém atrás de um muro), interferência (ondas que se somam ou se anulam, como no fone com cancelamento de ruído) e ressonância (uma taça que quebra com um som na frequência certa)."},{"id":"n5-6","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Oscilações, ondas, óptica e radiação","title":"Pulsos e ondas","explanation":"Pulso é uma perturbação única que se propaga; onda é uma sequência de pulsos. Ondas transportam energia sem transportar matéria: na \"ola\" do estádio, a onda dá a volta, mas cada torcedor fica no seu lugar."},{"id":"n5-7","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Oscilações, ondas, óptica e radiação","title":"Período, frequência, ciclo","explanation":"Período (T) é o tempo de uma oscilação completa; frequência (f) é quantas oscilações acontecem por segundo, em hertz; ciclo é uma volta completa. Um é o inverso do outro (f = 1/T). Se um pêndulo leva 2 s por vai e vem, a frequência é 0,5 Hz."},{"id":"n5-8","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Oscilações, ondas, óptica e radiação","title":"Propagação: relação entre velocidade, frequência e comprimento de onda","explanation":"A velocidade de uma onda é o comprimento de onda vezes a frequência: v = λ·f. Num mesmo meio, a velocidade é fixa, então, se a frequência aumenta, o comprimento de onda diminui. É a equação fundamental da ondulatória no Enem."},{"id":"n5-9","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"Oscilações, ondas, óptica e radiação","title":"Ondas em diferentes meios de propagação","explanation":"A velocidade da onda depende do meio: o som é mais rápido na água e nos sólidos do que no ar, e não se propaga no vácuo. A luz é mais rápida no vácuo e mais lenta no vidro e na água. Ondas mecânicas precisam de um meio; as eletromagnéticas, não."},{"id":"n6-0","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O calor e os fenômenos térmicos","title":"Conceitos de calor e de temperatura","explanation":"Temperatura mede a agitação das partículas de um corpo. Calor é a energia que passa de um corpo mais quente para um mais frio. Um corpo não \"tem\" calor: ele tem temperatura e troca calor. É como a água entre dois copos ligados: ela flui do nível mais alto para o mais baixo."},{"id":"n6-1","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O calor e os fenômenos térmicos","title":"Escalas termométricas","explanation":"As escalas mais usadas são Celsius (0 °C no gelo e 100 °C na água fervendo, ao nível do mar), Fahrenheit (32 °F e 212 °F) e Kelvin (absoluta, que começa no zero absoluto; 0 °C = 273 K). Para converter: C/5 = (F − 32)/9 = (K − 273)/5."},{"id":"n6-2","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O calor e os fenômenos térmicos","title":"Transferência de calor e equilíbrio térmico","explanation":"O calor passa por condução (contato, como a panela no fogo), convecção (movimento do fluido, como o ar quente subindo) e irradiação (ondas, como o calor do Sol). Quando dois corpos chegam à mesma temperatura, param de trocar calor: é o equilíbrio térmico."},{"id":"n6-3","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O calor e os fenômenos térmicos","title":"Capacidade calorífica e calor específico","explanation":"Capacidade calorífica é a quantidade de calor necessária para aumentar em 1 °C a temperatura de um corpo. Calor específico é essa quantidade por unidade de massa; a água tem valor alto, por isso demora para esquentar e esfriar. O mar ajuda a regular o clima litorâneo. As fórmulas são C = Q/ΔT e Q = m·c·ΔT."},{"id":"n6-4","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O calor e os fenômenos térmicos","title":"Condução do calor","explanation":"Na condução, o calor passa de partícula em partícula, sem que elas mudem de lugar. Metais conduzem bem (a colher esquenta na panela); madeira, isopor e ar conduzem mal, por isso são isolantes. Cabos de panela de madeira usam essa ideia."},{"id":"n6-5","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O calor e os fenômenos térmicos","title":"Dilatação térmica","explanation":"Quase tudo aumenta de tamanho quando esquenta: é a dilatação. Por isso pontes e trilhos têm juntas com espaço vazio, e uma tampa metálica abre mais fácil sob água quente. A água é diferente: entre 0 °C e 4 °C, ela diminui de volume ao esquentar. E o gelo flutua por outro motivo: ao congelar, a água forma uma estrutura cheia de espaços e fica menos densa que a líquida."},{"id":"n6-6","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O calor e os fenômenos térmicos","title":"Mudanças de estado físico e calor latente de transformação","explanation":"Para mudar de estado físico (fundir, ferver), a substância recebe calor, mas a temperatura fica parada até a mudança terminar: esse é o calor latente (Q = m·L). Gelo derretendo fica em 0 °C até virar todo água. Suor evaporando tira calor da pele."},{"id":"n6-7","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O calor e os fenômenos térmicos","title":"Comportamento de gases ideais","explanation":"No gás ideal, pressão, volume e temperatura se relacionam: p·V = n·R·T, sempre com a temperatura em kelvin. Com a mesma quantidade de gás, aquecer num recipiente rígido aumenta a pressão (por isso latas de spray não devem ir ao fogo); mantendo a temperatura, aumentar o volume diminui a pressão. A pressão vem das colisões das partículas com as paredes."},{"id":"n6-8","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O calor e os fenômenos térmicos","title":"Máquinas térmicas","explanation":"Máquina térmica transforma calor em trabalho: recebe calor de uma fonte quente, usa parte para se mover e joga o resto numa fonte fria. Motores de carro e usinas térmicas funcionam assim. Nenhuma máquina aproveita 100% do calor."},{"id":"n6-9","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O calor e os fenômenos térmicos","title":"Ciclo de Carnot","explanation":"O ciclo de Carnot é um ciclo ideal que dá o maior rendimento possível entre duas temperaturas: η = 1 − Tfria/Tquente, com as temperaturas em kelvin. Nenhuma máquina real supera esse limite. Ele serve como régua para comparar motores."},{"id":"n6-10","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O calor e os fenômenos térmicos","title":"Leis da Termodinâmica","explanation":"1ª lei: a energia se conserva (calor recebido = trabalho realizado + variação da energia interna). 2ª lei: o calor flui espontaneamente do quente para o frio, e nenhuma máquina converte todo calor em trabalho. É como um orçamento: não dá para gastar mais do que entra, e sempre há perdas."},{"id":"n6-11","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O calor e os fenômenos térmicos","title":"Aplicações e fenômenos térmicos de uso cotidiano","explanation":"Geladeira, ar-condicionado, garrafa térmica, panela de pressão e roupas de frio usam a termologia. A garrafa térmica, por exemplo, tem vácuo (contra condução e convecção) e espelho (contra irradiação). O Enem adora explicar aparelhos do dia a dia pela física."},{"id":"n6-12","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Física","topic":"O calor e os fenômenos térmicos","title":"Compreensão de fenômenos climáticos relacionados ao ciclo da água","explanation":"O ciclo da água envolve mudanças de estado: a energia do Sol favorece a evaporação, o vapor d’água é transportado, esfria e condensa, formando nuvens; depois, pode cair como chuva. Orvalho e neblina resultam de condensação, enquanto a geada se forma por deposição do vapor em superfícies frias. A física do calor ajuda a explicar esses fenômenos climáticos."},{"id":"n7-0","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas","title":"Evidências de transformações químicas","explanation":"Uma transformação química forma substâncias novas. As pistas são: mudança de cor, liberação de gás (bolhas), formação de sólido (precipitado), luz ou mudança de temperatura. Ferro enferrujando e bolo assando são exemplos. Já gelo derretendo é transformação física: continua sendo água."},{"id":"n7-1","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas","title":"Interpretando transformações químicas","explanation":"Numa reação, os átomos dos reagentes se separam e se reorganizam em novas combinações, os produtos. Nenhum átomo some nem aparece: eles só trocam de parceiro. É como desmontar peças de Lego e montar outro brinquedo com as mesmas peças."},{"id":"n7-2","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas","title":"Sistemas Gasosos: Lei dos gases","explanation":"Os gases seguem relações simples: com temperatura constante, aumentar a pressão reduz o volume (lei de Boyle); com pressão constante, aumentar a temperatura aumenta o volume (lei de Charles); com volume constante, aumentar a temperatura aumenta a pressão (lei de Gay-Lussac). Por isso, a pressão dos pneus tende a subir no calor."},{"id":"n7-3","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas","title":"Equação geral dos gases ideais, Princípio de Avogadro, conceito de molécula","explanation":"A equação geral junta tudo: p·V = n·R·T. O Princípio de Avogadro diz que volumes iguais de gases diferentes, na mesma pressão e temperatura, têm o mesmo número de moléculas. Molécula é o grupo de átomos ligados que forma a menor parte de uma substância."},{"id":"n7-4","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas","title":"Massa molar, volume molar dos gases","explanation":"Massa molar é a massa de 1 mol de uma substância, em g/mol: a da água é 18 g/mol. Volume molar é o espaço ocupado por 1 mol de gás: cerca de 22,4 L nas condições normais (0 °C e 1 atm). Com isso, dá para converter gramas em litros de gás."},{"id":"n7-5","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas","title":"Teoria cinética dos gases","explanation":"A teoria cinética diz que um gás é formado por partículas em movimento constante e desordenado, que se chocam com as paredes do recipiente, e isso é a pressão. Quanto maior a temperatura, mais rápido elas se movem. É como pipoca estourando dentro de uma panela fechada."},{"id":"n7-6","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas","title":"Misturas gasosas","explanation":"Numa mistura de gases, como o ar, cada gás contribui com uma parte da pressão total: a pressão parcial (Lei de Dalton). O ar tem cerca de 78% de nitrogênio e 21% de oxigênio. A pressão parcial de cada gás é proporcional à quantidade dele na mistura."},{"id":"n7-7","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas","title":"Modelo corpuscular da matéria","explanation":"O modelo corpuscular diz que toda matéria é feita de partículas minúsculas, com espaços entre elas e sempre em movimento. Nos sólidos, ficam presas e juntas; nos líquidos, deslizam; nos gases, ficam soltas e afastadas. Esse modelo explica os estados físicos e a dilatação."},{"id":"n7-8","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas","title":"Modelo atômico de Dalton","explanation":"Dalton (1808) propôs que o átomo é uma esfera maciça e indivisível, como uma bola de bilhar. Átomos de um mesmo elemento são iguais, e as reações apenas os rearranjam. Foi o primeiro modelo científico do átomo."},{"id":"n7-9","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas","title":"Natureza elétrica da matéria: Modelo Atômico de Thomson, Rutherford, Rutherford-Bohr","explanation":"Thomson descobriu o elétron e imaginou o átomo como um \"pudim de passas\": uma massa positiva com elétrons espalhados. Rutherford bombardeou uma lâmina de ouro e viu que o átomo é quase todo vazio, com um núcleo pequeno e denso. Bohr acrescentou níveis de energia, como degraus: o elétron absorve energia para subir e emite luz ao descer. É o que explica os fogos coloridos."},{"id":"n7-10","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas","title":"Átomos e sua estrutura","explanation":"O átomo tem um núcleo com prótons (carga positiva) e nêutrons (sem carga), e uma eletrosfera com elétrons (carga negativa). O núcleo é minúsculo, mas concentra quase toda a massa. Se o átomo fosse um estádio, o núcleo seria uma formiga no centro do campo."},{"id":"n7-11","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas","title":"Número atômico, número de massa, isótopos, massa atômica","explanation":"Número atômico (Z) é o número de prótons e define o elemento. Número de massa (A) é prótons + nêutrons. Isótopos são átomos do mesmo elemento com números diferentes de nêutrons, como o carbono-12 e o carbono-14. A massa atômica da tabela é a média ponderada dos isótopos."},{"id":"n7-12","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas","title":"Elementos químicos e Tabela Periódica","explanation":"A Tabela Periódica organiza os elementos por número atômico. Colunas (grupos ou famílias) reúnem elementos com propriedades parecidas, como os metais alcalinos e os gases nobres. Linhas (períodos) indicam o número de camadas de elétrons. É como um mapa: pela posição, você prevê o comportamento do elemento."},{"id":"n7-13","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas","title":"Reações químicas","explanation":"Reação química é o processo em que reagentes viram produtos, representado por uma equação: reagentes → produtos. Existem tipos: síntese (juntar), decomposição (separar), simples troca e dupla troca. A combustão é uma reação com o oxigênio que libera energia."},{"id":"n8-0","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Representação das transformações químicas","title":"Fórmulas químicas","explanation":"Fórmula química mostra quais elementos e quantos átomos formam uma substância: H₂O tem 2 hidrogênios e 1 oxigênio. O número pequeno embaixo (índice) conta os átomos. É como uma receita resumida: diz os ingredientes e as quantidades."},{"id":"n8-1","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Representação das transformações químicas","title":"Balanceamento de equações químicas","explanation":"Balancear é ajustar os números na frente das fórmulas (coeficientes) para que haja o mesmo número de cada átomo dos dois lados da equação. Na reação 2H₂ + O₂ → 2H₂O, há 4 hidrogênios e 2 oxigênios de cada lado. É contar para garantir que nada sumiu."},{"id":"n8-2","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Representação das transformações químicas","title":"Aspectos quantitativos das transformações químicas","explanation":"As reações acontecem em proporções fixas, como uma receita: se a receita pede 2 ovos para 1 xícara de farinha, o dobro de farinha exige o dobro de ovos. Na química, essas proporções vêm dos coeficientes da equação balanceada e permitem prever quanto se forma de produto."},{"id":"n8-3","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Representação das transformações químicas","title":"Leis ponderais das reações químicas","explanation":"Lavoisier: numa reação em sistema fechado, a massa total se conserva (\"nada se perde, nada se cria, tudo se transforma\"). Proust: uma substância tem sempre a mesma proporção em massa dos seus elementos; a água tem sempre 1 g de hidrogênio para 8 g de oxigênio."},{"id":"n8-4","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Representação das transformações químicas","title":"Determinação de fórmulas químicas","explanation":"Determinar a fórmula é descobrir quais átomos e em que proporção formam uma substância, a partir das porcentagens em massa. Fórmula mínima é a proporção mais simples; fórmula molecular é o número real de átomos. A glicose tem fórmula mínima CH₂O e molecular C₆H₁₂O₆."},{"id":"n8-5","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Representação das transformações químicas","title":"Grandezas Químicas: massa, volume, mol, massa molar, constante de Avogadro","explanation":"Mol é uma quantidade: 6,02 × 10²³ partículas (constante de Avogadro), como \"dúzia\" é 12. Massa molar é a massa de 1 mol (g/mol). Com isso, converte-se massa em número de partículas. Uma dúzia de ovos e uma dúzia de melancias têm o mesmo número de itens, mas massas diferentes."},{"id":"n8-6","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Representação das transformações químicas","title":"Cálculos estequiométricos","explanation":"Estequiometria é a regra de três da química: usando a equação balanceada, calcula-se quanto reagente é preciso ou quanto produto se forma. O caminho é: converter para mol, usar a proporção da equação e voltar para a unidade pedida. Algumas questões ainda pedem ajuste pela pureza, pelo rendimento ou pelo reagente limitante. É um dos temas de química mais cobrados no Enem."},{"id":"n9-0","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Materiais, suas propriedades e usos","title":"Propriedades de materiais","explanation":"Cada material tem propriedades que ajudam a identificá-lo e a escolher o seu uso: densidade, pontos de fusão e ebulição, dureza, condutividade, solubilidade. Panela é de metal porque conduz calor; cabo é de plástico porque isola. A propriedade explica o uso."},{"id":"n9-1","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Materiais, suas propriedades e usos","title":"Estados físicos de materiais","explanation":"Os estados físicos são sólido (forma e volume fixos), líquido (volume fixo, forma do recipiente) e gasoso (sem forma nem volume fixos). O que muda é o quanto as partículas estão presas umas às outras. A mesma água pode estar nos três estados."},{"id":"n9-2","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Materiais, suas propriedades e usos","title":"Mudanças de estado","explanation":"Fusão: sólido para líquido. Solidificação: o contrário. Vaporização: líquido para gás (evaporação lenta, ebulição rápida). Condensação: gás para líquido. Sublimação: sólido direto para gás, como a naftalina. A substância pura muda de estado a uma temperatura constante."},{"id":"n9-3","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Materiais, suas propriedades e usos","title":"Misturas: tipos e métodos de separação","explanation":"Misturas homogêneas têm uma fase só (água com sal); heterogêneas têm mais de uma (água e óleo). Para separar: filtração (sólido de líquido), decantação (líquidos que não se misturam), destilação (pela diferença de ponto de ebulição), evaporação, imantação e outras. O método depende da diferença entre os componentes."},{"id":"n9-4","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Materiais, suas propriedades e usos","title":"Substâncias químicas: classificação e características gerais","explanation":"Substância simples é formada por um só elemento (O₂, Fe); substância composta tem mais de um (H₂O, NaCl). Substâncias puras têm propriedades fixas, como o ponto de ebulição; misturas, não. É a diferença entre um ingrediente e um prato pronto."},{"id":"n9-5","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Materiais, suas propriedades e usos","title":"Metais e Ligas metálicas","explanation":"Metais conduzem calor e eletricidade, têm brilho e podem ser moldados em fios e chapas. Ligas metálicas são misturas de metais, ou de metal com outro elemento, que melhoram as propriedades: aço (ferro + carbono), bronze (cobre + estanho), latão (cobre + zinco)."},{"id":"n9-6","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Materiais, suas propriedades e usos","title":"Ferro, cobre e alumínio","explanation":"Ferro: abundante e resistente, usado no aço, mas enferruja. Cobre: ótimo condutor, usado em fios elétricos. Alumínio: leve e resistente à corrosão, usado em latas e janelas, e muito reciclável. O Enem cobra a obtenção, os usos e os impactos ambientais desses metais."},{"id":"n9-7","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Materiais, suas propriedades e usos","title":"Ligações metálicas","explanation":"Na ligação metálica, os átomos de metal ficam organizados e liberam elétrons que circulam livremente entre eles: o \"mar de elétrons\". É por isso que os metais conduzem eletricidade e calor, e podem ser dobrados sem quebrar."},{"id":"n9-8","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Materiais, suas propriedades e usos","title":"Substâncias iônicas: características e propriedades","explanation":"Substâncias iônicas são formadas por íons positivos e negativos que se atraem fortemente. Por isso são sólidas à temperatura ambiente, têm ponto de fusão alto e conduzem eletricidade quando dissolvidas em água ou derretidas, mas não como sólidos. O sal de cozinha é o exemplo clássico."},{"id":"n9-9","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Materiais, suas propriedades e usos","title":"Substâncias iônicas do grupo: cloreto, carbonato, nitrato e sulfato","explanation":"Cloretos (Cl⁻, como o NaCl, sal de cozinha), carbonatos (CO₃²⁻, como o calcário, CaCO₃), nitratos (NO₃⁻, usados em fertilizantes) e sulfatos (SO₄²⁻, como o gesso) são sais muito presentes no cotidiano. O Enem cobra os seus usos e os seus impactos, como o excesso de nitratos na água."},{"id":"n9-10","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Materiais, suas propriedades e usos","title":"Ligação iônica","explanation":"Na ligação iônica, um metal doa elétrons e um ametal recebe, formando íons de cargas opostas que se atraem. O sódio doa 1 elétron ao cloro e formam o NaCl. É como uma troca em que os dois ficam estáveis e passam a se atrair."},{"id":"n9-11","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Materiais, suas propriedades e usos","title":"Substâncias moleculares: características e propriedades","explanation":"Substâncias moleculares são formadas por moléculas, átomos ligados por compartilhamento de elétrons. Costumam ter pontos de fusão e de ebulição mais baixos que as iônicas e não conduzem eletricidade quando puras. Água, açúcar e gás oxigênio são exemplos."},{"id":"n9-12","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Materiais, suas propriedades e usos","title":"Substâncias moleculares: H2, O2, N2, Cl2, NH3, H2O, HCl, CH4","explanation":"O gás hidrogênio (H₂) é combustível; o oxigênio (O₂) participa da respiração e mantém combustões; o nitrogênio (N₂) é o principal componente do ar; o cloro (Cl₂) pode ser usado para desinfetar água; a amônia (NH₃) é matéria-prima de fertilizantes; a água (H₂O) é solvente; o HCl forma parte do suco gástrico; e o metano (CH₄) compõe o gás natural."},{"id":"n9-13","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Materiais, suas propriedades e usos","title":"Ligação Covalente","explanation":"Na ligação covalente, os átomos compartilham pares de elétrons em vez de doar. Acontece entre ametais e hidrogênio. Na água, o oxigênio divide elétrons com dois hidrogênios. É como dois vizinhos que dividem o mesmo muro."},{"id":"n9-14","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Materiais, suas propriedades e usos","title":"Polaridade de moléculas","explanation":"Uma molécula é polar quando os elétrons ficam mais puxados para um lado, criando um polo positivo e um negativo, como na água. O formato conta: no CO₂, as ligações são polares, mas a molécula é reta e os polos se anulam, então ela é apolar. Regra prática: semelhante dissolve semelhante. Por isso água e óleo não se misturam."},{"id":"n9-15","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Materiais, suas propriedades e usos","title":"Forças intermoleculares","explanation":"Forças intermoleculares são atrações entre moléculas. A mais forte é a ligação de hidrogênio (na água), depois vem a dipolo-dipolo e, por último, a dipolo induzido. Quanto mais fortes, maior o ponto de ebulição. A água ferve a 100 °C justamente por causa das ligações de hidrogênio."},{"id":"n9-16","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Materiais, suas propriedades e usos","title":"Relação entre estruturas, propriedade e aplicação das substâncias","explanation":"A estrutura de uma substância (tipo de ligação, polaridade, forças entre moléculas) explica as suas propriedades, e as propriedades explicam o uso. O sabão tem uma parte polar e outra apolar, por isso tira gordura. No Enem, a pergunta é quase sempre por que um material serve para algo."},{"id":"n10-0","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Água","title":"Ocorrência e importância na vida animal e vegetal","explanation":"A água é essencial para a vida: transporta nutrientes, regula a temperatura do corpo, participa da fotossíntese e é o meio onde acontecem as reações das células. Cerca de 60% do corpo humano é água. Sem água, não há vida como a conhecemos."},{"id":"n10-1","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Água","title":"Ligação, estrutura e propriedades","explanation":"A molécula de água (H₂O) é angular e polar, e as moléculas se ligam por ligações de hidrogênio. Isso explica o ponto de ebulição alto, o alto calor específico, a tensão superficial (o inseto que anda na água) e o fato de o gelo ser menos denso e flutuar."},{"id":"n10-2","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Água","title":"Sistemas em Solução Aquosa: soluções verdadeiras, soluções coloidais e suspensões","explanation":"Solução verdadeira: partículas tão pequenas que não se veem nem se separam (água com açúcar). Coloide: partículas médias, que espalham a luz (leite, gelatina, neblina). Suspensão: partículas grandes que se depositam com o tempo (água com areia). A diferença é o tamanho da partícula."},{"id":"n10-3","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Água","title":"Solubilidade","explanation":"Solubilidade é a quantidade máxima de uma substância que se dissolve em certa quantidade de solvente, a determinada temperatura, quando a solução está saturada. Acima desse limite, o excesso pode permanecer separado ou, no caso de gases, escapar. Geralmente, sólidos dissolvem mais no quente e gases menos: refrigerante quente perde gás."},{"id":"n10-4","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Água","title":"Concentração das soluções","explanation":"Concentração diz quanto soluto há em certa quantidade de solução: em g/L, mol/L, porcentagem ou ppm. Diluir é acrescentar solvente, e a quantidade de soluto não muda (C₁·V₁ = C₂·V₂). É como suco concentrado: mais água deixa o suco mais fraco, mas o pó continua o mesmo."},{"id":"n10-5","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Água","title":"Aspectos qualitativos das propriedades coligativas das soluções","explanation":"Propriedades coligativas dependem do número de partículas dissolvidas, não do tipo: adicionar soluto eleva o ponto de ebulição, abaixa o ponto de congelamento, diminui a evaporação e aumenta a pressão osmótica. Por isso se joga sal no gelo das estradas e se salga carne para conservar."},{"id":"n10-6","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Água","title":"Ácidos, bases, sais e óxidos: definição, classificação, propriedades, formulação e nomenclatura","explanation":"Ácidos liberam H⁺ na água (HCl); bases liberam OH⁻ (NaOH); sais vêm da reação entre ácido e base (NaCl); óxidos são compostos de oxigênio com outro elemento (CO₂). Cada grupo tem regras de nome e de fórmula. O Enem cobra mais as propriedades e os usos do que a nomenclatura decorada."},{"id":"n10-7","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Água","title":"Conceitos de ácidos e base","explanation":"Segundo Arrhenius, ácido libera H⁺ em água e base libera OH⁻. Segundo Brønsted-Lowry, ácido doa H⁺ e base recebe. Limão e vinagre são ácidos; sabão e soda cáustica são básicos. A teoria de Brønsted é mais ampla e funciona até fora da água."},{"id":"n10-8","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Água","title":"Principais propriedades dos ácidos e bases: indicadores, condutibilidade elétrica, reação com metais, reação de neutralização","explanation":"Indicadores mudam de cor conforme o meio é ácido ou básico, como o repolho roxo e a fenolftaleína. Ácidos e bases em água conduzem eletricidade, e ácidos reagem com metais liberando gás hidrogênio. Ácido + base gera sal + água: é a neutralização, como o antiácido no estômago."},{"id":"n11-0","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas e energia","title":"Transformações químicas e energia calorífica","explanation":"Toda reação química envolve troca de energia com o ambiente. Na reação exotérmica, energia é liberada, geralmente como calor (combustão e bolsa térmica quente); na endotérmica, energia é absorvida (compressa fria instantânea e fotossíntese, que absorve energia luminosa). É como uma conta bancária de energia: entra ou sai."},{"id":"n11-1","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas e energia","title":"Calor de reação","explanation":"Calor de reação é a energia transferida como calor em uma reação, podendo ser liberada ou absorvida. Na mesma reação e nas mesmas condições, queimar o dobro de gás libera aproximadamente o dobro de energia. Para comparar combustíveis, é preciso considerar a energia por massa ou volume e a eficiência do uso."},{"id":"n11-2","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas e energia","title":"Entalpia","explanation":"Entalpia (H) é a energia guardada nas substâncias. A variação de entalpia (ΔH) diz se a reação libera (ΔH negativo, exotérmica) ou absorve (ΔH positivo, endotérmica) energia. É a diferença entre a energia dos produtos e a dos reagentes."},{"id":"n11-3","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas e energia","title":"Equações termoquímicas","explanation":"Equação termoquímica é a equação química com os estados físicos (s, l, g) e o valor de ΔH. Por exemplo: CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l), com ΔH = −890 kJ. Ela indica a energia envolvida nessas quantidades, nas condições consideradas."},{"id":"n11-4","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas e energia","title":"Lei de Hess","explanation":"A Lei de Hess diz que o ΔH total de uma reação depende só do início e do fim, não do caminho. Por isso dá para somar equações conhecidas para descobrir o ΔH de outra: se inverter uma equação, inverta o sinal do ΔH; se multiplicar, multiplique o ΔH. É como subir um prédio pela escada ou pelo elevador: a altura final é a mesma."},{"id":"n11-5","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas e energia","title":"Transformações químicas e energia elétrica","explanation":"Algumas reações transformam energia química em elétrica, como as pilhas, e outras usam eletricidade para provocar reações, como a eletrólise. Tudo isso envolve transferência de elétrons. Celulares, carros elétricos e a galvanoplastia dependem desse princípio."},{"id":"n11-6","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas e energia","title":"Reação de oxirredução","explanation":"Oxidação é perder elétrons; redução é ganhar elétrons. As duas acontecem juntas: quem perde entrega para quem ganha. A ferrugem é o ferro se oxidando. Quem provoca a oxidação do outro é o agente oxidante, e ele mesmo se reduz."},{"id":"n11-7","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas e energia","title":"Potenciais padrão de redução","explanation":"O potencial padrão de redução (E°) mede a tendência de uma espécie ganhar elétrons. Quanto maior o E°, mais ela tende a se reduzir. Numa pilha, quem tem o maior E° se reduz e a outra se oxida. A voltagem é a diferença entre os dois: ΔE° = E° maior − E° menor."},{"id":"n11-8","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas e energia","title":"Pilha","explanation":"Pilha transforma uma reação de oxirredução espontânea em corrente elétrica. O ânodo é onde ocorre a oxidação (polo negativo), e o cátodo é onde ocorre a redução (polo positivo). Os elétrons andam pelo fio do ânodo para o cátodo. A pilha de Daniell, com zinco e cobre, é a clássica."},{"id":"n11-9","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas e energia","title":"Eletrólise","explanation":"Eletrólise usa corrente elétrica para forçar uma reação que não aconteceria sozinha, o contrário da pilha. Serve para obter alumínio, cloro e soda cáustica, e para cobrir objetos com metal (galvanoplastia). É como empurrar uma pedra morro acima: precisa de energia de fora."},{"id":"n11-10","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas e energia","title":"Leis de Faraday","explanation":"As Leis de Faraday dizem que a quantidade de substância formada na eletrólise é proporcional à carga elétrica que passou (Q = i·t). Mais corrente ou mais tempo, mais metal depositado. 1 mol de elétrons tem carga de cerca de 96.500 C."},{"id":"n11-11","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas e energia","title":"Transformações nucleares","explanation":"Transformações nucleares mudam o núcleo do átomo, e um elemento pode virar outro. Elas liberam uma quantidade de energia muito maior que as reações químicas, em que só os elétrons participam. É o que acontece no Sol, nas usinas nucleares e nos materiais radioativos."},{"id":"n11-12","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas e energia","title":"Conceitos fundamentais da radioatividade","explanation":"Radioatividade é a emissão espontânea de radiação por núcleos instáveis. Alfa (partícula pesada, barrada por uma folha de papel), beta (elétron, barrada por alumínio) e gama (onda eletromagnética, exige chumbo ou concreto). É o núcleo se livrando do excesso de energia."},{"id":"n11-13","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas e energia","title":"Reações de fissão e fusão nuclear","explanation":"Fissão é a quebra de um núcleo pesado, como o urânio, em núcleos menores, liberando energia: é o que acontece nas usinas nucleares. Fusão é a junção de núcleos leves, como o hidrogênio, formando um núcleo mais pesado: é o que acontece no Sol. A fusão libera ainda mais energia."},{"id":"n11-14","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformações químicas e energia","title":"Desintegração radioativa e radioisótopos","explanation":"Meia-vida é o tempo para metade dos núcleos radioativos de uma amostra se desintegrar. Depois de duas meias-vidas, sobra um quarto. Radioisótopos são usados na medicina (exames e tratamentos), na datação por carbono-14 e na agricultura. Meia-vida é muito cobrada no Enem."},{"id":"n12-0","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Dinâmica das transformações químicas","title":"Transformações químicas e velocidade","explanation":"As reações têm velocidades diferentes: a explosão de fogos é instantânea, e a ferrugem leva meses. A cinética química estuda essa rapidez e o que a altera. Saber isso ajuda a conservar alimentos e a acelerar processos industriais."},{"id":"n12-1","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Dinâmica das transformações químicas","title":"Velocidade de reação","explanation":"Velocidade de reação é quanto de reagente é consumido, ou de produto é formado, por unidade de tempo. Em muitas reações, ela é maior no início, quando há mais reagente, e diminui com o tempo. É como uma pista de dança: lotada, há muitos esbarrões (colisões); conforme as pessoas vão embora, eles ficam raros."},{"id":"n12-2","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Dinâmica das transformações químicas","title":"Energia de ativação","explanation":"Energia de ativação é a energia mínima que os reagentes precisam receber para a reação começar. É como empurrar um carro morro acima antes de ele descer sozinho: o fósforo precisa de atrito para acender. Quanto menor essa energia, mais rápida é a reação."},{"id":"n12-3","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Dinâmica das transformações químicas","title":"Fatores que alteram a velocidade de reação: concentração, pressão, temperatura e catalisador","explanation":"Mais concentração e mais pressão (nos gases) significam mais choques entre partículas. Mais temperatura significa choques mais fortes e frequentes. Mais superfície de contato (o comprimido em pó) também acelera. O catalisador diminui a energia de ativação, sem ser consumido. Geladeira conserva alimentos porque desacelera as reações."},{"id":"n13-0","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformação Química e Equilíbrio","title":"Caracterização do sistema em equilíbrio","explanation":"Algumas reações são reversíveis: os produtos voltam a formar reagentes. Equilíbrio químico é quando as duas velocidades ficam iguais e as concentrações param de mudar. Parece parado, mas é dinâmico: como uma escada rolante subindo e alguém descendo no mesmo ritmo."},{"id":"n13-1","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformação Química e Equilíbrio","title":"Constante de equilíbrio","explanation":"A constante de equilíbrio (K) é a razão entre as concentrações dos produtos e as dos reagentes, no equilíbrio, elevadas aos coeficientes da equação. K grande significa que o equilíbrio favorece os produtos; K pequeno, os reagentes. Ela muda só com a temperatura."},{"id":"n13-2","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformação Química e Equilíbrio","title":"Produto iônico da água, equilíbrio ácido-base e pH","explanation":"A água se ioniza um pouquinho em H⁺ e OH⁻ (Kw = 10⁻¹⁴ a 25 °C). O pH mede a acidez: abaixo de 7 é ácido, 7 é neutro e acima de 7 é básico. Cada unidade de pH vale 10 vezes: pH 3 é 10 vezes mais ácido que pH 4. Limão tem pH perto de 2; sabão, perto de 10."},{"id":"n13-3","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformação Química e Equilíbrio","title":"Solubilidade dos sais e hidrólise","explanation":"Solubilidade indica quanto sal se dissolve na água; sais pouco solúveis estabelecem equilíbrio entre o sólido e os íons dissolvidos. Hidrólise é a reação de íons do sal com a água, podendo tornar a solução ácida ou básica. Sal de ácido forte e base fraca tende a formar meio ácido; o bicarbonato deixa a água levemente básica."},{"id":"n13-4","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformação Química e Equilíbrio","title":"Fatores que alteram o sistema em equilíbrio","explanation":"Pelo princípio de Le Chatelier, quando se perturba um equilíbrio, ele se desloca para diminuir a perturbação. Aumentar a concentração de um reagente favorece os produtos; aquecer favorece o sentido endotérmico; aumentar a pressão favorece o lado com menos moléculas de gás. Só a temperatura muda o valor da constante K. O catalisador acelera a chegada ao equilíbrio, mas não o desloca."},{"id":"n13-5","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Transformação Química e Equilíbrio","title":"Aplicação da velocidade e do equilíbrio químico no cotidiano","explanation":"O equilíbrio e a velocidade explicam o refrigerante que perde gás quando aberto, o sangue que mantém o pH estável, a produção industrial de amônia e a conservação de alimentos. O Enem gosta de pedir que você aplique Le Chatelier a uma situação do dia a dia."},{"id":"n14-0","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Compostos de Carbono","title":"Características gerais dos compostos orgânicos","explanation":"Compostos orgânicos têm carbono formando cadeias, quase sempre com hidrogênio. O carbono faz 4 ligações e pode formar cadeias longas, ramificadas e anéis, o que gera milhões de compostos. Estão nos alimentos, nos combustíveis, nos remédios e nos plásticos."},{"id":"n14-1","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Compostos de Carbono","title":"Principais funções orgânicas","explanation":"Função orgânica é um conjunto de compostos que apresenta o mesmo grupo funcional, responsável por características semelhantes: álcool (hidroxila –OH ligada a carbono saturado), ácido carboxílico (–COOH), éster, aldeído, cetona e amina. É como uma família: o sobrenome indica características em comum."},{"id":"n14-2","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Compostos de Carbono","title":"Estrutura e propriedades de Hidrocarbonetos","explanation":"Hidrocarbonetos têm apenas carbono e hidrogênio. São apolares, não se dissolvem em água e queimam bem: gás de cozinha, gasolina e diesel. Alcanos têm só ligações simples; alcenos, dupla; alcinos, tripla. Quanto maior a cadeia, maior o ponto de ebulição."},{"id":"n14-3","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Compostos de Carbono","title":"Estrutura e propriedades de compostos orgânicos oxigenados","explanation":"Compostos orgânicos oxigenados possuem átomos de oxigênio, geralmente em grupos funcionais: álcoois (etanol), aldeídos (formaldeído, presente no formol), cetonas (acetona), ácidos carboxílicos (ácido acético do vinagre) e ésteres (aromas de frutas). Esses grupos alteram a polaridade, a solubilidade, o cheiro e os usos das moléculas. No Enem, reconhecer o grupo funcional ajuda a identificar propriedades."},{"id":"n14-4","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Compostos de Carbono","title":"Fermentação","explanation":"Fermentação é a quebra de açúcares por microrganismos, como leveduras e bactérias, sem oxigênio (ou com pouco). A fermentação alcoólica produz etanol e gás carbônico: é o que faz o pão crescer e a cana virar álcool combustível. A fermentação lática faz o iogurte."},{"id":"n14-5","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Compostos de Carbono","title":"Estrutura e propriedades de compostos orgânicos nitrogenados","explanation":"Compostos nitrogenados têm nitrogênio no grupo funcional: aminas (cheiro de peixe), amidas e aminoácidos, que formam as proteínas. Muitos remédios e corantes também são nitrogenados. A ureia, eliminada na urina, é uma amida."},{"id":"n14-6","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Compostos de Carbono","title":"Macromoléculas naturais e sintéticas","explanation":"Macromoléculas são moléculas gigantes formadas pela repetição de unidades menores. As naturais incluem proteínas, amido, celulose e DNA; as sintéticas, plásticos e fibras como o náilon. É como um colar feito de muitas contas iguais ou parecidas."},{"id":"n14-7","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Compostos de Carbono","title":"Noções básicas sobre polímeros","explanation":"Polímero é uma molécula enorme formada pela união de muitas unidades pequenas, os monômeros. Polimerização por adição junta monômeros com ligação dupla, como no polietileno; por condensação, libera uma molécula pequena, como água, a cada união, como no náilon. Plástico é polímero."},{"id":"n14-8","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Compostos de Carbono","title":"Amido, glicogênio e celulose","explanation":"Amido (reserva de energia das plantas, na batata e no arroz), glicogênio (reserva dos animais, no fígado e nos músculos) e celulose (estrutura das plantas, nas fibras e no papel) são polímeros da glicose. Diferem no jeito de ligar as glicoses, e por isso digerimos amido, mas não celulose."},{"id":"n14-9","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Compostos de Carbono","title":"Borracha natural e sintética","explanation":"A borracha natural vem do látex da seringueira (poli-isopreno). Ela fica melhor com a vulcanização: a adição de enxofre liga as cadeias e a deixa mais resistente e elástica, como nos pneus. A borracha sintética é produzida a partir do petróleo."},{"id":"n14-10","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Compostos de Carbono","title":"Polietileno, poliestireno, PVC, Teflon, náilon","explanation":"Polietileno: sacolas e garrafas. Poliestireno: copos descartáveis e isopor. PVC: canos e tubos. Teflon: antiaderente de panelas. Náilon: tecidos e cordas. São plásticos com propriedades diferentes, mas quase todos vêm do petróleo e demoram muito para se decompor."},{"id":"n14-11","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Compostos de Carbono","title":"Óleos e gorduras, sabões e detergentes sintéticos","explanation":"Óleos e gorduras são principalmente ésteres de glicerol e ácidos graxos. À temperatura ambiente, óleos são líquidos e gorduras, sólidas; ambos podem ter origem animal ou vegetal. O sabão resulta da reação desses materiais com base forte. Sabões e detergentes têm uma parte que interage com água e outra com gordura, ajudando a remover a sujeira."},{"id":"n14-12","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Compostos de Carbono","title":"Proteínas e enzimas","explanation":"Proteínas são polímeros de aminoácidos; a sequência e o formato definem a função. Enzimas são proteínas que funcionam como catalisadores biológicos e aceleram as reações do corpo. Calor ou pH errado deformam a proteína (desnaturação), como a clara do ovo que fica branca ao cozinhar."},{"id":"n15-0","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Relações da Química com as tecnologias, a sociedade e o meio ambiente","title":"Química no cotidiano","explanation":"A química está em tudo: no sabão, na comida, nos remédios, nos cosméticos, nas roupas, nos combustíveis e na limpeza. Entender as reações ajuda a usar produtos com segurança, como nunca misturar água sanitária com produtos à base de amônia. O Enem adora situações do dia a dia."},{"id":"n15-1","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Relações da Química com as tecnologias, a sociedade e o meio ambiente","title":"Química na agricultura e na saúde","explanation":"Na agricultura, a química produz fertilizantes, que repõem nutrientes, e agrotóxicos, que combatem pragas, mas que podem contaminar o ambiente e as pessoas. Na saúde, produz remédios, vacinas, desinfetantes e anestésicos. O Enem cobra os benefícios e os riscos."},{"id":"n15-2","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Relações da Química com as tecnologias, a sociedade e o meio ambiente","title":"Química nos alimentos","explanation":"Alimentos são feitos de carboidratos, proteínas, gorduras, vitaminas e minerais. A química também está em conservantes, corantes, no cozimento e na fermentação. Rótulos, aditivos e a conservação em geladeira ou com sal são temas frequentes."},{"id":"n15-3","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Relações da Química com as tecnologias, a sociedade e o meio ambiente","title":"Química e ambiente","explanation":"A química causa problemas ambientais, como poluição e resíduos tóxicos, mas também cria soluções, como tratamento de água, reciclagem e combustíveis mais limpos. A química verde busca processos que geram menos resíduos e usam menos substâncias perigosas."},{"id":"n15-4","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Relações da Química com as tecnologias, a sociedade e o meio ambiente","title":"Aspectos científico-tecnológicos, socioeconômicos e ambientais associados à obtenção ou produção de substâncias químicas","explanation":"Produzir uma substância envolve ciência (a reação), tecnologia (o processo industrial), economia (custo e empregos) e ambiente (resíduos e energia gasta). O Enem pede para pesar vantagens e desvantagens, como no caso do etanol ou da mineração."},{"id":"n15-5","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Relações da Química com as tecnologias, a sociedade e o meio ambiente","title":"Indústria química: obtenção e utilização do cloro, hidróxido de sódio, ácido sulfúrico, amônia e ácido nítrico","explanation":"Na eletrólise da salmoura, o processo cloro-álcali produz cloro e hidróxido de sódio, como uma fábrica que separa materiais. O cloro desinfeta a água; o hidróxido de sódio é usado em sabão e papel. O ácido sulfúrico é um dos produtos químicos mais fabricados, usado em fertilizantes e baterias. Amônia e ácido nítrico ajudam a fabricar fertilizantes e explosivos."},{"id":"n15-6","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Relações da Química com as tecnologias, a sociedade e o meio ambiente","title":"Mineração e metalurgia","explanation":"A mineração extrai minérios do solo, e a metalurgia transforma o minério em metal, geralmente por redução: o ferro sai da hematita no alto-forno, com carvão. O processo gasta muita energia e gera impactos, como desmatamento e barragens de rejeitos."},{"id":"n15-7","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Relações da Química com as tecnologias, a sociedade e o meio ambiente","title":"Poluição e tratamento de água","explanation":"A água é poluída por esgoto, lixo, agrotóxicos e metais pesados. O tratamento tem etapas: coagulação e floculação (juntar a sujeira), decantação, filtração, desinfecção com cloro e fluoretação. O esgoto também precisa ser tratado antes de voltar aos rios."},{"id":"n15-8","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Relações da Química com as tecnologias, a sociedade e o meio ambiente","title":"Poluição atmosférica","explanation":"A poluição do ar vem principalmente de veículos, indústrias e queimadas: monóxido de carbono, óxidos de enxofre e de nitrogênio e material particulado. Isso causa doenças respiratórias, chuva ácida e smog. Filtros, catalisadores nos carros e transporte público ajudam a reduzir."},{"id":"n15-9","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Relações da Química com as tecnologias, a sociedade e o meio ambiente","title":"Contaminação e proteção do ambiente","explanation":"Contaminação é a presença de substâncias nocivas no solo, na água ou no ar, como metais pesados, petróleo e lixo eletrônico. Protegemos o ambiente com coleta seletiva, descarte correto de pilhas e óleo, tratamento de resíduos e legislação."},{"id":"n16-0","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Energias químicas no cotidiano","title":"Petróleo, gás natural e carvão","explanation":"Petróleo, gás natural e carvão mineral são combustíveis fósseis: vêm de restos de seres vivos soterrados há milhões de anos. Liberam muita energia ao queimar, mas não são renováveis e emitem CO₂. O petróleo é separado em gasolina, diesel e outros por destilação fracionada."},{"id":"n16-1","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Energias químicas no cotidiano","title":"Madeira e hulha","explanation":"A madeira (lenha) foi o primeiro combustível da humanidade e ainda é usada em fornos e fogões. A hulha é um tipo de carvão mineral, rico em carbono, usado na siderurgia. A lenha pode ser renovável se houver reflorestamento; a hulha é fóssil."},{"id":"n16-2","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Energias químicas no cotidiano","title":"Biomassa","explanation":"Biomassa é matéria orgânica de origem biológica, como bagaço de cana, lenha, restos de colheita e esterco, que pode produzir energia. Como numa fogueira, sua queima libera CO₂. Ela é renovável quando a matéria-prima é reposta em prazo compatível, mas ainda pode causar impactos ambientais. No Brasil, o bagaço de cana é muito usado nas usinas."},{"id":"n16-3","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Energias químicas no cotidiano","title":"Biocombustíveis","explanation":"Biocombustíveis são combustíveis feitos de fontes renováveis: etanol da cana e biodiesel de óleos vegetais. Emitem menos gases do efeito estufa no ciclo total, mas podem disputar terras com alimentos e causar desmatamento. O Brasil é referência no etanol."},{"id":"n16-4","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Energias químicas no cotidiano","title":"Impactos ambientais de combustíveis fósseis","explanation":"Queimar combustíveis fósseis libera CO₂ (aquecimento global), óxidos de enxofre e de nitrogênio (chuva ácida) e fuligem (doenças respiratórias). A extração também gera vazamentos de petróleo e destruição de ecossistemas. Por isso se busca a transição energética."},{"id":"n16-5","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Energias químicas no cotidiano","title":"Energia nuclear","explanation":"Numa usina nuclear como Angra, a fissão do urânio libera calor, que aquece a água de outro circuito; o vapor gira a turbina e gera eletricidade. Produz muita energia com pouco combustível e emite pouco CO₂ durante a operação. Em troca, exige segurança rigorosa e gera lixo radioativo, que continua perigoso por muito tempo."},{"id":"n16-6","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Energias químicas no cotidiano","title":"Lixo atômico","explanation":"Lixo atômico é o resíduo radioativo das usinas e dos hospitais. Pode continuar perigoso por milhares de anos e precisa ficar guardado isolado, em locais blindados. O acidente com o césio-137 em Goiânia (1987) mostra o risco do descarte errado."},{"id":"n16-7","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Química","topic":"Energias químicas no cotidiano","title":"Vantagens e desvantagens do uso de energia nuclear","explanation":"Vantagens: muita energia, pouco espaço, quase sem gases do efeito estufa e funcionamento independente do clima. Desvantagens: lixo radioativo, risco de acidentes (Chernobyl, Fukushima), custo alto e uso militar. O Enem pede para pesar os dois lados."},{"id":"n17-0","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Moléculas, células e tecidos","title":"Estrutura e fisiologia celular: membrana, citoplasma e núcleo","explanation":"Nas células eucarióticas, a membrana controla seletivamente o que entra e sai, como uma portaria; o citoplasma é o espaço onde ficam o citosol e muitas organelas, que realizam funções; e o núcleo abriga o DNA e coordena parte das atividades celulares. É como uma fábrica organizada. Bactérias não têm núcleo delimitado por membrana."},{"id":"n17-1","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Moléculas, células e tecidos","title":"Divisão celular","explanation":"Células se dividem para crescer, regenerar e, nos seres unicelulares, reproduzir. Na mitose, uma célula gera duas iguais, com o mesmo número de cromossomos: é o que fecha um corte na pele. Na meiose, o número de cromossomos cai pela metade e formam-se quatro células; na formação dos espermatozoides, as quatro viram gametas, mas na do óvulo só uma é funcional."},{"id":"n17-2","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Moléculas, células e tecidos","title":"Aspectos bioquímicos das estruturas celulares","explanation":"As células são feitas de água, sais minerais, carboidratos (energia), lipídios (membranas e reserva), proteínas (estrutura e enzimas) e ácidos nucleicos (DNA e RNA). Cada molécula tem uma função, como os tijolos, o cimento e a fiação de uma casa."},{"id":"n17-3","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Moléculas, células e tecidos","title":"Aspectos gerais do metabolismo celular","explanation":"Metabolismo é o conjunto de todas as reações químicas da célula. Anabolismo constrói moléculas e gasta energia; catabolismo quebra moléculas e libera energia. As enzimas controlam essas reações. É como uma cozinha que, ao mesmo tempo, prepara pratos e lava a louça."},{"id":"n17-4","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Moléculas, células e tecidos","title":"Metabolismo energético: fotossíntese e respiração","explanation":"Fotossíntese: plantas e algas usam luz, água e CO₂ para produzir glicose e liberar O₂, principalmente nos cloroplastos. Na respiração celular aeróbia, a glicose é degradada com O₂, liberando CO₂, água e ATP; em células eucarióticas, suas etapas finais ocorrem nas mitocôndrias. É como recarregar e usar uma bateria, não um simples inverso."},{"id":"n17-5","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Moléculas, células e tecidos","title":"Codificação da informação genética","explanation":"O DNA guarda a informação genética com quatro bases: A, T, C e G. Na produção de proteínas, o RNA mensageiro usa A, U, C e G; suas bases são lidas em trios, chamados códons, que indicam aminoácidos ou o fim da tradução. É como uma receita escrita com quatro letras e sinais de parada."},{"id":"n17-6","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Moléculas, células e tecidos","title":"Síntese proteica","explanation":"Para fazer uma proteína, o DNA é copiado em RNA mensageiro (transcrição, no núcleo). Depois, nos ribossomos, o RNA é lido e os aminoácidos são enfileirados na ordem certa (tradução). É como copiar uma receita do livro e levar a cópia para a cozinha."},{"id":"n17-7","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Moléculas, células e tecidos","title":"Diferenciação celular","explanation":"Todas as células do corpo têm o mesmo DNA, mas cada uma usa só uma parte dele: um neurônio liga genes diferentes dos de uma célula do músculo. Isso é a diferenciação. É como uma orquestra com a mesma partitura, em que cada músico toca só a sua parte."},{"id":"n17-8","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Moléculas, células e tecidos","title":"Principais tecidos animais e vegetais","explanation":"Tecidos são grupos de células com a mesma função. Nos animais: epitelial (reveste), conjuntivo (sustenta e liga, como osso e sangue), muscular (movimento) e nervoso (comunicação). Nas plantas: meristemas (crescimento), revestimento, condução (xilema e floema) e sustentação."},{"id":"n17-9","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Moléculas, células e tecidos","title":"Origem e evolução das células","explanation":"As primeiras células eram simples, sem núcleo (procariontes). As células com núcleo (eucariontes) surgiram depois, e a teoria endossimbiótica diz que mitocôndrias e cloroplastos eram bactérias que passaram a viver dentro de outras células. Uma parceria que deu muito certo."},{"id":"n17-10","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Moléculas, células e tecidos","title":"Noções sobre células-tronco, clonagem e tecnologia do DNA recombinante","explanation":"Células-tronco podem virar vários tipos de célula e prometem tratar doenças. Clonagem produz um ser geneticamente igual a outro, como a ovelha Dolly. DNA recombinante é juntar genes de espécies diferentes, como bactérias que produzem insulina humana."},{"id":"n17-11","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Moléculas, células e tecidos","title":"Aplicações de biotecnologia na produção de alimentos, fármacos e componentes biológicos","explanation":"A biotecnologia usa seres vivos para produzir coisas úteis: transgênicos resistentes a pragas, insulina e vacinas feitas por microrganismos, fermentação de pães e queijos e enzimas para a indústria. O Enem cobra os benefícios e os riscos, como o impacto ambiental e a rotulagem."},{"id":"n17-12","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Moléculas, células e tecidos","title":"Aplicações de tecnologias relacionadas ao DNA a investigações científicas, determinação da paternidade, investigação criminal e identificação de indivíduos","explanation":"Um perfil de DNA funciona como uma impressão digital genética, mas não é absolutamente único: gêmeos idênticos têm DNA praticamente igual. Comparando marcadores do DNA, é possível investigar paternidade (a criança recebe cerca de metade do DNA nuclear de cada progenitor), relacionar amostras, como sangue ou cabelo com raiz, a pessoas e identificar vítimas. É o conhecido teste de DNA."},{"id":"n17-13","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Moléculas, células e tecidos","title":"Aspectos éticos relacionados ao desenvolvimento biotecnológico","explanation":"A biotecnologia levanta dilemas: é certo clonar animais? Editar genes de embriões? Quem é dono de um gene? Patentes podem limitar o acesso a remédios. O Enem pede argumentos dos dois lados e o papel das leis e dos comitês de ética."},{"id":"n17-14","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Moléculas, células e tecidos","title":"Biotecnologia e sustentabilidade","explanation":"A biotecnologia pode ajudar a sustentabilidade: bactérias que limpam vazamentos de petróleo (biorremediação), plantas que precisam de menos agrotóxico, biocombustíveis e plásticos biodegradáveis. Mas precisa de controle para não criar novos problemas ambientais."},{"id":"n18-0","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Hereditariedade e diversidade da vida","title":"Princípios básicos que regem a transmissão de características hereditárias","explanation":"Em organismos diploides, geralmente herdamos um alelo de cada progenitor. Na dominância completa, a característica dominante aparece mesmo com um alelo recessivo; a recessiva aparece quando há duas cópias recessivas. É como uma dupla de cartas: a carta dominante define o resultado, e a recessiva só define quando aparece nas duas."},{"id":"n18-1","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Hereditariedade e diversidade da vida","title":"Concepções pré-mendelianas sobre a hereditariedade","explanation":"Antes de Mendel, achava-se que as características dos pais se misturavam como tintas (herança por mistura), ou que havia um homenzinho pronto dentro do espermatozoide (pré-formismo). Mendel mostrou que a herança vem em unidades separadas, os genes."},{"id":"n18-2","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Hereditariedade e diversidade da vida","title":"Aspectos genéticos do funcionamento do corpo humano","explanation":"Genes controlam proteínas que fazem o corpo funcionar: a cor dos olhos, o tipo sanguíneo, as enzimas e algumas doenças, como a anemia falciforme e o daltonismo. Muitas características dependem de vários genes e do ambiente juntos, como a altura."},{"id":"n18-3","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Hereditariedade e diversidade da vida","title":"Antígenos e anticorpos","explanation":"Antígeno é uma molécula que o corpo reconhece como estranha, como as de um vírus. Anticorpo é a proteína de defesa que se encaixa nesse antígeno e ajuda a destruí-lo, como uma chave na fechadura. As vacinas ensinam o corpo a produzir anticorpos sem ficar doente."},{"id":"n18-4","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Hereditariedade e diversidade da vida","title":"Grupos sanguíneos, transplantes e doenças autoimunes","explanation":"Na transfusão de hemácias, é preciso verificar a compatibilidade sanguínea: pelos sistemas ABO e Rh, O negativo é considerado doador universal e AB positivo, receptor universal, mas há outros antígenos. Nos transplantes, avaliam-se também proteínas como HLA. Nas doenças autoimunes, a defesa ataca tecidos próprios, como um alarme que confunde moradores com invasores."},{"id":"n18-5","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Hereditariedade e diversidade da vida","title":"Neoplasias e a influência de fatores ambientais","explanation":"Neoplasia (tumor) é o crescimento descontrolado de células, que pode ser benigno ou maligno (câncer). Fatores ambientais aumentam o risco: cigarro, radiação solar, álcool, alguns vírus e substâncias químicas. Prevenção e diagnóstico precoce salvam vidas."},{"id":"n18-6","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Hereditariedade e diversidade da vida","title":"Mutações gênicas e cromossômicas","explanation":"Mutação é uma mudança no DNA. Gênica: muda uma ou poucas \"letras\" de um gene, como na anemia falciforme. Cromossômica: muda o número ou a estrutura dos cromossomos, como na síndrome de Down (três cópias do cromossomo 21). Mutações também geram a variedade dos seres vivos."},{"id":"n18-7","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Hereditariedade e diversidade da vida","title":"Aconselhamento genético","explanation":"Aconselhamento genético é a orientação dada a famílias sobre o risco de terem filhos com doenças hereditárias, com base na história familiar e em exames. Não proíbe nada: informa para que as pessoas decidam com consciência."},{"id":"n18-8","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Hereditariedade e diversidade da vida","title":"Fundamentos genéticos da evolução","explanation":"A evolução depende da variação genética: mutações e a mistura de genes na reprodução sexuada criam indivíduos diferentes. A seleção natural favorece os mais adaptados, que deixam mais descendentes. Sem diferenças entre os indivíduos, não haveria evolução."},{"id":"n18-9","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Hereditariedade e diversidade da vida","title":"Aspectos genéticos da formação e manutenção da diversidade biológica","explanation":"A diversidade biológica envolve genes, espécies e ecossistemas. Mutações e recombinação geram novas combinações; fluxo gênico pode introduzir variantes, enquanto seleção natural e deriva genética mudam sua frequência. Se populações ficam isoladas por muitas gerações, diferenças podem se acumular e originar novas espécies. É como variar cartas de um baralho e, depois, separar os baralhos."},{"id":"n19-0","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Identidade dos seres vivos","title":"Níveis de organização dos seres vivos","explanation":"A vida se organiza em níveis: átomo, molécula, célula, tecido, órgão, sistema, organismo, população, comunidade, ecossistema e biosfera. Cada nível tem propriedades que o anterior não tinha. É como letras que formam palavras, frases, capítulos e livros."},{"id":"n19-1","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Identidade dos seres vivos","title":"Vírus, procariontes e eucariontes","explanation":"Vírus não têm célula e só se reproduzem dentro de outras células. Procariontes (bactérias) são células sem núcleo definido. Eucariontes (fungos, plantas, animais e protozoários) têm núcleo e organelas. Por isso antibiótico funciona contra bactéria, mas não contra vírus."},{"id":"n19-2","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Identidade dos seres vivos","title":"Autótrofos e heterótrofos","explanation":"Autótrofos produzem matéria orgânica a partir de substâncias inorgânicas, geralmente pela fotossíntese, como plantas e algas. Heterótrofos obtêm matéria orgânica do ambiente, alimentando-se de outros seres ou de seus restos, como animais e fungos. É como cozinhar com ingredientes básicos ou buscar alimento pronto."},{"id":"n19-3","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Identidade dos seres vivos","title":"Seres unicelulares e pluricelulares","explanation":"Unicelulares são formados por uma só célula, que faz tudo, como bactérias e amebas. Pluricelulares têm muitas células, com divisão de tarefas, como plantas e animais. É a diferença entre uma pessoa que faz tudo sozinha e uma empresa com vários setores."},{"id":"n19-4","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Identidade dos seres vivos","title":"Sistemática e as grandes linhas da evolução dos seres vivos","explanation":"Sistemática classifica os seres vivos conforme o parentesco evolutivo. Cladogramas são como árvores genealógicas: representam hipóteses de ancestralidade comum e mostram grupos aparentados, não necessariamente quem descendeu diretamente de quem. A classificação inclui domínio, reino, filo, classe, ordem, família, gênero e espécie. Em Homo sapiens, Homo começa com maiúscula e sapiens, com minúscula."},{"id":"n19-5","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Identidade dos seres vivos","title":"Tipos de ciclo de vida","explanation":"Os ciclos de vida variam. Em humanos, a fase multicelular é diploide (células com cromossomos em pares), mas os gametas são haploides. Em plantas como musgos e samambaias, há alternância de gerações: o gametófito produz gametas, e o esporófito produz esporos. É como um revezamento entre duas equipes, cada uma com uma função."},{"id":"n19-6","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Identidade dos seres vivos","title":"Evolução e padrões anatômicos e fisiológicos observados nos seres vivos","explanation":"Seres com parentesco próximo têm estruturas parecidas: o braço humano, a asa do morcego e a nadadeira da baleia têm os mesmos ossos (órgãos homólogos). Já a asa da ave e a do inseto têm a mesma função, mas origens diferentes (órgãos análogos). A anatomia conta a história da evolução."},{"id":"n19-7","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Identidade dos seres vivos","title":"Funções vitais dos seres vivos e sua relação com a adaptação desses organismos a diferentes ambientes","explanation":"Todos os seres precisam se nutrir, respirar, excretar e se reproduzir, e cada um faz isso de um jeito adaptado ao ambiente. O cacto guarda água; o peixe usa brânquias; o camelo economiza água. Adaptação é a combinação entre a função vital e o lugar onde se vive."},{"id":"n19-8","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Identidade dos seres vivos","title":"Embriologia, anatomia e fisiologia humana","explanation":"Embriologia estuda o desenvolvimento do ser desde a fecundação. Anatomia estuda as estruturas do corpo, e fisiologia, como elas funcionam: digestão, respiração, circulação, excreção, sistema nervoso e hormônios. O Enem gosta de situações do corpo no dia a dia, como o exercício e a alimentação."},{"id":"n19-9","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Identidade dos seres vivos","title":"Evolução humana","explanation":"Os humanos evoluíram na África, a partir de ancestrais comuns com os outros primatas, e não \"do macaco\" atual. Houve várias espécies de hominídeos, como o Australopithecus e o Homo erectus, até o Homo sapiens, que se espalhou pelo mundo. Andar em pé e o cérebro maior foram marcos."},{"id":"n19-10","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Identidade dos seres vivos","title":"Biotecnologia e sistemática","explanation":"A biotecnologia ajuda a classificar os seres vivos: comparando o DNA, os cientistas descobrem parentescos que a aparência escondia. Algumas espécies parecidas são distantes, e outras diferentes são próximas. O \"código de barras\" de DNA identifica espécies rapidamente."},{"id":"n20-0","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Ecologia e ciências ambientais","title":"Ecossistemas","explanation":"Ecossistema reúne os seres vivos de um lugar e o ambiente físico com que interagem, como uma lagoa, floresta ou aquário. A matéria circula e a energia flui entre os componentes. Alterar uma parte pode afetar o conjunto, como retirar uma peça de um jogo de dominó."},{"id":"n20-1","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Ecologia e ciências ambientais","title":"Fatores bióticos e abióticos","explanation":"Fatores bióticos são os seres vivos (plantas, animais, fungos, bactérias). Abióticos são os elementos não vivos: luz, água, temperatura, solo e ar. Os dois se influenciam: a temperatura define quais plantas crescem, e as plantas mudam a umidade do ar."},{"id":"n20-2","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Ecologia e ciências ambientais","title":"Habitat e nicho ecológico","explanation":"Habitat é o \"endereço\" do ser vivo, onde ele vive. Nicho ecológico é a \"profissão\": o que come, quando age, como interage. Duas espécies podem morar no mesmo lugar, mas se tiverem o mesmo nicho vão competir até uma sair perdendo."},{"id":"n20-3","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Ecologia e ciências ambientais","title":"Comunidade biológica: teia alimentar, sucessão e comunidade clímax","explanation":"Teia alimentar mostra quem come quem: produtores, consumidores e decompositores, com muitas ligações. Sucessão ecológica é a mudança gradual de uma comunidade, como num terreno abandonado que vira mata. A comunidade clímax é o estágio final, mais estável."},{"id":"n20-4","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Ecologia e ciências ambientais","title":"Dinâmica de populações","explanation":"Uma população aumenta com nascimentos e imigração e diminui com mortes e emigração. Esse crescimento não é infinito: alimento, espaço, predadores e doenças podem limitá-lo. A capacidade de suporte é o maior tamanho que o ambiente consegue manter, como o número de peixes que um lago sustenta. O Enem cobra a leitura de gráficos populacionais."},{"id":"n20-5","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Ecologia e ciências ambientais","title":"Interações entre os seres vivos","explanation":"As relações podem ser harmônicas (ninguém sai prejudicado), como o mutualismo da abelha com a flor e o comensalismo, ou desarmônicas (alguém é prejudicado), como a predação, o parasitismo e a competição. É como a convivência entre vizinhos: há parcerias e há conflitos."},{"id":"n20-6","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Ecologia e ciências ambientais","title":"Ciclos biogeoquímicos","explanation":"Os elementos químicos circulam entre os seres vivos e o ambiente: ciclo da água, do carbono (fotossíntese e respiração), do nitrogênio (bactérias fixadoras) e do oxigênio. A matéria é reciclada. O Enem liga esses ciclos ao aquecimento global e aos fertilizantes."},{"id":"n20-7","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Ecologia e ciências ambientais","title":"Fluxo de energia no ecossistema","explanation":"A energia entra pelo Sol, os produtores a captam, e ela passa para os consumidores. Em cada nível, a maior parte se perde como calor, só cerca de 10% passa adiante. Por isso a energia flui em um só sentido e as cadeias alimentares são curtas. Comer vegetais é mais eficiente que comer carne."},{"id":"n20-8","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Ecologia e ciências ambientais","title":"Biogeografia","explanation":"Biogeografia estuda por que cada espécie vive onde vive: clima, relevo, barreiras como mares e montanhas, e a história dos continentes. Espécies endêmicas só existem num lugar, como o mico-leão-dourado na Mata Atlântica. A geografia molda a vida."},{"id":"n20-9","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Ecologia e ciências ambientais","title":"Biomas brasileiros","explanation":"O Brasil tem seis biomas terrestres: Amazônia, Cerrado, Caatinga, Mata Atlântica, Pampa e Pantanal. Cada um tem paisagens e seres vivos característicos. Pense no Pantanal: é o ritmo entre cheias e secas que ajuda a explicar sua biodiversidade. No Enem, ligue clima, vegetação, água e pressões humanas."},{"id":"n20-10","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Ecologia e ciências ambientais","title":"Exploração e uso de recursos naturais","explanation":"Usamos água, solo, florestas, animais e minérios para viver e produzir. Água, solo, florestas e animais podem se renovar, mas em ritmos diferentes; minérios são recursos não renováveis em escala humana. O problema surge quando retiramos algo mais rápido do que ele se recupera, como gastar mais dinheiro do que entra. O Enem aborda uso sustentável, reciclagem e economia."},{"id":"n20-11","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Ecologia e ciências ambientais","title":"Problemas ambientais: mudanças climáticas, efeito estufa, desmatamento, erosão, poluição da água, do solo e do ar","explanation":"Os grandes problemas ambientais são as mudanças climáticas (ligadas ao aumento do efeito estufa), o desmatamento, a erosão (solo sem vegetação levado pela chuva) e a poluição da água, do solo e do ar. Quase todos têm causa humana e se ligam uns aos outros."},{"id":"n20-12","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Ecologia e ciências ambientais","title":"Conservação e recuperação de ecossistemas","explanation":"Conservar é proteger o que ainda existe; recuperar é restaurar o que foi destruído, com reflorestamento de espécies nativas, recuperação de nascentes e matas ciliares. É mais fácil e barato conservar do que recuperar."},{"id":"n20-13","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Ecologia e ciências ambientais","title":"Conservação da biodiversidade","explanation":"Biodiversidade é a variedade de espécies, de genes e de ecossistemas. Ela é conservada com unidades de conservação, combate ao tráfico de animais, bancos de sementes e corredores ecológicos. Perder espécies é como tirar peças de um motor: pode parar de funcionar."},{"id":"n20-14","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Ecologia e ciências ambientais","title":"Tecnologias ambientais","explanation":"Tecnologias ambientais reduzem os impactos: estações de tratamento de esgoto, aterros sanitários com aproveitamento de biogás, energia solar e eólica, biorremediação e reúso de água. O Enem pede para escolher a tecnologia que resolve um problema descrito."},{"id":"n20-15","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Ecologia e ciências ambientais","title":"Noções de saneamento básico","explanation":"Saneamento básico é água tratada, coleta e tratamento de esgoto, coleta de lixo e drenagem das chuvas. Sem ele, se espalham doenças como diarreia, hepatite A, leptospirose e verminoses. É uma das formas mais baratas de promover saúde."},{"id":"n20-16","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Ecologia e ciências ambientais","title":"Noções de legislação ambiental: água, florestas, unidades de conservação, biodiversidade","explanation":"O Brasil tem leis ambientais importantes: a Política Nacional de Recursos Hídricos (Lei das Águas), o Código Florestal, o SNUC (que organiza as unidades de conservação) e a Lei de Crimes Ambientais. Elas definem o que pode e o que não pode ser feito com a natureza."},{"id":"n21-0","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Origem e evolução da vida","title":"Biologia como ciência: história, métodos, técnicas e experimentação","explanation":"A biologia é uma ciência porque testa as suas ideias com observação e experimentos controlados: grupo de controle, uma variável alterada por vez e repetição. Pasteur e Redi derrubaram a geração espontânea assim. O Enem pede para interpretar experimentos."},{"id":"n21-1","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Origem e evolução da vida","title":"Hipóteses sobre a origem do Universo, da Terra e dos seres vivos","explanation":"O modelo do Big Bang descreve um Universo inicialmente muito quente e denso, há cerca de 13,8 bilhões de anos; a Terra se formou há 4,6 bilhões. A vida pode ter surgido por evolução química, mas o caminho exato é desconhecido. Miller-Urey produziu moléculas orgânicas em laboratório, não vida: simulou peças, sem montar o quebra-cabeça. A panspermia é outra hipótese."},{"id":"n21-2","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Origem e evolução da vida","title":"Teorias de evolução","explanation":"Teorias da evolução explicam como as espécies mudam ao longo do tempo. As principais são o lamarckismo (que não se sustentou), o darwinismo (seleção natural) e a teoria sintética (darwinismo com genética). A evolução é sustentada por fósseis, anatomia comparada e DNA."},{"id":"n21-3","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Origem e evolução da vida","title":"Explicações pré-darwinistas para a modificação das espécies","explanation":"Antes de Darwin, o fixismo dizia que as espécies não mudam. Lamarck propôs que o uso e o desuso mudam os órgãos e que essas mudanças passam aos filhos, como a girafa que esticaria o pescoço. Hoje se sabe que características adquiridas em vida não são herdadas assim."},{"id":"n21-4","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Origem e evolução da vida","title":"Teoria evolutiva de Charles Darwin","explanation":"Darwin propôs a seleção natural: indivíduos de uma espécie são diferentes; os que têm características mais favoráveis ao ambiente sobrevivem e se reproduzem mais, passando essas características adiante. Com o tempo, a espécie muda. O ambiente \"seleciona\", não \"cria\" as características."},{"id":"n21-5","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Origem e evolução da vida","title":"Teoria sintética da evolução","explanation":"A teoria sintética junta Darwin com a genética: as variações vêm de mutações e da recombinação dos genes, e a seleção natural escolhe quais se espalham. Também considera a deriva genética e as migrações. É a explicação moderna da evolução."},{"id":"n21-6","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Origem e evolução da vida","title":"Seleção artificial e seu impacto sobre ambientes naturais e sobre populações humanas","explanation":"Na seleção artificial, pessoas escolhem quais indivíduos se reproduzem para obter características desejadas, como cães de certas raças, milho maior ou gado mais produtivo. Isso pode aumentar a produção de alimentos, mas diminuir a diversidade genética. Já o uso excessivo de antibióticos e agrotóxicos exerce pressão seletiva, favorecendo a sobrevivência de bactérias e pragas resistentes."},{"id":"n22-0","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Qualidade de vida das populações humanas","title":"Aspectos biológicos da pobreza e do desenvolvimento humano","explanation":"A pobreza afeta a biologia do corpo: falta de alimento adequado causa desnutrição e atraso no crescimento; falta de saneamento traz doenças; falta de acesso à saúde aumenta a mortalidade infantil. Desenvolvimento humano também é saúde biológica."},{"id":"n22-1","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Qualidade de vida das populações humanas","title":"Indicadores sociais, ambientais e econômicos. Índice de desenvolvimento humano","explanation":"Indicadores medem a qualidade de vida: expectativa de vida, mortalidade infantil, escolaridade, renda e acesso a saneamento. O IDH junta saúde, educação e renda numa nota de 0 a 1. Quanto mais perto de 1, melhor. O Enem pede leitura e comparação desses dados."},{"id":"n22-2","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Qualidade de vida das populações humanas","title":"Principais doenças que afetam a população brasileira: caracterização, prevenção e profilaxia","explanation":"Doenças importantes no Brasil incluem a dengue, a zika e a chikungunya (transmitidas pelo mosquito Aedes aegypti), a tuberculose, a hanseníase, a doença de Chagas e as doenças crônicas, como diabetes e hipertensão. Prevenção: saneamento, vacinação, combate a vetores e hábitos saudáveis."},{"id":"n22-3","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Qualidade de vida das populações humanas","title":"Noções de primeiros socorros","explanation":"Primeiros socorros são cuidados imediatos até a chegada de ajuda: ligue para o 192 (SAMU), não mova a vítima com suspeita de lesão na coluna, exceto se houver perigo ou for necessário iniciar a reanimação; faça pressão direta em sangramentos e compressões torácicas em caso de parada cardíaca. Funcionam como uma ponte: mantenha a calma e peça ajuda."},{"id":"n22-4","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Qualidade de vida das populações humanas","title":"Infecções Sexualmente Transmissíveis","explanation":"ISTs são infecções passadas principalmente por relações sexuais sem proteção: HIV, sífilis, HPV, gonorreia, hepatite B, entre outras. A prevenção inclui camisinha, vacinas (contra HPV e hepatite B) e testes regulares. Muitas não dão sintomas no início, por isso o teste é importante."},{"id":"n22-5","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Qualidade de vida das populações humanas","title":"Aspectos sociais da biologia: uso indevido de drogas, gravidez na adolescência, obesidade","explanation":"Drogas, inclusive álcool e cigarro, afetam o cérebro e podem causar dependência. A gravidez na adolescência traz riscos à saúde e muda os planos de vida. A obesidade aumenta o risco de diabetes e de doenças do coração. O Enem trata esses temas como questões de saúde pública, sem julgamento."},{"id":"n22-6","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Qualidade de vida das populações humanas","title":"Violência e segurança pública","explanation":"A violência também é tema de saúde: causa mortes, ferimentos e traumas psicológicos, especialmente entre jovens. A segurança pública envolve prevenção, educação, oportunidades e políticas sociais, não apenas polícia. O Enem cobra a leitura de dados e as causas sociais da violência."},{"id":"n22-7","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Qualidade de vida das populações humanas","title":"Exercícios físicos e vida saudável","explanation":"Movimentar-se regularmente ajuda coração, músculos, ossos, sono e humor. Caminhar rápido, pedalar ou dançar são exemplos. A OMS indica para adolescentes uma média de 60 minutos por dia de atividade moderada a vigorosa. Para adultos, a referência é de 150 a 300 minutos semanais de atividade aeróbica moderada, ou equivalente."},{"id":"n22-8","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Qualidade de vida das populações humanas","title":"Aspectos biológicos do desenvolvimento sustentável","explanation":"Desenvolvimento sustentável, do ponto de vista biológico, é usar os recursos naturais sem esgotar os ecossistemas, garantindo água limpa, alimento e biodiversidade para as próximas gerações. Saúde humana e saúde do ambiente estão ligadas."},{"id":"n22-9","areaKey":"natureza","areaName":"Natureza","color":"#6FCF97","ink":"#0D1B36","group":"Biologia","topic":"Qualidade de vida das populações humanas","title":"Legislação e cidadania","explanation":"Leis orientam a proteção da saúde e do ambiente. A Constituição reconhece a saúde como direito de todos, e o SUS organiza ações e serviços para garantir esse direito. O Estatuto da Criança e do Adolescente protege crianças e adolescentes; leis ambientais protegem os ecossistemas. Conhecer essas regras, como conhecer regras de trânsito, ajuda a exercer a cidadania."},{"id":"m0-0","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos numéricos","title":"Operações em conjuntos numéricos (naturais, inteiros, racionais e reais)","explanation":"Os números se organizam em conjuntos: naturais (0, 1, 2...), inteiros (incluem os negativos), racionais (podem ser escritos como fração, como 0,5) e reais (incluem os irracionais, como √2 e π). Cada conjunto \"abraça\" o anterior. No Enem, a chave é operar com frações, decimais e sinais sem errar."},{"id":"m0-1","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos numéricos","title":"Desigualdades, divisibilidade, fatoração, razões e proporções, porcentagem e juros","explanation":"Razão compara duas quantidades (2 de cada 5); proporção é a igualdade entre razões, a base da regra de três. Porcentagem é uma razão sobre 100. Juros simples rendem sempre sobre o valor inicial; juros compostos rendem sobre o valor acumulado, como uma bola de neve. Fatorar ajuda a simplificar: 12/18 vira 2/3, dividindo os dois por 6."},{"id":"m0-2","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos numéricos","title":"Relações de dependência entre grandezas, sequências e progressões, princípios de contagem","explanation":"Grandezas diretamente proporcionais mantêm a mesma razão (salário por hora fixo: mais horas, mais salário); inversamente proporcionais mantêm o produto constante (mesmo trabalho: mais pedreiros, menos dias). Na PA, soma-se sempre o mesmo valor; na PG, multiplica-se pelo mesmo valor. Com 3 camisas e 4 calças, há 3 × 4 = 12 combinações."},{"id":"m1-0","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos geométricos","title":"Características das figuras geométricas planas e espaciais","explanation":"Figuras planas têm duas dimensões (triângulo, quadrado, círculo); espaciais têm três (cubo, cilindro, cone, esfera, pirâmide). Conhecer as faces, as arestas e os vértices ajuda a reconhecer uma figura pela planificação, que é como desmontar uma caixa e deixá-la aberta sobre a mesa."},{"id":"m1-1","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos geométricos","title":"Grandezas, unidades de medida e escalas","explanation":"Medir é comparar com uma unidade: metro, litro, quilo. Converter unidades é como trocar dinheiro: 1 m = 100 cm, 1 L = 1.000 mL, 1 m³ = 1.000 L. Cuidado com área e volume: 1 m² = 10.000 cm², não 100. Escala relaciona o desenho com o real: 1:100 significa que 1 cm no mapa equivale a 100 cm na realidade."},{"id":"m1-2","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos geométricos","title":"Comprimentos, áreas e volumes","explanation":"Comprimento mede linhas (perímetro é a volta toda), área mede superfícies (quanto de piso cobre o chão) e volume mede o espaço ocupado (quanto cabe na caixa d'água). Se todas as medidas dobram, a área quadruplica e o volume fica 8 vezes maior; se só a altura de uma caixa dobra, o volume apenas dobra. É uma pegadinha clássica do Enem."},{"id":"m1-3","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos geométricos","title":"Ângulos","explanation":"Ângulo mede a abertura entre duas linhas, em graus: 90° é reto (canto de folha), entre 0° e 90° é agudo, entre 90° e 180° é obtuso, e 180° é raso. A soma dos ângulos internos de um triângulo é sempre 180°. Ângulos aparecem em rampas, telhados, relógios e mapas."},{"id":"m1-4","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos geométricos","title":"Posições de retas","explanation":"Duas retas podem ser paralelas (nunca se encontram, como trilhos) ou concorrentes (se cruzam num ponto). Quando se cruzam em ângulo reto, como as bordas de uma folha, as concorrentes são perpendiculares. No espaço, existem também as retas reversas, que não se cruzam e não são paralelas, como duas arestas de uma caixa em direções diferentes que não se tocam."},{"id":"m1-5","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos geométricos","title":"Simetrias de figuras planas ou espaciais","explanation":"Simetria ocorre quando uma figura coincide consigo mesma após uma transformação, como reflexão ou rotação. Uma borboleta pode ter simetria em relação a uma linha (eixo de simetria), e uma estrela pode ter simetria de rotação. Em padrões, como azulejos e mosaicos, também pode haver simetria por deslocamento (translação), algo comum no Enem."},{"id":"m1-6","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos geométricos","title":"Congruência e semelhança de triângulos","explanation":"Triângulos congruentes são idênticos: mesmo formato e mesmo tamanho, mesmo que um esteja girado. Triângulos semelhantes têm o mesmo formato, com lados proporcionais e ângulos iguais, e podem ter tamanhos diferentes, como uma foto ampliada. Com semelhança, dá para medir a altura de um prédio usando a sombra."},{"id":"m1-7","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos geométricos","title":"Teorema de Tales","explanation":"O Teorema de Tales diz que, quando retas paralelas cortam duas transversais, os segmentos formados são proporcionais. É como várias ruas paralelas cortando duas avenidas: os quarteirões de uma avenida são proporcionais aos da outra. Serve para dividir terrenos e calcular distâncias."},{"id":"m1-8","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos geométricos","title":"Relações métricas nos triângulos","explanation":"No triângulo retângulo vale o Teorema de Pitágoras: a² = b² + c². A hipotenusa (a) é o lado oposto ao ângulo reto, sempre o maior. Um triângulo com lados 3, 4 e 5 é retângulo. A altura relativa à hipotenusa a divide em duas projeções, m e n, e h² = m·n. É a ferramenta para calcular diagonais, rampas e escadas."},{"id":"m1-9","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos geométricos","title":"Circunferências","explanation":"Circunferência é a linha de pontos à mesma distância do centro (o raio); círculo é a região dentro dela. Comprimento: C = 2πr. Área: A = πr². O diâmetro é o dobro do raio. No Enem, aparece em rodas, pizzas, praças e reservatórios cilíndricos."},{"id":"m1-10","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos geométricos","title":"Trigonometria do ângulo agudo","explanation":"No triângulo retângulo, seno = cateto oposto ÷ hipotenusa, cosseno = cateto adjacente ÷ hipotenusa e tangente = cateto oposto ÷ cateto adjacente. Com um ângulo e um lado, você descobre os outros lados. Serve para calcular a altura de uma árvore ou a inclinação de uma rampa sem subir nelas."},{"id":"m2-0","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos de estatística e probabilidade","title":"Representação e análise de dados","explanation":"Dados podem ser mostrados em tabelas, gráficos de barras, de setores (pizza), de linhas e infográficos. Ler bem é olhar o título, os eixos, as unidades e a escala antes de concluir algo. No Enem, muitas questões de matemática são, na verdade, leitura atenta de gráficos."},{"id":"m2-1","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos de estatística e probabilidade","title":"Medidas de tendência central (médias, moda e mediana)","explanation":"Média é a soma dividida pela quantidade; moda é o valor que mais aparece; mediana é o valor central (ou a média dos dois centrais) após ordenar os dados. Se uma renda muito alta entra no grupo, a média pode subir bastante, enquanto a mediana tende a variar menos. Por isso, costuma representar melhor o centro quando há valores extremos."},{"id":"m2-2","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos de estatística e probabilidade","title":"Desvios e variância","explanation":"Desvio é a diferença entre cada valor e a média. Somados, os desvios positivos e negativos se anulam; por isso, eles são elevados ao quadrado. Variância é a média desses quadrados, e o desvio padrão é a raiz quadrada da variância: ambos medem a dispersão. Dois alunos com média 7 podem ser diferentes: um tira sempre 7, outro alterna entre 4 e 10."},{"id":"m2-3","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos de estatística e probabilidade","title":"Noções de probabilidade","explanation":"Probabilidade é a chance de algo acontecer. Quando os resultados são igualmente prováveis, é casos favoráveis ÷ casos possíveis: tirar 6 num dado é 1/6 (num dado viciado, a conta não vale). Para dois eventos independentes acontecerem juntos, multiplicam-se as chances: duas caras em duas moedas é 1/2 × 1/2 = 1/4. Vai de 0 (impossível) a 1 (certeza)."},{"id":"m3-0","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos algébricos","title":"Gráficos e funções","explanation":"Uma função liga cada valor de entrada a um único valor de saída, como uma máquina: você coloca x e sai y. O gráfico mostra essa relação no plano cartesiano. No Enem, ler o gráfico (onde cresce, onde é máximo, onde corta os eixos) resolve boa parte das questões."},{"id":"m3-1","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos algébricos","title":"Funções algébricas do 1º e do 2º graus, polinomiais, racionais, exponenciais e logarítmicas","explanation":"1º grau: reta, com variação constante, como a corrida de táxi com bandeirada. 2º grau: parábola, com um máximo ou mínimo, como a trajetória de uma bola. Racional: uma divisão de polinômios. Exponencial (de base maior que 1): cresce cada vez mais rápido, como bactérias ou juros compostos. Logarítmica: o inverso da exponencial, usada em escalas como a de terremotos e o pH."},{"id":"m3-2","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos algébricos","title":"Equações e inequações","explanation":"Equação é uma igualdade com incógnita: descobrir o valor que a torna verdadeira (2x + 3 = 11, então x = 4). Inequação usa >, <, ≥ ou ≤; em casos lineares, a resposta é um intervalo de valores. É como uma balança, mas, ao multiplicar ou dividir por número negativo, invertemos o sinal."},{"id":"m3-3","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos algébricos","title":"Relações no ciclo trigonométrico e funções trigonométricas","explanation":"O ciclo trigonométrico é uma circunferência de raio 1 em que cada ângulo corresponde a um ponto: o cosseno é a coordenada horizontal e o seno, a vertical, e os dois podem ser negativos. As funções trigonométricas se repetem, como as marés e a roda-gigante. A amplitude é a altura da onda a partir do meio; o período é o tempo até ela se repetir."},{"id":"m4-0","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos algébricos/geométricos","title":"Plano cartesiano","explanation":"Plano cartesiano é uma grade com um eixo horizontal (x) e um vertical (y); cada ponto é um par (x, y). É como achar uma poltrona no cinema: fila e número. Com ele, dá para calcular distâncias, pontos médios e desenhar gráficos."},{"id":"m4-1","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos algébricos/geométricos","title":"Retas","explanation":"Uma reta não vertical tem a forma y = ax + b. O \"b\" é onde ela corta o eixo y; o \"a\" é a inclinação, quanto y muda quando x aumenta 1 (se a < 0, a reta desce). Com dois pontos, a = variação de y ÷ variação de x. Na corrida de táxi, b é a bandeirada e a é o preço por quilômetro."},{"id":"m4-2","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos algébricos/geométricos","title":"Circunferências","explanation":"A equação da circunferência é (x − a)² + (y − b)² = r², em que (a, b) é o centro e r é o raio: ela desenha a borda, os pontos exatamente a uma distância r do centro. Para a região de dentro, como o alcance de uma antena ou o raio de entrega de uma loja, troca-se o = por ≤."},{"id":"m4-3","areaKey":"matematica","areaName":"Matemática","color":"#FF8A96","ink":"#0D1B36","group":"","topic":"Conhecimentos algébricos/geométricos","title":"Paralelismo e perpendicularidade, sistemas de equações","explanation":"Retas paralelas distintas têm a mesma inclinação, quando ela é definida; retas perpendiculares, com inclinações definidas, têm produto −1. Um sistema de duas equações procura os pontos que satisfazem as duas condições ao mesmo tempo, isto é, o encontro das retas. Retas paralelas distintas não têm solução; retas coincidentes têm infinitas soluções."}]};
  const TOOLS=['postit','cornell','quadrinho','etiquetas'];
  const meta=[['postit','Post-it','Resuma','#6DD3F3'],['cornell','Cornell','Anote e revise','#F9B4A8'],['quadrinho','Quadrinhos','Crie sua história','#FFE566'],['etiquetas','Etiquetas','Imprima e destaque','#C9B8FF']];
  const object=x=>x!==null && typeof x==='object' && !Array.isArray(x);
  const clone=x=>JSON.parse(JSON.stringify(x));
  const escape=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // Somente memória desta página; não ler, gravar ou excluir rascunhos antigos.
  const state={active:'postit',drafts:{}};
  root.innerHTML='<div class="eo-wrap"><header class="eo-hero"><div class="eo-hero-copy"><h1>Oficina <span>de estudo</span></h1><p class="eo-lead">Transforme o que você estudou em material para revisar.</p><p class="eo-hero-note">Resuma num post-it, organize a folha do Método Cornell, explique num quadrinho ou imprima as etiquetas da semana. Escolha, personalize e baixe.</p></div></header><div class="eo-how"><span><b>1</b> Escolha</span><span><b>2</b> Personalize</span><span><b>3</b> Baixe e revise</span></div><div class="eo-warning" id="eo-warning" role="alert" hidden></div><nav class="eo-tabs" role="tablist" aria-label="Ferramentas da Oficina">'+meta.map((x,i)=>'<button type="button" role="tab" id="eo-tab-'+x[0]+'" aria-controls="eo-panel-'+x[0]+'" aria-selected="false" tabindex="-1" data-eo-tool="'+x[0]+'" style="--tab-color:'+x[3]+'"><span class="eo-tab-num" aria-hidden="true">'+(i+1)+'</span><span><strong>'+x[1]+'</strong><small>'+x[2]+'</small></span></button>').join('')+'</nav><div id="eo-status" class="eo-status" role="status" aria-live="polite" hidden></div>'+meta.map(x=>'<section class="eo-tool-panel" id="eo-panel-'+x[0]+'" role="tabpanel" aria-labelledby="eo-tab-'+x[0]+'" hidden tabindex="-1"><div id="eo-'+x[0]+'"></div></section>').join('')+'<aside class="eo-copy-box" id="eo-copy-box" hidden><label for="eo-copy-text">Cópia manual</label><p class="eo-note">A cópia automática foi bloqueada. Selecione o texto abaixo e copie.</p><textarea id="eo-copy-text" readonly rows="6"></textarea><button type="button" class="eo-btn eo-white" id="eo-close-copy">Fechar cópia manual</button></aside><footer class="eo-footer"><p>Os rascunhos ficam só nesta página e somem ao recarregar. Sem cadastro e sem envio para IA.</p><div class="eo-footer-links"><a href="/assuntos-do-enem/">Assuntos do Enem</a><a href="/plano-de-estudo/#cronograma">Meu cronograma</a><a href="/questoes-do-enem/">Questões do Enem</a></div></footer></div>';
  let noticeTimer=0;
  function notify(text){
    const el=root.querySelector('#eo-status');clearTimeout(noticeTimer);el.textContent=String(text);el.hidden=false;
    noticeTimer=setTimeout(()=>{el.hidden=true;},6500);
  }
  function setDraft(kind,value){if(TOOLS.includes(kind)&&object(value))state.drafts[kind]=clone(value);}
  function getDraft(kind){return object(state.drafts[kind])?clone(state.drafts[kind]):null;}
  function isContentAllowed(text){
    try{return !!(root._eoSafety && root._eoSafety.allowed(String(text)));}catch(error){return false;}
  }
  function contentWarning(){notify('Conteúdo bloqueado. Revise os campos para remover termos não permitidos nesta Oficina.');}
  function checkImage(text,canvas){
    const allowed=isContentAllowed(text);
    if(canvas){
      canvas._eoContentAllowed=allowed;
      if(!allowed){
        if(root._eoSafety && root._eoSafety.blockCanvas)root._eoSafety.blockCanvas(canvas);
        else {const c=canvas.getContext('2d');if(c){canvas.width=canvas.width;c.fillStyle='#FFF8EC';c.fillRect(0,0,canvas.width,canvas.height);}}
      }
    }
    return allowed;
  }
  function exportText(content,filename,type){
    try{
      const url=URL.createObjectURL(new Blob([content],{type:type||'text/plain;charset=utf-8'}));
      const a=document.createElement('a');a.href=url;a.download=filename;a.rel='noopener';a.style.display='none';root.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);return true;
    }catch(error){notify('Não foi possível baixar neste navegador. Use a opção de copiar o texto.');return false;}
  }
  async function copy(text,success){
    const value=String(text);
    if(!isContentAllowed(value)){contentWarning();return false;}
    try{
      if(!navigator.clipboard||!window.isSecureContext)throw new Error('Sem cópia automática');
      await navigator.clipboard.writeText(value);notify(success||'Texto copiado. Você escolhe onde colar.');return true;
    }catch(error){
      const box=root.querySelector('#eo-copy-box'),field=root.querySelector('#eo-copy-text');box.hidden=false;field.value=value;field.focus({preventScroll:true});field.select();
      box.scrollIntoView({behavior:'auto',block:'nearest'});notify('Selecione e copie o texto na caixa de cópia manual.');return false;
    }
  }
  async function downloadCanvas(canvas,filename,fit){
    if(!canvas || canvas._eoContentAllowed!==true){contentWarning();return false;}
    if(fit===false){notify('O texto não cabe inteiro neste formato. Reduza o texto ou escolha um formato maior antes de baixar.');return false;}
    if(!canvas.getContext){notify('Não foi possível preparar a imagem.');return false;}
    try{
      if(document.fonts)await document.fonts.ready;
      if(canvas._eoContentAllowed!==true){contentWarning();return false;}
      const blob=await new Promise((resolve,reject)=>{
        if(canvas.toBlob)canvas.toBlob(b=>b?resolve(b):reject(new Error('Imagem indisponível')),'image/png');
        else resolve(null);
      });
      if(canvas._eoContentAllowed!==true){contentWarning();return false;}
      const url=blob?URL.createObjectURL(blob):canvas.toDataURL('image/png');
      const a=document.createElement('a');a.href=url;a.download=filename;a.rel='noopener';a.style.display='none';root.appendChild(a);a.click();a.remove();if(blob)setTimeout(()=>URL.revokeObjectURL(url),30000);
      notify('Imagem baixada. Procure na pasta Downloads ou nos arquivos do aparelho.');return true;
    }catch(error){notify('Não foi possível exportar a imagem neste navegador. Seu texto continua disponível nesta página; tente novamente ou copie o conteúdo.');return false;}
  }
  function slug(text){return String(text).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)||'estudo';}
  const byId=Object.create(null);DATA.topics.forEach(t=>{byId[t.id]=t;});
  root._eo={root,areas:DATA.areas,topics:DATA.topics,byId,frases:DATA.frases,getDraft,setDraft,notify,copy,downloadCanvas,exportText,escape,slug,isContentAllowed,checkImage,contentWarning};
  function activate(tool){
    if(!TOOLS.includes(tool))return;
    root.querySelectorAll('[data-eo-tool]').forEach(b=>{const yes=b.dataset.eoTool===tool;b.setAttribute('aria-selected',String(yes));b.tabIndex=yes?0:-1;});
    TOOLS.forEach(t=>{root.querySelector('#eo-panel-'+t).hidden=t!==tool;});
    root._eo.active=tool;state.active=tool;
    root.dispatchEvent(new CustomEvent('eo:tool',{detail:{tool}}));
  }
  root._eo.activate=activate;
  let initial=state.active;
  try{
    const params=new URLSearchParams(location.search);let tool=params.get('ferramenta')||location.hash.slice(1);if(tool==='cards')tool='quadrinho';
    if(tool==='cronograma'){tool='';}
    if(TOOLS.includes(tool))initial=tool;
    const id=params.get('assunto');if(id&&byId[id])root._eo.incomingSubject=id;
  }catch(error){}
  activate(initial);
  if(!root._eoSafety){const warning=root.querySelector('#eo-warning');warning.hidden=false;warning.textContent='O filtro de conteúdo não pôde ser iniciado. Os downloads de imagens estão bloqueados.';}
  root.addEventListener('click',event=>{
    const tab=event.target.closest('[data-eo-tool]');if(tab&&root.contains(tab)){activate(tab.dataset.eoTool);return;}
    if(event.target.closest('#eo-close-copy'))root.querySelector('#eo-copy-box').hidden=true;
  });
  root.querySelector('.eo-tabs').addEventListener('keydown',event=>{
    const tab=event.target.closest('[role="tab"]');if(!tab)return;
    const index=TOOLS.indexOf(tab.dataset.eoTool);let next=index;
    if(event.key==='ArrowRight')next=(index+1)%TOOLS.length;
    else if(event.key==='ArrowLeft')next=(index+TOOLS.length-1)%TOOLS.length;
    else if(event.key==='Home')next=0;
    else if(event.key==='End')next=TOOLS.length-1;
    else return;
    event.preventDefault();activate(TOOLS[next]);root.querySelector('#eo-tab-'+TOOLS[next]).focus();
  });
  window.addEventListener('hashchange',()=>{let tool=location.hash.slice(1);if(tool==='cronograma'){return;}if(tool==='cards')tool='quadrinho';if(TOOLS.includes(tool))activate(tool);});
})();

;
try {
(function () {
  'use strict';

  var root = document.getElementById('eo-app');
  var mount = document.getElementById('eo-postit');
  if (!root || !mount || !root.contains(mount)) {
    return;
  }
  if (mount.getAttribute('data-eopi-ready') === '1') {
    return;
  }

  var H = root._eo || {};
  var NAVY = '#0D1B36';
  var CREAM = '#FFF8EC';
  var COLORS = [
    { id: 'lin', name: 'Linguagens', bg: '#6DD3F3', fg: NAVY, area: true },
    { id: 'hum', name: 'Humanas', bg: '#FFE566', fg: NAVY, area: true },
    { id: 'nat', name: 'Natureza', bg: '#6FCF97', fg: NAVY, area: true },
    { id: 'mat', name: 'Matemática', bg: '#FF8A96', fg: NAVY, area: true },
    { id: 'cin', name: 'Cinza', bg: '#DDE2EA', fg: NAVY, area: false },
    { id: 'ros', name: 'Rosa', bg: '#FFADD3', fg: NAVY, area: false },
    { id: 'lar', name: 'Laranja', bg: '#FFBC7A', fg: NAVY, area: false },
    { id: 'lil', name: 'Lilás', bg: '#C4AEFB', fg: NAVY, area: false },
    { id: 'bra', name: 'Branco', bg: '#FFFFFF', fg: NAVY, area: false }
  ];
  var FORMATS = {
    retrato: { id: 'retrato', name: 'Retrato', ratio: '4:5', width: 1080, height: 1350, suffix: '4x5' },
    quadrado: { id: 'quadrado', name: 'Quadrado', ratio: '1:1', width: 1080, height: 1080, suffix: '1x1' },
    story: { id: 'story', name: 'Story', ratio: '9:16', width: 1080, height: 1920, suffix: '9x16' }
  };
  var SUP = {
    '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
    '+': '⁺', '-': '⁻', '=': '⁼', '(': '⁽', ')': '⁾', n: 'ⁿ', i: 'ⁱ', x: 'ˣ'
  };
  var SUB = {
    '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
    '+': '₊', '-': '₋', '=': '₌', '(': '₍', ')': '₎', a: 'ₐ', e: 'ₑ', o: 'ₒ', x: 'ₓ', i: 'ᵢ', n: 'ₙ'
  };
  var CMD = {
    alpha: 'α', beta: 'β', gamma: 'γ', Gamma: 'Γ', delta: 'δ', Delta: 'Δ', epsilon: 'ε', varepsilon: 'ε',
    theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', rho: 'ρ', sigma: 'σ', Sigma: 'Σ', tau: 'τ', phi: 'φ',
    varphi: 'φ', omega: 'ω', Omega: 'Ω', cdot: '·', times: '×', div: '÷', pm: '±', mp: '∓', leq: '≤',
    le: '≤', geq: '≥', ge: '≥', neq: '≠', ne: '≠', approx: '≈', equiv: '≡', sim: '~', propto: '∝', infty: '∞',
    to: '→', rightarrow: '→', Rightarrow: '⇒', leftarrow: '←', Leftarrow: '⇐', leftrightarrow: '↔',
    Leftrightarrow: '⇔', implies: '⇒', iff: '⇔', 'in': '∈', notin: '∉', subset: '⊂', subseteq: '⊆',
    supset: '⊃', cup: '∪', cap: '∩', emptyset: '∅', varnothing: '∅', forall: '∀', exists: '∃', circ: '°',
    degree: '°', angle: '∠', perp: '⊥', parallel: '∥', cdots: '…', ldots: '…', dots: '…', quad: ' ',
    qquad: ' ', sin: 'sen', cos: 'cos', tan: 'tg', log: 'log', ln: 'ln'
  };
  var BB = { N: 'ℕ', Z: 'ℤ', Q: 'ℚ', R: 'ℝ', C: 'ℂ', P: 'ℙ' };
  var state = { title: '', text: '', label: '', author: '', color: 'lin', fmt: 'retrato' };
  var els = {};
  var lastRender = { fits: false, overflow: false, error: false };
  var inputTimer = null;

  function make(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text !== undefined) {
      node.textContent = text;
    }
    return node;
  }

  function colorById(id) {
    var i;
    for (i = 0; i < COLORS.length; i += 1) {
      if (COLORS[i].id === id) {
        return COLORS[i];
      }
    }
    return COLORS[0];
  }

  function validFormat(id) {
    return FORMATS[id] ? id : 'retrato';
  }

  function readDraft() {
    var draft = null;
    try {
      if (typeof H.getDraft === 'function') {
        draft = H.getDraft('postit');
      }
    } catch (ignore) {
      draft = null;
    }
    if (!draft || typeof draft !== 'object') {
      return;
    }
    if (typeof draft.title === 'string') {
      state.title = draft.title;
    }
    if (typeof draft.text === 'string') {
      state.text = draft.text;
    }
    if (typeof draft.label === 'string') {
      state.label = draft.label;
    }
    if (false) {
      state.author = draft.author;
    }
    if (typeof draft.color === 'string' && colorById(draft.color).id === draft.color) {
      state.color = draft.color;
    }
    if (typeof draft.fmt === 'string') {
      state.fmt = validFormat(draft.fmt);
    }
  }

  function saveDraft() {
    try {
      if (typeof H.setDraft === 'function') {
        H.setDraft('postit', {
          title: state.title,
          text: state.text,
          label: state.label,
          author: state.author,
          color: state.color,
          fmt: state.fmt
        });
      }
    } catch (ignore) {
      /* Um erro de armazenamento não deve interromper a ferramenta ou o host. */
    }
  }

  function notify(message) {
    try {
      if (typeof H.notify === 'function') {
        H.notify(message);
      }
    } catch (ignore) {
      /* Avisos são auxiliares; não deixam a IIFE escapar. */
    }
  }

  function mapChars(value, map) {
    var result = '';
    var i;
    for (i = 0; i < value.length; i += 1) {
      if (!map[value.charAt(i)]) {
        return null;
      }
      result += map[value.charAt(i)];
    }
    return result;
  }

  function groupMath(value) {
    return value.length > 1 && /[+\-\s·×]/.test(value) ? '(' + value + ')' : value;
  }

  /* Conversão deliberadamente pequena: é a mesma leitura amigável do Postit original, sem KaTeX ou rede. */
  function cleanPasted(value) {
    if (!value) {
      return value;
    }
    var text = String(value).replace(/\r/g, '');
    text = text.replace(/\$\$([\s\S]*?)\$\$/g, '$1').replace(/\\\[([\s\S]*?)\\\]/g, '$1').replace(/\\\(([\s\S]*?)\\\)/g, '$1');
    text = text.replace(/\$([^$\n]+)\$/g, function (match, inside) {
      return /[\\^_{}]/.test(inside) ? inside : match;
    });
    text = text.replace(/\\(?:text|textrm|mathrm|mathit|mathbf|textbf|operatorname|boldsymbol)[ \t]*\{([^{}]*)\}/g, '$1');
    text = text.replace(/\\mathbb[ \t]*\{?[ \t]*([A-Z])[ \t]*\}?/g, function (match, letter) {
      return BB[letter] || letter;
    });
    text = text.replace(/\\(?:left|right|big|Big|bigg|Bigg)[ \t]*([()\[\]|.])/g, function (match, character) {
      return character === '.' ? '' : character;
    });
    var pass;
    for (pass = 0; pass < 4; pass += 1) {
      text = text.replace(/\\[dt]?frac[ \t]*\{([^{}]*)\}[ \t]*\{([^{}]*)\}/g, function (match, numerator, denominator) {
        return groupMath(numerator) + '/' + groupMath(denominator);
      });
      text = text.replace(/\\sqrt[ \t]*\[([^\]]*)\][ \t]*\{([^{}]*)\}/g, function (match, index, inside) {
        return (mapChars(index, SUP) || index) + '√' + groupMath(inside);
      });
      text = text.replace(/\\sqrt[ \t]*\{([^{}]*)\}/g, function (match, inside) {
        return '√' + groupMath(inside);
      });
    }
    text = text.replace(/\^[ \t]*\{?[ \t]*\\circ[ \t]*\}?/g, '°');
    text = text.replace(/\\([a-zA-Z]+)/g, function (match, command) {
      return Object.prototype.hasOwnProperty.call(CMD, command) ? CMD[command] : command;
    });
    text = text.replace(/\\[,;:!]/g, ' ').replace(/\\%/g, '%').replace(/\\\\/g, ' ');
    text = text.replace(/\^\{([^{}]*)\}/g, function (match, inside) {
      return mapChars(inside, SUP) || '^(' + inside + ')';
    });
    text = text.replace(/\^([0-9a-z+\-])/g, function (match, character) {
      return mapChars(character, SUP) || match;
    });
    text = text.replace(/_\{([^{}]*)\}/g, function (match, inside) {
      return mapChars(inside, SUB) || '_' + inside;
    });
    text = text.replace(/([A-Za-z\)])_([0-9a-z])/g, function (match, before, character) {
      return before + (mapChars(character, SUB) || '_' + character);
    });
    text = text.replace(/[{}]/g, '');
    text = text.replace(/\*\*([^*\n]+)\*\*/g, '$1').replace(/__([^_\n]+)__/g, '$1').replace(/`([^`\n]+)`/g, '$1');
    text = text.replace(/^[ \t]*#{1,6}[ \t]+/gm, '');
    text = text.replace(/^[ \t]*[*+•●▪][ \t]+/gm, '- ');
    text = text.replace(/\*([^*\n]+)\*/g, '$1');
    text = text.replace(/[ \t]{2,}/g, ' ').replace(/\n{3,}/g, '\n\n');
    return text.trim();
  }

  function persistAndRender() {
    saveDraft();
    render();
  }

  function setInputValues() {
    if (!els.title) {
      return;
    }
    els.title.value = state.title;
    els.text.value = state.text;
    els.label.value = state.label;
    els.author.value = state.author;
    updateCounts();
    updateColorButtons();
    updateFormatButtons();
    updateLabelField();
  }

  function updateCounts() {
    if (els.titleCount) {
      els.titleCount.textContent = String(els.title.value.length) + '/60';
    }
    if (els.textCount) {
      els.textCount.textContent = String(els.text.value.length) + '/400';
    }
    if (els.labelCount) {
      els.labelCount.textContent = String(els.label.value.length) + '/22';
    }
    if (els.authorCount) {
      els.authorCount.textContent = String(els.author.value.length) + '/60';
    }
  }

  function updateColorButtons() {
    var buttons = els.colorButtons || [];
    var i;
    for (i = 0; i < buttons.length; i += 1) {
      buttons[i].setAttribute('aria-pressed', buttons[i].getAttribute('data-color') === state.color ? 'true' : 'false');
    }
  }

  function updateFormatButtons() {
    var buttons = els.formatButtons || [];
    var i;
    for (i = 0; i < buttons.length; i += 1) {
      buttons[i].setAttribute('aria-pressed', buttons[i].getAttribute('data-format') === state.fmt ? 'true' : 'false');
    }
  }

  function updateLabelField() {
    var selected = colorById(state.color);
    var custom = !selected.area;
    if (els.labelField) {
      els.labelField.hidden = !custom;
    }
    if (els.labelHint) {
      els.labelHint.textContent = custom ? 'Etiqueta personalizada: até 22 caracteres.' : 'As quatro áreas usam automaticamente o nome da área.';
    }
  }

  function roundedRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + width, y, x + width, y + height, radius);
    ctx.arcTo(x + width, y + height, x, y + height, radius);
    ctx.arcTo(x, y + height, x, y, radius);
    ctx.arcTo(x, y, x + width, y, radius);
    ctx.closePath();
  }

  function fitsWidth(ctx, value, limit) {
    return ctx.measureText(value).width <= limit;
  }

  function normalizeAuthor(value) {
    return String(value || '').trim().replace(/\s+/g, ' ');
  }

  function wrapText(ctx, value, maxWidth) {
    var lines = [];
    var paragraphs = String(value).replace(/\r/g, '').split('\n');
    paragraphs.forEach(function (paragraph) {
      var isBullet = /^\s*[-\u2022]\s+/.test(paragraph);
      var clean = paragraph.replace(/^\s*[-\u2022]\s+/, '').trim();
      var words = clean ? clean.split(/\s+/) : [];
      var indent = isBullet ? ctx.measureText('•  ').width : 0;
      var available = Math.max(1, maxWidth - indent);
      var current = '';
      var first = true;
      var i;

      if (!words.length) {
        lines.push({ text: '', bullet: false, indent: 0 });
        return;
      }
      for (i = 0; i < words.length; i += 1) {
        var word = words[i];
        var attempt = current ? current + ' ' + word : word;
        if (fitsWidth(ctx, attempt, available)) {
          current = attempt;
          continue;
        }
        if (current) {
          lines.push({ text: current, bullet: isBullet && first, indent: indent });
          first = false;
          current = '';
        }
        while (word && !fitsWidth(ctx, word, available)) {
          var cut = word.length;
          while (cut > 1 && !fitsWidth(ctx, word.slice(0, cut) + '-', available)) {
            cut -= 1;
          }
          if (cut <= 1 && !fitsWidth(ctx, word.slice(0, 1), available)) {
            break;
          }
          lines.push({ text: word.slice(0, cut) + (cut < word.length ? '-' : ''), bullet: isBullet && first, indent: indent });
          first = false;
          word = word.slice(cut);
        }
        current = word;
      }
      if (current) {
        lines.push({ text: current, bullet: isBullet && first, indent: indent });
      }
    });
    return lines;
  }

  function ellipsisLine(ctx, value, maxWidth) {
    var result = String(value).replace(/\s+$/, '');
    var suffix = '…';
    while (result.length && !fitsWidth(ctx, result + suffix, maxWidth)) {
      result = result.slice(0, -1).replace(/\s+$/, '');
    }
    return result + suffix;
  }

  function drawBolt(ctx, x, y, size, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size / 24, size / 24);
    ctx.beginPath();
    ctx.moveTo(13, 2);
    ctx.lineTo(3, 14);
    ctx.lineTo(12, 14);
    ctx.lineTo(11, 22);
    ctx.lineTo(21, 10);
    ctx.lineTo(12, 10);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  function drawLines(ctx, lines, x, y, lineHeight, fontSize, color) {
    var i;
    ctx.fillStyle = color;
    ctx.textBaseline = 'alphabetic';
    for (i = 0; i < lines.length; i += 1) {
      var line = lines[i];
      var baseline = y + lineHeight * (i + 1) - fontSize * 0.14;
      if (line.bullet) {
        ctx.font = '800 ' + fontSize + 'px Montserrat, sans-serif';
        ctx.fillText('•', x, baseline);
        ctx.font = '500 ' + fontSize + 'px Montserrat, sans-serif';
      } else {
        ctx.font = '500 ' + fontSize + 'px Montserrat, sans-serif';
      }
      ctx.fillText(line.text, x + line.indent, baseline);
    }
  }

  function drawCanvas(canvas, format) {
    var ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas indisponível');
    }
    var width = format.width;
    var height = format.height;
    var color = colorById(state.color);
    var margin = 64;
    var shadow = 22;
    var cardX = margin;
    var cardY = margin;
    var cardW = width - (margin * 2) - shadow;
    var cardH = height - cardY - margin - shadow;
    var radius = 56;
    var pad = 64;
    var innerX = cardX + pad;
    var innerW = cardW - (pad * 2);
    var cursorY = cardY + pad;
    var label = color.area ? color.name : (state.label.trim() || 'Anotação');
    var textColor = color.fg;
    var titleText = (state.title.trim() || 'Inserir título').toUpperCase();
    var bodyText = state.text.replace(/\s+$/, '') || 'Escrever ou colar texto';
    var titleLines;
    var titleSize;
    var titleFits = false;
    var bodyLines;
    var bodySize;
    var bodyLineHeight;
    var bodyFits = false;
    var authorText = 'Criado por: ' + (normalizeAuthor(state.author) || 'Não informado');
    var authorSize = 26;
    var authorFits = false;
    var authorWidth = 0;
    var authorMaxWidth = Math.max(1, innerW - 72);
    var footerY;
    var bodyLimit;
    var maxTitleLines = height > 1700 ? 4 : (height > 1100 ? 3 : 2);
    var titleStart = height > 1700 ? 104 : 90;
    var bodyStart = height > 1700 ? 58 : 48;
    var fs;

    canvas.width = width;
    canvas.height = height;
    if (!H.checkImage([state.title, state.text, state.label, state.author].join('\n'), canvas)) {
      return { fits: false, overflow: false, blocked: true };
    }
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = CREAM;
    ctx.fillRect(0, 0, width, height);

    roundedRect(ctx, cardX + shadow, cardY + shadow, cardW, cardH, radius);
    ctx.fillStyle = NAVY;
    ctx.fill();
    roundedRect(ctx, cardX, cardY, cardW, cardH, radius);
    ctx.fillStyle = color.bg;
    ctx.fill();
    ctx.lineWidth = 10;
    ctx.strokeStyle = NAVY;
    ctx.stroke();

    ctx.font = '800 30px Montserrat, sans-serif';
    var upperLabel = label.toUpperCase();
    var labelSize = 30;
    var labelFits = true;
    var labelWidth;
    for (labelSize = 30; labelSize >= 20; labelSize -= 2) {
      ctx.font = '800 ' + labelSize + 'px Montserrat, sans-serif';
      labelWidth = ctx.measureText(upperLabel).width + 52;
      if (labelWidth <= innerW) {
        break;
      }
    }
    if (labelWidth > innerW) {
      labelFits = false;
      upperLabel = ellipsisLine(ctx, upperLabel, Math.max(1, innerW - 52));
      labelWidth = ctx.measureText(upperLabel).width + 52;
    }
    var labelH = Math.max(52, labelSize + 28);
    roundedRect(ctx, innerX, cursorY, labelWidth, labelH, labelH / 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = NAVY;
    ctx.stroke();
    ctx.fillStyle = NAVY;
    ctx.textBaseline = 'middle';
    ctx.font = '800 ' + labelSize + 'px Montserrat, sans-serif';
    ctx.fillText(upperLabel, innerX + 26, cursorY + labelH / 2 + 1);
    cursorY += labelH + 40;

    footerY = cardY + cardH - pad - 12;
    authorFits = true;
    ctx.globalAlpha = 1;
    drawBolt(ctx, innerX + innerW - 40, footerY - 10, 44, textColor);

    for (fs = titleStart; fs >= 48; fs -= 4) {
      ctx.font = '400 ' + fs + 'px Anton, sans-serif';
      titleLines = wrapText(ctx, titleText, innerW);
      if (titleLines.length <= maxTitleLines) {
        titleSize = fs;
        titleFits = true;
        break;
      }
    }
    if (!titleSize) {
      titleSize = 48;
      ctx.font = '400 ' + titleSize + 'px Anton, sans-serif';
      titleLines = wrapText(ctx, titleText, innerW);
    }
    if (!titleFits) {
      if (titleLines.length > maxTitleLines) {
        titleLines = titleLines.slice(0, maxTitleLines);
      }
      if (titleLines.length) {
        titleLines[titleLines.length - 1].text = ellipsisLine(ctx, titleLines[titleLines.length - 1].text, innerW);
      }
    }
    ctx.font = '400 ' + titleSize + 'px Anton, sans-serif';
    ctx.fillStyle = textColor;
    ctx.textBaseline = 'alphabetic';
    var titleLineHeight = titleSize * 1.12;
    var titleIndex;
    for (titleIndex = 0; titleIndex < titleLines.length; titleIndex += 1) {
      cursorY += titleLineHeight;
      ctx.fillText(titleLines[titleIndex].text, innerX, cursorY - titleSize * 0.14);
    }
    cursorY += 34;

    bodyLimit = footerY - 46;
    for (fs = bodyStart; fs >= 24; fs -= 2) {
      ctx.font = '500 ' + fs + 'px Montserrat, sans-serif';
      bodyLines = wrapText(ctx, bodyText, innerW);
      bodyLineHeight = fs * 1.42;
      var availableLines = Math.floor((bodyLimit - cursorY) / bodyLineHeight);
      if (availableLines >= bodyLines.length) {
        bodySize = fs;
        bodyFits = true;
        break;
      }
    }
    if (!bodySize) {
      bodySize = 24;
      bodyLineHeight = bodySize * 1.42;
      ctx.font = '500 ' + bodySize + 'px Montserrat, sans-serif';
      bodyLines = wrapText(ctx, bodyText, innerW);
    }
    var maxBodyLines = Math.floor((bodyLimit - cursorY) / bodyLineHeight);
    if (!bodyFits) {
      if (maxBodyLines < 0) {
        maxBodyLines = 0;
      }
      if (bodyLines.length > maxBodyLines) {
        bodyLines = bodyLines.slice(0, maxBodyLines);
      }
      if (bodyLines.length) {
        ctx.font = '500 ' + bodySize + 'px Montserrat, sans-serif';
        bodyLines[bodyLines.length - 1].text = ellipsisLine(ctx, bodyLines[bodyLines.length - 1].text, Math.max(1, innerW - bodyLines[bodyLines.length - 1].indent));
      }
    }
    drawLines(ctx, bodyLines, innerX, cursorY, bodyLineHeight, bodySize, textColor);

    return {
      fits: titleFits && bodyFits && labelFits && authorFits,
      overflow: !(titleFits && bodyFits && labelFits && authorFits),
      titleOverflow: !titleFits,
      bodyOverflow: !bodyFits,
      authorOverflow: !authorFits
    };
  }

  function updateRenderMessage(result, format) {
    if (result.blocked) {
      els.previewError.hidden = true;
      els.overflow.hidden = false;
      els.overflow.textContent = 'Conteúdo bloqueado. Revise os campos para remover termos não permitidos nesta Oficina.';
      els.export.disabled = true;
      els.formatInfo.textContent = format.name + ' · ' + format.ratio + ' · ' + format.width + ' × ' + format.height + ' px';
      els.canvas.setAttribute('aria-label', 'Prévia bloqueada por conteúdo restringido');
      return;
    }
    if (result.error) {
      els.previewError.hidden = false;
      els.previewError.textContent = 'A prévia não pôde ser desenhada neste navegador.';
      els.overflow.hidden = true;
      els.export.disabled = true;
      els.canvas.setAttribute('aria-label', 'Prévia indisponível');
      return;
    }
    els.previewError.hidden = true;
    els.overflow.hidden = !result.overflow;
    if (result.overflow) {
      els.overflow.textContent = 'O título ou o texto fica cortado neste formato. Reduza o conteúdo ou escolha um formato maior antes de exportar.';
    }
    els.export.disabled = !result.fits;
    els.formatInfo.textContent = format.name + ' · ' + format.ratio + ' · ' + format.width + ' × ' + format.height + ' px';
    els.canvas.setAttribute('aria-label', 'Prévia do post-it em formato ' + format.name);
  }

  function render() {
    if (!els.canvas) {
      return;
    }
    var format = FORMATS[state.fmt] || FORMATS.retrato;
    var result;
    updateCounts();
    try {
      result = drawCanvas(els.canvas, format);
      result.error = false;
    } catch (error) {
      result = { fits: false, overflow: false, error: true };
    }
    lastRender = result;
    updateRenderMessage(result, format);
  }

  function fallbackSlug(value) {
    var text = String(value || '');
    if (text.normalize) {
      text = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
  }

  function makeFilename() {
    var format = FORMATS[state.fmt] || FORMATS.retrato;
    var source = state.title.trim() || state.label.trim() || 'post-it';
    var slug = fallbackSlug(source);
    try {
      if (typeof H.slug === 'function') {
        slug = H.slug(source) || slug;
      }
    } catch (ignore) {
      /* O fallback local mantém o download disponível. */
    }
    return 'post-it-enem-' + (slug || 'post-it') + '-' + format.suffix + '.png';
  }

  function exportCanvas() {
    if (lastRender.blocked) { H.contentWarning(); return; }
    if (lastRender.error) {
      notify('A prévia não pôde ser desenhada; tente recarregar a ferramenta.');
      return;
    }
    if (lastRender.overflow || !lastRender.fits) {
      notify('O exporte está bloqueado porque há texto cortado. Reduza o conteúdo ou escolha um formato maior.');
      return;
    }
    if (!H.isContentAllowed([state.title, state.text, state.label, state.author].join('\n'))) {
      H.contentWarning();
      return;
    }
    try {
      if (typeof H.downloadCanvas !== 'function') {
        notify('O download não está disponível neste momento.');
        return;
      }
      Promise.resolve(H.downloadCanvas(els.canvas, makeFilename(), true)).then(function (ok) {
        if (ok === false) {
          if (els.canvas._eoContentAllowed !== true) H.contentWarning();
          else notify('Não foi possível baixar o post-it.');
        }
      }, function () {
        notify('Não foi possível baixar o post-it.');
      });
    } catch (ignore) {
      notify('Não foi possível baixar o post-it.');
    }
  }

  function copyAiPrompt() {
    if (!H.isContentAllowed([state.title, state.text, state.label, state.author].join('\n'))) { H.contentWarning(); return; }
    var subject = state.title.trim() || 'o tema abaixo';
    var content = state.text.trim() || '(nenhum texto foi preenchido ainda)';
    var prompt = 'Resuma ' + subject + ' para revisão do ENEM. Preserve conceitos, fórmulas e exemplos importantes. Use tópicos curtos, claros e fiéis ao conteúdo, sem inventar informações.\n\nConteúdo:\n' + content;
    try {
      if (typeof H.copy !== 'function') {
        notify('A cópia não está disponível neste momento.');
        return;
      }
      Promise.resolve(H.copy(prompt, 'Pedido de resumo copiado. Cole-o na sua IA quando quiser.')).then(function (ok) {
        if (ok === false) {
          notify('Não foi possível copiar o pedido.');
        }
      }, function () {
        notify('Não foi possível copiar o pedido.');
      });
    } catch (ignore) {
      notify('Não foi possível copiar o pedido.');
    }
  }

  function startAnother() {
    var hasContent = Boolean(state.title.trim() || state.text.trim() || state.label.trim() || state.author.trim());
    if (hasContent && !window.confirm('Começar outro post-it? O conteúdo atual será apagado.')) {
      return;
    }
    state.title = '';
    state.text = '';
    state.label = '';
    state.author = '';
    setInputValues();
    saveDraft();
    render();
    try {
      els.title.focus();
    } catch (ignore) {
      /* Foco é uma conveniência. */
    }
  }

  function handlePaste(field, key) {
    window.setTimeout(function () {
      if (key === 'author') {
        state.author = field.value;
        saveDraft();
        updateCounts();
        render();
        return;
      }
      var before = field.value;
      var converted = cleanPasted(before);
      if (converted !== before) {
        if (key === 'title') {
          field.value = converted.slice(0, 60);
        } else if (key === 'label') {
          field.value = converted.slice(0, 22);
        } else {
          /* O rascunho não é truncado: texto longo continua recuperável e visível no contador. */
          field.value = converted;
        }
        els.conversion.hidden = false;
        els.conversion.textContent = 'Formatação simples convertida para leitura no post-it.';
        window.clearTimeout(inputTimer);
        inputTimer = window.setTimeout(function () {
          if (els.conversion) {
            els.conversion.hidden = true;
          }
        }, 6000);
      }
      state[key] = field.value;
      saveDraft();
      updateCounts();
      render();
    }, 0);
  }

  function makeColorButton(color) {
    var button = make('button', 'eo-chip eopi-color-chip', color.name);
    button.type = 'button';
    button.setAttribute('data-color', color.id);
    button.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-label', 'Cor ' + color.name);
    var swatch = make('span', 'eopi-swatch');
    swatch.setAttribute('aria-hidden', 'true');
    swatch.style.backgroundColor = color.bg;
    button.insertBefore(swatch, button.firstChild);
    button.addEventListener('click', function () {
      state.color = color.id;
      updateColorButtons();
      updateLabelField();
      saveDraft();
      render();
    });
    return button;
  }

  function makeFormatButton(format) {
    var button = make('button', 'eo-btn eo-white eopi-format-button', '');
    button.type = 'button';
    button.setAttribute('data-format', format.id);
    button.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-label', 'Formato ' + format.name + ', ' + format.ratio);
    var ratio = make('span', 'eopi-format-ratio', format.ratio);
    ratio.setAttribute('aria-hidden', 'true');
    var label = make('span', 'eopi-format-name', format.name);
    var dimensions = make('small', 'eopi-format-dimensions', format.width + ' × ' + format.height);
    button.appendChild(ratio);
    button.appendChild(label);
    button.appendChild(dimensions);
    button.addEventListener('click', function () {
      state.fmt = format.id;
      updateFormatButtons();
      saveDraft();
      render();
    });
    return button;
  }

  function build() {
    mount.replaceChildren();
    var shell = make('div', 'eopi-shell');
    var heading = make('div', 'eopi-heading');
    heading.appendChild(make('p', 'eo-note eopi-kicker', 'MATERIAL DE REVISÃO'));
    heading.appendChild(make('h2', 'eopi-title', 'Post-it de revisão'));
    heading.appendChild(make('p', 'eo-note eopi-intro', 'Escreva um resumo curto e transforme-o em uma imagem para revisar depois.'));
    shell.appendChild(heading);

    var layout = make('div', 'eo-grid editorleftpreviewright stackmobile eopi-layout');
    var editor = make('section', 'eo-box eo-stack eopi-editor');
    editor.setAttribute('aria-labelledby', 'eopi-editor-heading');
    editor.appendChild(make('h3', 'eopi-section-title', 'Monte seu post-it'));
    var editorHeading = editor.querySelector('h3');
    editorHeading.id = 'eopi-editor-heading';

    var titleField = make('div', 'eo-field eopi-field');
    var titleLabelRow = make('div', 'eopi-label-row');
    var titleLabel = make('label', 'eo-label', 'Título');
    titleLabel.htmlFor = 'eopi-title';
    titleLabelRow.appendChild(titleLabel);
    els.titleCount = make('span', 'eopi-counter', '0/60');
    titleLabelRow.appendChild(els.titleCount);
    titleField.appendChild(titleLabelRow);
    els.title = make('input', 'eopi-input');
    els.title.type = 'text';
    els.title.id = 'eopi-title';
    els.title.maxLength = 60;
    els.title.placeholder = 'Ex.: Fotossíntese';
    els.title.autocomplete = 'off';
    titleField.appendChild(els.title);
    titleField.appendChild(make('p', 'eo-note eopi-help', 'Até 60 caracteres.'));
    editor.appendChild(titleField);

    els.author = make('input', 'eopi-input');
    els.author.type = 'hidden';

    var textField = make('div', 'eo-field eopi-field');
    var textLabelRow = make('div', 'eopi-label-row');
    var textLabel = make('label', 'eo-label', 'Resumo');
    textLabel.htmlFor = 'eopi-text';
    textLabelRow.appendChild(textLabel);
    els.textCount = make('span', 'eopi-counter', '0/400');
    textLabelRow.appendChild(els.textCount);
    textField.appendChild(textLabelRow);
    els.text = make('textarea', 'eopi-textarea');
    els.text.id = 'eopi-text';
    els.text.maxLength = 400;
    els.text.rows = 8;
    els.text.placeholder = 'Cole ou escreva os pontos essenciais...';
    textField.appendChild(els.text);
    textField.appendChild(make('p', 'eo-note eopi-help', 'Aceita bullets e conversão de LaTeX simples ao colar.'));
    editor.appendChild(textField);

    var colorField = make('div', 'eo-field eopi-field');
    colorField.appendChild(make('p', 'eo-label', 'Cor do post-it'));
    var areaTitle = make('p', 'eo-note eopi-group-label', 'Áreas do ENEM');
    colorField.appendChild(areaTitle);
    var areaColors = make('div', 'eopi-color-grid');
    var otherTitle = make('p', 'eo-note eopi-group-label eopi-other-label', 'Outras cores');
    var otherColors = make('div', 'eopi-color-grid');
    els.colorButtons = [];
    COLORS.forEach(function (color) {
      var colorButton = makeColorButton(color);
      els.colorButtons.push(colorButton);
      if (color.area) {
        areaColors.appendChild(colorButton);
      } else {
        otherColors.appendChild(colorButton);
      }
    });
    colorField.appendChild(areaColors);
    colorField.appendChild(otherTitle);
    colorField.appendChild(otherColors);
    els.labelHint = make('p', 'eo-note eopi-help', 'As quatro áreas usam automaticamente o nome da área.');
    colorField.appendChild(els.labelHint);
    editor.appendChild(colorField);

    var labelField = make('div', 'eo-field eopi-field');
    els.labelField = labelField;
    var labelLabelRow = make('div', 'eopi-label-row');
    var labelLabel = make('label', 'eo-label', 'Etiqueta');
    labelLabel.htmlFor = 'eopi-label';
    labelLabelRow.appendChild(labelLabel);
    els.labelCount = make('span', 'eopi-counter', '0/22');
    labelLabelRow.appendChild(els.labelCount);
    labelField.appendChild(labelLabelRow);
    els.label = make('input', 'eopi-input');
    els.label.type = 'text';
    els.label.id = 'eopi-label';
    els.label.maxLength = 22;
    els.label.placeholder = 'Ex.: Conceito-chave';
    els.label.autocomplete = 'off';
    labelField.appendChild(els.label);
    labelField.appendChild(make('p', 'eo-note eopi-help', 'Use uma etiqueta curta para cores fora das áreas.'));
    editor.appendChild(labelField);

    var formatField = make('div', 'eo-field eopi-field');
    formatField.appendChild(make('p', 'eo-label', 'Formato da imagem'));
    var formats = make('div', 'eopi-format-grid');
    els.formatButtons = [];
    [FORMATS.retrato, FORMATS.quadrado, FORMATS.story].forEach(function (format) {
      var formatButton = makeFormatButton(format);
      els.formatButtons.push(formatButton);
      formats.appendChild(formatButton);
    });
    formatField.appendChild(formats);
    editor.appendChild(formatField);

    var actions = make('div', 'eo-actions eopi-actions');
    els.export = make('button', 'eo-btn eo-primary eopi-export', 'Baixar PNG');
    els.export.type = 'button';
    els.export.setAttribute('aria-label', 'Baixar post-it em PNG');
    els.export.addEventListener('click', exportCanvas);
    actions.appendChild(els.export);
    els.copy = make('button', 'eo-btn eo-white eopi-copy', 'Copiar pedido para IA');
    els.copy.type = 'button';
    els.copy.setAttribute('aria-label', 'Copiar pedido de resumo para IA');
    els.copy.addEventListener('click', copyAiPrompt);
    actions.appendChild(els.copy);
    els.new = make('button', 'eo-btn eo-white eopi-new', 'Começar outro');
    els.new.type = 'button';
    els.new.addEventListener('click', startAnother);
    actions.appendChild(els.new);
    editor.appendChild(actions);

    els.conversion = make('p', 'eo-msg eopi-message', '');
    els.conversion.hidden = true;
    els.conversion.setAttribute('role', 'status');
    editor.appendChild(els.conversion);
    layout.appendChild(editor);

    var preview = make('section', 'eo-box eo-preview eo-stack eopi-preview');
    preview.setAttribute('aria-labelledby', 'eopi-preview-heading');
    var previewTop = make('div', 'eopi-preview-top');
    var previewHeading = make('h3', 'eopi-section-title', 'Prévia atual');
    previewHeading.id = 'eopi-preview-heading';
    previewTop.appendChild(previewHeading);
    els.formatInfo = make('p', 'eo-note eopi-format-info', '');
    previewTop.appendChild(els.formatInfo);
    preview.appendChild(previewTop);
    var canvasWrap = make('div', 'eopi-canvas-wrap');
    els.canvas = make('canvas', 'eopi-canvas');
    els.canvas.id = 'eopi-canvas';
    els.canvas.setAttribute('role', 'img');
    canvasWrap.appendChild(els.canvas);
    preview.appendChild(canvasWrap);
    els.previewError = make('p', 'eo-msg eopi-error', '');
    els.previewError.hidden = true;
    els.previewError.setAttribute('role', 'alert');
    preview.appendChild(els.previewError);
    els.overflow = make('p', 'eo-msg eopi-overflow', '');
    els.overflow.hidden = true;
    els.overflow.setAttribute('role', 'alert');
    preview.appendChild(els.overflow);
    preview.appendChild(make('p', 'eo-note eopi-preview-note', 'A exportação usa exatamente as dimensões indicadas acima.'));
    layout.appendChild(preview);
    shell.appendChild(layout);
    mount.appendChild(shell);

    function bindField(field, key) {
      field.addEventListener('input', function () {
        state[key] = field.value;
        saveDraft();
        updateCounts();
        render();
      });
      field.addEventListener('paste', function () {
        handlePaste(field, key);
      });
    }
    bindField(els.title, 'title');
    bindField(els.author, 'author');
    bindField(els.text, 'text');
    bindField(els.label, 'label');
    setInputValues();
    render();
  }

  function syncFromDraftAndRender() {
    var before = {
      title: state.title,
      text: state.text,
      label: state.label,
      author: state.author,
      color: state.color,
      fmt: state.fmt
    };
    readDraft();
    if (before.title !== state.title || before.text !== state.text || before.label !== state.label || before.author !== state.author || before.color !== state.color || before.fmt !== state.fmt) {
      setInputValues();
    }
    render();
  }

  readDraft();
  try {
    build();
    mount.setAttribute('data-eopi-ready', '1');
  } catch (error) {
    try {
      mount.replaceChildren(make('p', 'eo-msg eopi-error', 'Não foi possível abrir o Post-it agora.'));
    } catch (ignore) {
      /* O host continua funcional mesmo se a montagem falhar. */
    }
    return;
  }

  root.addEventListener('eo:tool', function (event) {
    if (event && event.detail && event.detail.tool === 'postit') {
      syncFromDraftAndRender();
    }
  });

  try {
    if (document.fonts && document.fonts.load) {
      Promise.all([
        document.fonts.load('400 60px Anton'),
        document.fonts.load('500 30px Montserrat'),
        document.fonts.load('700 30px Montserrat'),
        document.fonts.load('800 30px Montserrat')
      ]).then(render, render);
      if (document.fonts.ready) {
        document.fonts.ready.then(render, render);
      }
    }
  } catch (ignore) {
    render();
  }
  window.setTimeout(function () {
    try {
      render();
    } catch (ignore) {
      /* Fontes e canvas são opcionais para a continuidade do host. */
    }
  }, 1500);
}());

} catch(error) {
var mount=document.getElementById("eo-postit"); if(mount)mount.textContent="Não foi possível iniciar esta ferramenta. O conteúdo das outras ferramentas não foi alterado. As outras ferramentas continuam disponíveis."; if(window.console)console.error("Oficina: postit",error);
}

try {
(function () {
  'use strict';
  var root = document.getElementById('eo-app'), H = root && root._eo, mount = document.getElementById('eo-cornell');
  if (!H || !mount || mount.dataset.eocReady === 'true') return;
  mount.dataset.eocReady = 'true';
  var INK = '#0D1B36', MUTED = '#5B6478', W = 1240, PH = 1754, EXPORT_SCALE = 1.5;
  var LIMITS = { titulo: 70, topicos: 400, anotacoes: 1600, resumo: 500 };
  var BOX = {
    titulo: { fill: '#E3F6E8', line: '#2E8B57', label: 'Título' },
    topicos: { fill: '#FCE4E6', line: '#C2414F', label: 'Tópicos' },
    anotacoes: { fill: '#DDF5F7', line: '#13878F', label: 'Anotações' },
    resumo: { fill: '#FBF4D3', line: '#9A7A00', label: 'Resumo' }
  };
  var draft = H.getDraft('cornell') || { titulo: '', topicos: '', anotacoes: '', resumo: '', tinta: 'normal' };
  var esc = H.escape, timer = 0, busy = false;
  var areaOptions = H.areas.map(function (a) { return '<option value="' + esc(a.key) + '">' + esc(a.name) + '</option>'; }).join('');
  function counter(id, max) { return '<span class="eocn-count" id="' + id + '-count" aria-live="polite">0/' + max + '</span>'; }
  mount.innerHTML =
    '<div class="eocn-heading"><span class="eo-kicker">ANOTE E RESUMA</span><h2>Método Cornell</h2>' +
    '<p class="eo-note eocn-lead">Divida a folha em quatro partes: anotações à direita, palavras-chave à esquerda e um resumo no fim. Depois, cubra as anotações e use as palavras-chave como perguntas: é assim que a revisão vira treino.</p></div>' +
    '<div class="eo-grid"><div class="eo-box eo-stack">' +
    '<details class="eocn-pick"><summary>Começar por um assunto do Enem</summary><div class="eo-stack">' +
    '<div><label class="eo-label" for="eocn-area">Área</label><select id="eocn-area">' + areaOptions + '</select></div>' +
    '<div><label class="eo-label" for="eocn-subject">Assunto</label><select id="eocn-subject"></select></div>' +
    '<div class="eo-actions"><button type="button" class="eo-btn eo-white" id="eocn-use">Usar como título</button></div></div></details>' +
    '<div><label class="eo-label" for="eocn-titulo">Título ' + counter('eocn-titulo', LIMITS.titulo) + '</label><input id="eocn-titulo" maxlength="' + LIMITS.titulo + '" autocomplete="off" placeholder="Ex.: Funções do 1º grau"></div>' +
    '<div><label class="eo-label" for="eocn-anotacoes">Anotações <span>(conceitos, fórmulas, exemplos)</span> ' + counter('eocn-anotacoes', LIMITS.anotacoes) + '</label><textarea id="eocn-anotacoes" rows="8" maxlength="' + LIMITS.anotacoes + '" placeholder="Anote as ideias principais com frases curtas. Uma ideia por linha."></textarea></div>' +
    '<div><label class="eo-label" for="eocn-topicos">Tópicos <span>(palavras-chave ou perguntas, uma por linha)</span> ' + counter('eocn-topicos', LIMITS.topicos) + '</label><textarea id="eocn-topicos" rows="5" maxlength="' + LIMITS.topicos + '" placeholder="Ex.: O que é coeficiente angular?"></textarea></div>' +
    '<div><label class="eo-label" for="eocn-resumo">Resumo <span>(com as suas palavras)</span> ' + counter('eocn-resumo', LIMITS.resumo) + '</label><textarea id="eocn-resumo" rows="4" maxlength="' + LIMITS.resumo + '" placeholder="Em duas ou três frases, o que você entendeu?"></textarea></div>' +
    '<fieldset class="eocn-ink"><legend class="eo-label">Impressão</legend><label><input type="radio" name="eocn-ink" value="normal"> Normal, colorida</label><label><input type="radio" name="eocn-ink" value="eco"> Economia de tinta</label></fieldset>' +
    '<div class="eo-actions"><button type="button" class="eo-btn eo-primary" id="eocn-pdf">Baixar PDF</button><button type="button" class="eo-btn eo-white" id="eocn-clear">Limpar</button></div>' +
    '<p class="eo-note">Campos vazios saem pautados, para escrever à mão. Imprima em A4, na escala 100% (tamanho real). <a href="/metodo-cornell-para-o-enem/">Por que funciona: leia sobre o Método Cornell</a>.</p>' +
    '</div><div class="eo-preview eocn-preview"><canvas id="eocn-canvas" width="' + W + '" height="' + PH + '" role="img" aria-label="Prévia da folha do Método Cornell"></canvas><p class="eo-note eocn-center">Prévia da folha em A4.</p></div></div>';
  var $ = function (id) { return mount.querySelector('#' + id); };
  var f = { titulo: $('eocn-titulo'), topicos: $('eocn-topicos'), anotacoes: $('eocn-anotacoes'), resumo: $('eocn-resumo') };
  var canvas = $('eocn-canvas');
  var inks = Array.prototype.slice.call(mount.querySelectorAll('input[name="eocn-ink"]'));
  Object.keys(f).forEach(function (k) { f[k].value = typeof draft[k] === 'string' ? draft[k] : ''; });
  inks.forEach(function (r) { r.checked = r.value === (draft.tinta === 'eco' ? 'eco' : 'normal'); });
  function ink() { var c = inks.find(function (r) { return r.checked; }); return c ? c.value : 'normal'; }
  function values() { return { titulo: f.titulo.value.trim(), topicos: f.topicos.value.trim(), anotacoes: f.anotacoes.value.trim(), resumo: f.resumo.value.trim(), tinta: ink() }; }
  function save() { var v = values(); H.setDraft('cornell', { titulo: f.titulo.value, topicos: f.topicos.value, anotacoes: f.anotacoes.value, resumo: f.resumo.value, tinta: v.tinta }); }
  function counts() { ['titulo', 'topicos', 'anotacoes', 'resumo'].forEach(function (k) { var el = $('eocn-' + k + '-count'); if (el) el.textContent = f[k].value.length + '/' + LIMITS[k]; }); }
  function fillSubjects() {
    var key = $('eocn-area').value;
    $('eocn-subject').innerHTML = H.topics.filter(function (t) { return t.areaKey === key; }).map(function (t) {
      var label = t.title.length > 80 ? t.title.slice(0, 78) + '…' : t.title;
      return '<option value="' + esc(t.id) + '">' + esc(label) + '</option>';
    }).join('');
  }
  fillSubjects();
  function wrap(ctx, text, maxW) {
    var out = [];
    String(text).split('\n').forEach(function (para) {
      para = para.replace(/\s+/g, ' ').trim();
      if (!para) { out.push(''); return; }
      var words = para.split(' '), line = '';
      words.forEach(function (word) {
        while (ctx.measureText(word).width > maxW && word.length > 1) {
          var cut = word.length - 1;
          while (cut > 1 && ctx.measureText(word.slice(0, cut) + '-').width > maxW) cut--;
          if (line) { out.push(line); line = ''; }
          out.push(word.slice(0, cut) + '-'); word = word.slice(cut);
        }
        var test = line ? line + ' ' + word : word;
        if (line && ctx.measureText(test).width > maxW) { out.push(line); line = word; } else line = test;
      });
      if (line) out.push(line);
    });
    while (out.length && out[out.length - 1] === '') out.pop();
    return out;
  }
  function round(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
  }
  function panel(ctx, eco, key, x, y, w, h, text, maxSize) {
    var b = BOX[key];
    round(ctx, x, y, w, h, 14); ctx.fillStyle = eco ? '#FFFFFF' : b.fill; ctx.fill();
    ctx.lineWidth = eco ? 2 : 2.5; ctx.strokeStyle = eco ? '#8A93A6' : b.line; ctx.stroke();
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = eco ? INK : b.line; ctx.font = '400 34px Anton, Impact, sans-serif'; ctx.fillText(b.label.toUpperCase(), x + 22, y + 46);
    var top = y + 62, bottom = y + h - 14, inner = w - 44, size = maxSize, lh = Math.round(maxSize * 1.75), lines = [];
    ctx.font = '600 ' + size + 'px Montserrat, sans-serif';
    if (text) {
      for (; size >= 16; size -= 1) {
        ctx.font = '600 ' + size + 'px Montserrat, sans-serif'; lh = Math.round(size * 1.75);
        lines = wrap(ctx, text, inner);
        if (lines.length * lh <= bottom - top) break;
      }
      if (size < 16) { size = 16; lh = 28; ctx.font = '600 16px Montserrat, sans-serif'; var max = Math.floor((bottom - top) / lh); if (lines.length > max) { lines = lines.slice(0, max); lines[max - 1] = lines[max - 1].replace(/\s*\S*$/, '') + '…'; } }
    }
    ctx.strokeStyle = eco ? '#D5D9E2' : 'rgba(13,27,54,.14)'; ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (var ly = top + lh; ly <= bottom; ly += lh) { ctx.moveTo(x + 22, Math.round(ly) + 0.5); ctx.lineTo(x + w - 22, Math.round(ly) + 0.5); }
    ctx.stroke();
    ctx.fillStyle = INK; ctx.font = '600 ' + size + 'px Montserrat, sans-serif';
    lines.forEach(function (l, i) { ctx.fillText(l, x + 22, top + (i + 1) * lh - Math.round(lh * 0.24)); });
  }
  function drawPage(cv, scale) {
    var v = values(), eco = v.tinta === 'eco';
    cv.width = Math.round(W * scale); cv.height = Math.round(PH * scale);
    var ctx = cv.getContext('2d'); ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, W, PH);
    ctx.textAlign = 'center'; ctx.fillStyle = INK;
    ctx.font = '400 64px Anton, Impact, sans-serif'; ctx.fillText('MÉTODO CORNELL', W / 2, 140);
    ctx.fillStyle = MUTED; ctx.font = '600 20px Montserrat, sans-serif'; ctx.fillText('Anote · Destaque · Resuma · Revise', W / 2, 176);
    var L = 70, R = W - 70, gap = 22;
    round(ctx, L, 206, R - L, 120, 14); ctx.fillStyle = eco ? '#FFFFFF' : BOX.titulo.fill; ctx.fill(); ctx.lineWidth = eco ? 2 : 2.5; ctx.strokeStyle = eco ? '#8A93A6' : BOX.titulo.line; ctx.stroke();
    ctx.textAlign = 'left'; ctx.fillStyle = eco ? INK : BOX.titulo.line; ctx.font = '400 30px Anton, Impact, sans-serif'; ctx.fillText('TÍTULO', L + 22, 248);
    ctx.fillStyle = INK; ctx.textAlign = 'left';
    var tmax = R - L - 44, tsize = 40;
    for (; tsize >= 28; tsize -= 2) { ctx.font = '700 ' + tsize + 'px Montserrat, sans-serif'; if (ctx.measureText(v.titulo).width <= tmax) break; }
    if (v.titulo && tsize >= 28) ctx.fillText(v.titulo, L + 22, 302);
    else if (v.titulo) { ctx.font = '700 26px Montserrat, sans-serif'; var tl = wrap(ctx, v.titulo, tmax).slice(0, 2); tl.forEach(function (l, i) { ctx.fillText(l, L + 22, 282 + i * 32); }); }
    else { ctx.strokeStyle = eco ? '#D5D9E2' : 'rgba(13,27,54,.18)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(L + 22, 300.5); ctx.lineTo(R - 22, 300.5); ctx.stroke(); }
    var bodyTop = 326 + gap, resumoH = 300, footer = 64, bodyH = PH - footer - resumoH - gap - bodyTop - gap;
    var leftW = Math.round((R - L - gap) * 0.32);
    panel(ctx, eco, 'topicos', L, bodyTop, leftW, bodyH, v.topicos, 26);
    panel(ctx, eco, 'anotacoes', L + leftW + gap, bodyTop, R - L - leftW - gap, bodyH, v.anotacoes, 26);
    panel(ctx, eco, 'resumo', L, bodyTop + bodyH + gap, R - L, resumoH, v.resumo, 26);
    ctx.textAlign = 'center'; ctx.fillStyle = MUTED; ctx.font = '600 17px Montserrat, sans-serif';
    ctx.fillText('Para revisar: cubra as anotações e responda aos tópicos em voz alta.  ·  enemdinamico.com.br', W / 2, PH - 30);
  }
  var fontsReady = null;
  function ensureFonts() {
    if (!fontsReady) {
      fontsReady = (document.fonts && document.fonts.load) ? Promise.all(['400 64px Anton', '700 40px Montserrat', '600 26px Montserrat'].map(function (s) {
        return document.fonts.load(s).catch(function () { return null; });
      })).then(function () { return null; }) : Promise.resolve(null);
    }
    return fontsReady;
  }
  function allText() { var v = values(); return [v.titulo, v.topicos, v.anotacoes, v.resumo].join('\n'); }
  function paint() { counts(); ensureFonts().then(function () { drawPage(canvas, 1); H.checkImage(allText(), canvas); }); }
  function schedule() { clearTimeout(timer); timer = setTimeout(paint, 160); }
  function bytes(dataUrl) { var bin = atob(dataUrl.split(',')[1]), out = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i); return out; }
  function buildPdf(img, iw, ih) {
    var parts = [], offsets = [], size = 0;
    function add(p) { var u = p; if (typeof p === 'string') { u = new Uint8Array(p.length); for (var i = 0; i < p.length; i++) u[i] = p.charCodeAt(i) & 255; } parts.push(u); size += u.length; }
    function obj(id, body) { offsets[id] = size; add(id + ' 0 obj\n'); body.forEach(add); add('\nendobj\n'); }
    var content = 'q 595.28 0 0 841.89 0 0 cm /Im0 Do Q';
    add('%PDF-1.4\n%âãÏÓ\n');
    obj(1, ['<< /Type /Catalog /Pages 2 0 R >>']);
    obj(2, ['<< /Type /Pages /Kids [3 0 R] /Count 1 >>']);
    obj(3, ['<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>']);
    obj(4, ['<< /Length ' + content.length + ' >>\nstream\n' + content + '\nendstream']);
    obj(5, ['<< /Type /XObject /Subtype /Image /Width ' + iw + ' /Height ' + ih + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + img.length + ' >>\nstream\n', img, '\nendstream']);
    var xref = size, table = 'xref\n0 6\n0000000000 65535 f \n';
    for (var id = 1; id < 6; id++) table += String(offsets[id]).padStart(10, '0') + ' 00000 n \n';
    add(table); add('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n');
    return new Blob(parts, { type: 'application/pdf' });
  }
  function downloadPdf() {
    if (busy) return;
    if (!H.isContentAllowed(allText())) { H.contentWarning(); return; }
    busy = true; var button = $('eocn-pdf'); button.disabled = true; button.textContent = 'Gerando PDF…';
    ensureFonts().then(function () {
      var off = document.createElement('canvas');
      drawPage(off, EXPORT_SCALE);
      var blob = buildPdf(bytes(off.toDataURL('image/jpeg', 0.92)), off.width, off.height);
      var v = values(), name = 'cornell-' + H.slug(v.titulo || 'em-branco') + (v.tinta === 'eco' ? '-economia' : '') + '.pdf';
      var url = URL.createObjectURL(blob), a = document.createElement('a');
      a.href = url; a.download = name; a.rel = 'noopener'; a.style.display = 'none'; root.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 30000);
      H.notify('PDF baixado. Imprima em A4, na escala 100% (tamanho real).');
    }).catch(function () { H.notify('Não foi possível gerar o PDF neste navegador. Tente novamente ou use outro navegador.'); })
      .then(function () { busy = false; button.disabled = false; button.textContent = 'Baixar PDF'; });
  }
  Object.keys(f).forEach(function (k) { f[k].addEventListener('input', function () { save(); schedule(); }); });
  inks.forEach(function (r) { r.addEventListener('change', function () { save(); paint(); }); });
  $('eocn-area').addEventListener('change', fillSubjects);
  mount.addEventListener('click', function (event) {
    var b = event.target.closest('button');
    if (!b || !mount.contains(b)) return;
    if (b.id === 'eocn-use') {
      var t = H.byId[$('eocn-subject').value];
      if (t) { f.titulo.value = t.title.length > LIMITS.titulo ? t.title.slice(0, LIMITS.titulo - 1) + '…' : t.title; save(); paint(); f.anotacoes.focus(); H.notify('Assunto colocado no título. Agora, as anotações.'); }
    } else if (b.id === 'eocn-clear') {
      ['titulo', 'topicos', 'anotacoes', 'resumo'].forEach(function (k) { f[k].value = ''; });
      save(); paint(); f.titulo.focus(); H.notify('Folha limpa.');
    } else if (b.id === 'eocn-pdf') downloadPdf();
  });
  if (H.active === 'cornell' && H.incomingSubject && H.byId[H.incomingSubject] && !f.titulo.value.trim()) { var it = H.byId[H.incomingSubject]; f.titulo.value = it.title.slice(0, LIMITS.titulo); save(); }
  root.addEventListener('eo:tool', function (event) { if (event.detail && event.detail.tool === 'cornell') paint(); });
  paint();
}());
} catch (error) {
var mountC = document.getElementById('eo-cornell'); if (mountC) mountC.textContent = 'Não foi possível iniciar o Método Cornell. As outras ferramentas da Oficina não foram alteradas.'; if (window.console) console.error('Oficina: cornell', error);
}

;
try {
(function () {
  'use strict';
  var root = document.getElementById('eo-app'), H = root && root._eo, mount = document.getElementById('eo-quadrinho');
  if (!H || !mount) return;

  var INK = '#0D1B36';
  var BASE = 'https://enemdinamico.com.br/wp-content/uploads/2026/11/';
  var ARTES = {
    l: BASE + 'quadrinho-dinamo-edi-linguagens.png',
    h: BASE + 'quadrinho-dinamo-edi-humanas.png',
    n: BASE + 'quadrinho-dinamo-edi-natureza.png',
    m: BASE + 'quadrinho-dinamo-edi-matematica.png'
  };
  var LETRA = { linguagens: 'l', humanas: 'h', natureza: 'n', matematica: 'm' };
  var QUESTIONS = [
    'EDi, me explica rapidinho:',
    'Me dá um exemplo do dia a dia sobre:',
    'Como isso costuma cair no Enem?',
    'Qual é a pegadinha da prova em:',
    'Se eu tivesse que lembrar de uma coisa só sobre:'
  ];
  var LIMITES = { feed: 180, story: 400 };
  var imageCache = Object.create(null);

  /* Numeração igual à de Assuntos do Enem: número geral, posição no tópico e total do tópico. */
  var ITEMS = Object.create(null), ORDER = [], counts = Object.create(null), seen = Object.create(null);
  H.topics.forEach(function (t) { var key = t.areaKey + '|' + t.topic; counts[key] = (counts[key] || 0) + 1; });
  H.topics.forEach(function (t, i) {
    var key = t.areaKey + '|' + t.topic, area = H.areas.find(function (a) { return a.key === t.areaKey; }) || H.areas[0];
    seen[key] = (seen[key] || 0) + 1;
    ITEMS[t.id] = {
      id: t.id, number: i + 1, index: seen[key] - 1, topicCount: counts[key],
      area: { k: area.key, l: LETRA[area.key] || 'l', nome: area.name },
      topic: t.topic, txt: t.title, explanation: t.explanation || '', group: t.group || ''
    };
    ORDER.push(t.id);
  });

  var draft = H.getDraft('quadrinho') || {};
  var S = {
    subject: ITEMS[draft.subject] ? draft.subject : '',
    filter: typeof draft.filter === 'string' ? draft.filter : '',
    search: typeof draft.search === 'string' ? draft.search : '',
    text: typeof draft.text === 'string' ? draft.text.slice(0, LIMITES.story) : '',
    name: typeof draft.name === 'string' ? draft.name.slice(0, 30) : '',
    format: draft.format === 'story' ? 'story' : 'feed',
    question: typeof draft.question === 'number' ? draft.question % QUESTIONS.length : 0
  };
  var pending = S.subject, timer = 0, serial = 0, lastCanvas = null;
  var normalize = function (s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };

  mount.innerHTML = '<div class="eoc-heading"><span class="eoc-kicker">PERGUNTE · EXPLIQUE · COMPARTILHE</span><h2>Quadrinhos: hoje quem explica é você</h2><p class="eo-note">Escolha um assunto. O Dínamo faz a pergunta e você responde no balão do EDi, com suas palavras. Explicar é um dos jeitos mais eficientes de descobrir o que você já entendeu.</p></div>' +
    '<div class="eo-grid"><div class="eo-box eo-stack">' +
    '<details class="eoc-subjects" open><summary>1. Escolha o assunto</summary><div class="eo-stack">' +
    '<div><label class="eo-label" for="eoq-area">Área</label><select id="eoq-area"><option value="">Todas as áreas</option>' + H.areas.map(function (a) { return '<option value="' + a.key + '">' + a.name + '</option>'; }).join('') + '</select></div>' +
    '<div><label class="eo-label" for="eoq-subject">Assunto</label><select id="eoq-subject"></select><p class="eo-note" id="eoq-count"></p></div>' +
    '<div class="eo-actions"><button type="button" class="eo-btn eo-white" id="eoq-random">Sortear um assunto</button></div>' +
    '</div></details>' +
    '<details class="eoq-explain" id="eoq-explain-box" hidden><summary>Rever a explicação do assunto antes de escrever</summary><p class="eo-note" id="eoq-explain"></p></details>' +
    '<fieldset><legend>2. Formato</legend><div class="eoc-chips"><button type="button" class="eo-chip" data-eoq-format="feed" aria-pressed="false">Feed 4:5</button><button type="button" class="eo-chip" data-eoq-format="story" aria-pressed="false">Story 9:16 · texto maior</button></div></fieldset>' +
    '<div><div class="eoq-row"><span class="eo-label">3. Pergunta do Dínamo</span><button type="button" class="eo-btn eo-white eoq-small" id="eoq-question">Outra pergunta</button></div><p class="eo-note" id="eoq-question-text"></p></div>' +
    '<div><label class="eo-label" for="eoq-text">4. Sua explicação (balão do EDi) <span id="eoq-counter"></span></label><textarea id="eoq-text" rows="5" maxlength="400" placeholder="Explique com as suas palavras, como se fosse para um amigo."></textarea><p class="eo-msg eoc-overflow" id="eoq-warning" role="status" hidden></p></div>' +
    '<div class="eo-actions"><button type="button" class="eo-btn eo-white" id="eoq-feedback">Conferir com a IA</button><button type="button" class="eo-btn eo-white" id="eoq-clear">Começar outro</button></div>' +
    '<p class="eo-note">“Conferir com a IA” copia um pedido de correção com a sua explicação para você colar na IA que escolher. Nada é enviado automaticamente.</p>' +
    '</div><div class="eo-preview eoc-preview"><p class="eo-note eoq-loading" id="eoq-loading">Escolha um assunto para ver a prévia.</p><canvas id="eoq-canvas" width="1121" height="1403" role="img" aria-label="Prévia do quadrinho" hidden></canvas>' +
    '<div class="eo-actions eoc-downloads"><button type="button" class="eo-btn eo-primary" id="eoq-download" disabled>Baixar imagem</button><button type="button" class="eo-btn eo-white" id="eoq-share" hidden disabled>Compartilhar</button></div>' +
    '<p class="eo-note">A arte do Dínamo e do EDi muda de cor conforme a área do assunto.</p></div></div>';

  var $ = function (id) { return mount.querySelector('#' + id); };
  var cv = $('eoq-canvas');

  function save() { H.setDraft('quadrinho', S); }
  function current() { return ITEMS[S.subject] || null; }

  function choices() {
    var query = normalize(S.search);
    var list = H.topics.filter(function (t) { return (!S.filter || t.areaKey === S.filter) && (!query || normalize(t.title + ' ' + t.topic + ' ' + t.group).indexOf(query) >= 0); });
    var html = '<option value="">Selecione um assunto</option>', cur = H.topics.find(function (t) { return t.id === pending; });
    if (cur && !list.some(function (x) { return x.id === pending; })) html += '<optgroup label="Seleção mantida"><option value="' + cur.id + '">' + H.escape(cur.areaName + ' · ' + cur.title) + '</option></optgroup>';
    H.areas.forEach(function (a) {
      var group = list.filter(function (t) { return t.areaKey === a.key; });
      if (group.length) html += '<optgroup label="' + a.name + '">' + group.map(function (t) { return '<option value="' + t.id + '">' + H.escape((t.group ? t.group + ' · ' : '') + t.title) + '</option>'; }).join('') + '</optgroup>';
    });
    $('eoq-subject').innerHTML = html; $('eoq-subject').value = pending;
    $('eoq-count').textContent = list.length + ' de ' + H.topics.length + ' assuntos nesta busca.';
  }

  /* ---------- Desenho (mesma arte e mesmo layout do quadrinho de Assuntos do Enem) ---------- */
  function rounded(c, x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function wrap(c, text, max) {
    var output = [];
    String(text == null ? '' : text).split('\n').forEach(function (paragraph) {
      var words = paragraph.split(/\s+/).filter(Boolean);
      if (!words.length) { output.push(''); return; }
      var pieces = [];
      words.forEach(function (word) {
        if (c.measureText(word).width <= max) { pieces.push(word); return; }
        var part = '';
        for (var i = 0; i !== word.length; i += 1) {
          var candidate = part + word.charAt(i);
          if (part && c.measureText(candidate).width > max) { pieces.push(part); part = word.charAt(i); } else part = candidate;
        }
        if (part) pieces.push(part);
      });
      var line = '';
      pieces.forEach(function (piece) {
        var candidate = line ? line + ' ' + piece : piece;
        if (line && c.measureText(candidate).width > max) { output.push(line); line = piece; } else line = candidate;
      });
      if (line) output.push(line);
    });
    return output.length ? output : [''];
  }
  function fit(c, text, weight, initial, minimum, maxWidth, height, lineHeight) {
    for (var size = initial; size >= minimum; size -= 2) {
      c.font = weight + ' ' + size + 'px Montserrat, sans-serif';
      var lines = wrap(c, text, maxWidth);
      if (!height || lines.length * size * lineHeight <= height) return { size: size, lines: lines };
    }
    c.font = weight + ' ' + minimum + 'px Montserrat, sans-serif';
    return { size: minimum, lines: wrap(c, text, maxWidth) };
  }
  function centerLines(c, result, cx, cy, lineHeight) {
    var height = result.lines.length * result.size * lineHeight, first = cy - height / 2 + result.size * lineHeight / 2;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    result.lines.forEach(function (line, i) { c.fillText(line, cx, first + i * result.size * lineHeight); });
  }
  function shortText(text) {
    var out = String(text).split(':')[0].split(' — ')[0].trim();
    if (out.length > 70) { out = out.slice(0, 70); var cut = out.lastIndexOf(' '); if (cut > 40) out = out.slice(0, cut); out = out.replace(/[,;\s]+$/, '') + '…'; }
    return out;
  }
  function credit() { return 'Quadrinho gerado pelo estudante'; }
  function findBubble(data, W, Hh, sx, sy) {
    if (!data) return null;
    var scale = 3, gw = Math.ceil(W / scale), gh = Math.ceil(Hh / scale), visited = new Uint8Array(gw * gh);
    function white(gx, gy) { var i = ((gy * scale) * W + gx * scale) * 4; return Math.min(data[i], data[i + 1], data[i + 2]) > 222; }
    function inside(x, y) { return x >= 0 && y >= 0 && x !== gw && y !== gh && x < gw && y < gh; }
    var x0 = Math.round(sx / scale), y0 = Math.round(sy / scale), found = false;
    for (var radius = 0; radius !== 40 && !found; radius += 2) {
      for (var angle = 0; angle !== 16; angle += 1) {
        var tx = Math.round(x0 + radius * Math.cos(angle * Math.PI / 8)), ty = Math.round(y0 + radius * Math.sin(angle * Math.PI / 8));
        if (inside(tx, ty) && white(tx, ty)) { x0 = tx; y0 = ty; found = true; break; }
      }
    }
    if (!found) return null;
    var minx = {}, maxx = {}, stack = [x0 + y0 * gw], count = 0;
    visited[stack[0]] = 1;
    while (stack.length) {
      var index = stack.pop(), gx = index % gw, gy = (index - gx) / gw;
      count += 1;
      if (count > gw * gh * 0.3) return null;
      if (!(gy in minx) || minx[gy] > gx) minx[gy] = gx;
      if (!(gy in maxx) || gx > maxx[gy]) maxx[gy] = gx;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (v) {
        var nx = gx + v[0], ny = gy + v[1];
        if (!inside(nx, ny)) return;
        var next = nx + ny * gw;
        if (visited[next]) return;
        visited[next] = 1;
        if (white(nx, ny)) stack.push(next);
      });
    }
    var maxWidth = 0, ys = Object.keys(minx).map(Number);
    ys.forEach(function (row) { maxWidth = Math.max(maxWidth, maxx[row] - minx[row]); });
    var top = 1e9, bottom = -1, centers = 0, rows = 0;
    ys.forEach(function (row) {
      if (maxx[row] - minx[row] >= maxWidth * 0.6) { top = Math.min(top, row); bottom = Math.max(bottom, row); centers += (minx[row] + maxx[row]) / 2; rows += 1; }
    });
    if (!rows || maxWidth * scale < 120) return null;
    return { cx: centers / rows * scale, cy: (top + bottom) / 2 * scale, w: maxWidth * scale * 0.7, h: (bottom - top) * scale * 0.82 };
  }
  function drawStory(base, text, empty) {
    var W = base.width, Hh = base.height, ky = Hh / 1403, kx = W / 1121;
    var H2 = Math.round(W * 16 / 9), extra = H2 - Hh, cut = Math.round(1272 * ky);
    var out = document.createElement('canvas'); out.width = W; out.height = H2;
    var c = out.getContext('2d');
    c.drawImage(base, 0, 0, W, cut, 0, 0, W, cut);
    c.drawImage(base, 0, cut, W, 2, 0, cut, W, extra + 2);
    c.drawImage(base, 0, cut, W, Hh - cut, 0, cut + extra, W, Hh - cut);
    var x = 30 * kx, y = cut + 14 * ky, w = W - 2 * x, h = extra - 44 * ky;
    rounded(c, x, y, w, h, 30 * kx); c.fillStyle = '#FFFFFF'; c.fill(); c.lineWidth = 7 * kx; c.strokeStyle = INK; c.stroke();
    c.font = '900 ' + Math.round(30 * kx) + 'px Montserrat, sans-serif';
    var label = 'O EDi EXPLICA', lw = c.measureText(label).width + 44 * kx, lh = 54 * kx, lx = x + 34 * kx, ly = y + 30 * kx;
    rounded(c, lx, ly, lw, lh, lh / 2); c.fillStyle = '#FFD000'; c.fill(); c.lineWidth = 4 * kx; c.stroke();
    c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(label, lx + lw / 2, ly + lh / 2 + 1);
    var top = ly + lh + 22 * kx, bottom = y + h - 74 * kx;
    c.fillStyle = empty ? '#8A93A6' : INK;
    centerLines(c, fit(c, text, '700', Math.round(46 * kx), Math.round(14 * kx), w - 90 * kx, bottom - top, 1.3), W / 2, (top + bottom) / 2, 1.3);
    c.font = '500 ' + Math.round(20 * kx) + 'px Montserrat, sans-serif'; c.fillStyle = '#6B7385'; c.textAlign = 'right'; c.textBaseline = 'middle';
    c.fillText(credit(), x + w - 40 * kx, y + h - 36 * kx);
    return out;
  }
  function drawQuadrinho(img, item) {
    var W = img.naturalWidth, Hh = img.naturalHeight, kx = W / 1121, ky = Hh / 1403;
    var out = document.createElement('canvas'); out.width = W; out.height = Hh;
    var c = out.getContext('2d'); c.drawImage(img, 0, 0);
    var data = null;
    try { data = c.getImageData(0, 0, W, Hh).data; } catch (ignore) {}
    var bubbleD = findBubble(data, W, Hh, 290 * kx, 505 * ky) || { cx: 290 * kx, cy: 505 * ky, w: 370 * kx, h: 220 * ky };
    var bubbleE = findBubble(data, W, Hh, 793 * kx, 560 * ky) || { cx: 793 * kx, cy: 560 * ky, w: 390 * kx, h: 300 * ky };
    var y1 = Math.round(18 * ky), y2 = Math.round(298 * ky), x1 = Math.round(30 * kx), x2 = W - x1, colors = null;
    try { colors = c.getImageData(Math.round(22 * kx), y1, 1, y2 - y1).data; } catch (ignore2) {}
    if (colors) {
      for (var row = 0; row !== y2 - y1; row += 1) { c.fillStyle = 'rgb(' + colors[row * 4] + ',' + colors[row * 4 + 1] + ',' + colors[row * 4 + 2] + ')'; c.fillRect(x1, y1 + row, x2 - x1, 1); }
    } else { c.fillStyle = '#0145A0'; c.fillRect(x1, y1, x2 - x1, y2 - y1); }
    c.fillStyle = '#FFFFFF'; c.strokeStyle = INK; c.lineJoin = 'round';
    var areaName = item.area.nome.toUpperCase(), ref = String(item.index + 1) + '/' + String(item.topicCount);
    var areaTitle = fit(c, areaName, '900', Math.round(92 * ky), Math.round(56 * ky), 820 * kx, 104 * ky, 1.05);
    var areaWidth = c.measureText(areaTitle.lines[0]).width;
    var badgeSize = Math.round(areaTitle.size * 0.42); c.font = '900 ' + badgeSize + 'px Montserrat, sans-serif';
    var badgeWidth = c.measureText(ref).width + badgeSize * 1.3, badgeHeight = badgeSize * 1.75, gap = 22 * kx;
    var areaX = (W - (areaWidth + gap + badgeWidth)) / 2, areaY = 88 * ky;
    c.font = '900 ' + areaTitle.size + 'px Montserrat, sans-serif'; c.lineWidth = 12 * ky; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.strokeText(areaTitle.lines[0], areaX, areaY); c.fillText(areaTitle.lines[0], areaX, areaY);
    var badgeX = areaX + areaWidth + gap, badgeY = areaY - badgeHeight / 2;
    rounded(c, badgeX, badgeY, badgeWidth, badgeHeight, badgeHeight / 2); c.fillStyle = '#FFFFFF'; c.fill(); c.lineWidth = 5 * ky; c.strokeStyle = INK; c.stroke();
    c.fillStyle = INK; c.font = '900 ' + badgeSize + 'px Montserrat, sans-serif'; c.textAlign = 'center'; c.fillText(ref, badgeX + badgeWidth / 2, areaY + badgeSize * 0.04);
    var topic = fit(c, item.topic, '800', Math.round(42 * ky), Math.round(20 * ky), 980 * kx, 150 * ky, 1.18);
    c.fillStyle = '#FFFFFF'; centerLines(c, topic, W / 2, 222 * ky, 1.18);
    c.fillStyle = INK;
    var question = QUESTIONS[S.question] + '\n“' + shortText(item.txt) + '”';
    centerLines(c, fit(c, question, '700', Math.round(32 * ky), Math.round(12 * ky), bubbleD.w, bubbleD.h, 1.2), bubbleD.cx, bubbleD.cy, 1.2);
    var empty = !String(S.text || '').trim(), text = empty ? 'Escreva aqui a sua explicação…' : String(S.text).trim();
    if (S.format === 'story') {
      c.fillStyle = INK;
      centerLines(c, fit(c, 'Bora lá! A explicação está aqui embaixo.', '800', Math.round(38 * ky), Math.round(18 * ky), bubbleE.w * 0.9, bubbleE.h, 1.22), bubbleE.cx, bubbleE.cy, 1.22);
      return drawStory(out, text, empty);
    }
    c.fillStyle = empty ? '#8A93A6' : INK;
    var creditSize = Math.round(16 * ky), creditHeight = creditSize * 1.8;
    var explanation = fit(c, text, '700', Math.round(32 * ky), Math.round(11 * ky), bubbleE.w, bubbleE.h - creditHeight, 1.24);
    var explanationHeight = explanation.lines.length * explanation.size * 1.24;
    centerLines(c, explanation, bubbleE.cx, bubbleE.cy - creditHeight / 2, 1.24);
    c.font = '500 ' + creditSize + 'px Montserrat, sans-serif'; c.fillStyle = '#6B7385'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var creditText = credit(), creditWidth = c.measureText(creditText).width;
    if (creditWidth > bubbleE.w) { creditSize = Math.max(12, Math.round(creditSize * bubbleE.w / creditWidth)); c.font = '500 ' + creditSize + 'px Montserrat, sans-serif'; }
    c.fillText(creditText, bubbleE.cx, bubbleE.cy - creditHeight / 2 + explanationHeight / 2 + creditHeight * 0.62);
    return out;
  }
  function loadArt(src) {
    if (imageCache[src]) return imageCache[src];
    imageCache[src] = new Promise(function (resolve, reject) {
      var image = new Image(); image.crossOrigin = 'anonymous';
      image.onload = function () { resolve(image); };
      image.onerror = function () { delete imageCache[src]; reject(new Error('arte')); };
      image.src = src;
    });
    return imageCache[src];
  }

  /* ---------- Estado da interface ---------- */
  function userText() { return [S.text, S.name].join('\n'); }
  function tooLong() { return S.format === 'feed' && S.text.length > LIMITES.feed; }
  function setButtons(ready) {
    var ok = !!ready && !tooLong();
    $('eoq-download').disabled = !ok;
    $('eoq-share').disabled = !ok;
  }
  function updateFields() {
    var item = current();
    $('eoq-counter').textContent = '(' + S.text.length + '/400)';
    $('eoq-question-text').textContent = item ? QUESTIONS[S.question] + ' “' + shortText(item.txt) + '”' : QUESTIONS[S.question];
    mount.querySelectorAll('[data-eoq-format]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.eoqFormat === S.format)); });
    var warning = $('eoq-warning');
    warning.hidden = !tooLong();
    warning.textContent = 'O Feed aceita até 180 caracteres. Troque para Story 9:16 para baixar ou compartilhar este texto sem cortar nada.';
    var box = $('eoq-explain-box');
    box.hidden = !item;
    if (item) $('eoq-explain').textContent = item.explanation;
  }
  function paint() {
    updateFields();
    var item = current(), token = ++serial;
    if (!item) { cv.hidden = true; $('eoq-loading').hidden = false; $('eoq-loading').textContent = 'Escolha um assunto para ver a prévia.'; setButtons(false); return; }
    $('eoq-loading').hidden = false; $('eoq-loading').textContent = 'Carregando a arte do quadrinho…'; setButtons(false);
    loadArt(ARTES[item.area.l] || ARTES.l).then(function (img) {
      var fonts = document.fonts ? Promise.all(['900 92px Montserrat', '800 42px Montserrat', '700 32px Montserrat'].map(function (f) { try { return document.fonts.load(f); } catch (e) { return null; } })).catch(function () {}) : Promise.resolve();
      return fonts.then(function () { return img; });
    }).then(function (img) {
      if (token !== serial) return;
      var drawn = drawQuadrinho(img, item);
      cv.width = drawn.width; cv.height = drawn.height;
      cv.getContext('2d').drawImage(drawn, 0, 0);
      var allowed = H.checkImage(userText(), cv);
      lastCanvas = allowed ? cv : null;
      cv.hidden = false; $('eoq-loading').hidden = true;
      cv.setAttribute('aria-label', allowed ? 'Prévia do quadrinho sobre ' + item.txt : 'Prévia bloqueada por conteúdo restringido');
      if (!allowed) H.contentWarning();
      setButtons(allowed);
    }).catch(function () {
      if (token !== serial) return;
      cv.hidden = true; $('eoq-loading').hidden = false; $('eoq-loading').textContent = 'Não foi possível carregar a arte do quadrinho. Verifique a conexão e tente de novo.'; setButtons(false);
    });
  }
  function schedule() { clearTimeout(timer); timer = setTimeout(paint, 240); }
  function useSubject(id) {
    if (!ITEMS[id]) { H.notify('Escolha um assunto da lista.'); return; }
    S.subject = id; pending = id; save(); choices(); paint();
  }
  function fileName() { var item = current(); return 'quadrinho-' + (item ? item.area.k + '-' + item.number : 'enem') + (S.format === 'story' ? '-story' : '') + '.png'; }
  function feedbackPrompt() {
    var item = current();
    return 'Estou estudando para o Enem.\nÁrea: ' + item.area.nome + '\nAssunto: ' + item.topic + ' — ' + item.txt +
      '\nPergunta: ' + QUESTIONS[S.question] + ' ' + item.txt +
      '\nMinha explicação: "' + String(S.text || '').trim() + '"\n\nDiga se a minha explicação está correta, corrija o que estiver errado e diga em uma frase o que faltou. Seja breve, gentil e use linguagem simples.';
  }
  function canShare() {
    try { var f = new File([new Blob(['x'], { type: 'image/png' })], 'x.png', { type: 'image/png' }); return !!(navigator.canShare && navigator.share && navigator.canShare({ files: [f] })); } catch (e) { return false; }
  }
  if (canShare()) $('eoq-share').hidden = false;

  S.search = ''; S.name = ''; $('eoq-area').value = S.filter; $('eoq-text').value = S.text;
  choices(); paint();

  $('eoq-area').addEventListener('change', function () { S.filter = $('eoq-area').value; save(); choices(); });
  $('eoq-subject').addEventListener('change', function () { pending = $('eoq-subject').value; if (ITEMS[pending]) useSubject(pending); });
  $('eoq-text').addEventListener('input', function () { S.text = $('eoq-text').value.slice(0, LIMITES.story); save(); updateFields(); schedule(); });
  mount.addEventListener('click', function (event) {
    var b = event.target.closest('button'); if (!b || !mount.contains(b)) return;
    if (b.dataset.eoqFormat) { S.format = b.dataset.eoqFormat; save(); paint(); return; }
    if (b.id === 'eoq-use') { useSubject(pending); return; }
    if (b.id === 'eoq-random') {
      var pool = ORDER.filter(function (id) { return !S.filter || H.byId[id].areaKey === S.filter; });
      var pick = pool[Math.floor(Math.random() * pool.length)];
      if (pick) { useSubject(pick); H.notify('Assunto sorteado: ' + ITEMS[pick].txt); }
      return;
    }
    if (b.id === 'eoq-question') { S.question = (S.question + 1) % QUESTIONS.length; save(); paint(); return; }
    if (b.id === 'eoq-download') {
      if (tooLong()) { H.notify('Troque para Story 9:16 para baixar textos com mais de 180 caracteres.'); return; }
      if (!H.isContentAllowed(userText())) { H.contentWarning(); return; }
      H.downloadCanvas(lastCanvas, fileName(), true); return;
    }
    if (b.id === 'eoq-share') {
      if (tooLong() || !lastCanvas) return;
      lastCanvas.toBlob(function (blob) {
        if (!blob) return;
        try { navigator.share({ files: [new File([blob], fileName(), { type: 'image/png' })], title: 'Expliquei para o Dínamo' }).catch(function () {}); } catch (e) { H.notify('Não foi possível compartilhar agora. Você pode baixar a imagem.'); }
      }, 'image/png');
      return;
    }
    if (b.id === 'eoq-feedback') {
      if (!current()) { H.notify('Escolha um assunto antes de conferir com a IA.'); return; }
      if (!String(S.text).trim()) { H.notify('Escreva sua explicação antes de pedir a correção.'); $('eoq-text').focus(); return; }
      H.copy(feedbackPrompt(), 'Pedido copiado. Cole na IA que você escolher.'); return;
    }
    if (b.id === 'eoq-clear') {
      if (S.text && !window.confirm('Apagar sua explicação para começar outro quadrinho?')) return;
      S.text = ''; S.name = ''; $('eoq-text').value = ''; save(); paint(); $('eoq-text').focus();
    }
  });
  if (H.incomingSubject && ITEMS[H.incomingSubject]) { pending = H.incomingSubject; useSubject(pending); }
  root.addEventListener('eo:tool', function (event) { if (event.detail.tool === 'quadrinho') paint(); });
})();
} catch (error) {
  var mountQ = document.getElementById('eo-quadrinho'); if (mountQ) mountQ.textContent = 'Não foi possível iniciar os quadrinhos. As outras ferramentas da Oficina continuam disponíveis.'; if (window.console) console.error('Oficina: quadrinhos', error);
}

;
try {
(function () {
  'use strict';
  var root = document.getElementById('eo-app'), H = root && root._eo, mount = document.getElementById('eo-etiquetas');
  if (!H || !mount || mount.dataset.eoeReady === 'true') return;
  mount.dataset.eoeReady = 'true';
  var INK = '#0D1B36', MUTED = '#5B6478', W = 1240, PH = 1754;
  var MAX_ITEMS = 20, PER_PAGE = 10, MIN_COLS = 6, MAX_LINE = 200, EXPORT_SCALE = 1.5;
  var PLAN_KEY = 'enemdinamico-sorteador-v1';
  var DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  var DIA_RE = /^(dom|seg|ter|qua|qui|sex|s[aá]b)\s*[·:\-–—]\s*/i;
  var STEPS = ['Cole a folha na parede ou no caderno.', 'Estude um assunto da lista.', 'Destaque a etiqueta. O espaço vazio mostra o seu avanço.'];
  function norm(s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim(); }
  var byTitle = Object.create(null);
  H.topics.forEach(function (t) { byTitle[norm(t.title)] = t; });
  function areaOf(key) { return H.areas.find(function (a) { return a.key === key; }) || null; }
  function weekStart() {
    var date = new Date(), day = date.getDay();
    date.setDate(date.getDate() + (day === 0 ? 1 : day === 6 ? 2 : -(day - 1)));
    return String(date.getDate()).padStart(2, '0') + '/' + String(date.getMonth() + 1).padStart(2, '0');
  }
  var DEFAULT_TITLE = 'Assuntos da semana';
  var draft = H.getDraft('etiquetas') || { lista: '', titulo: DEFAULT_TITLE, semana: 'Semana de ' + weekStart(), meta: '', tinta: 'normal' };
  var page = 0, timer = 0;
  var esc = H.escape;
  var areaOptions = H.areas.map(function (a) { return '<option value="' + esc(a.key) + '">' + esc(a.name) + '</option>'; }).join('');
  mount.innerHTML =
    '<div class="eoe-heading"><span class="eo-kicker">PARA IMPRIMIR</span><h2>Etiquetas da semana</h2>' +
    '<p class="eo-note eoe-lead">Liste os assuntos, baixe o PDF e cole a folha na parede. Estudou um assunto? Destaque a etiqueta: o espaço vazio mostra o quanto você avançou.</p></div>' +
    '<div class="eo-grid"><div class="eo-box eo-stack">' +
    '<div><label class="eo-label" for="eoe-list">Assuntos da semana <span>(um por linha, até ' + MAX_ITEMS + ')</span></label>' +
    '<textarea id="eoe-list" rows="9" placeholder="Seg · Funções do 1º grau&#10;Ter · Brasil Colônia&#10;Qua · Ecologia"></textarea>' +
    '<p class="eo-msg" id="eoe-count" aria-live="polite"></p></div>' +
    '<div class="eo-actions"><button type="button" class="eo-btn eo-white" id="eoe-import">Puxar do meu cronograma</button></div>' +
    '<details class="eoe-add"><summary>Adicionar um assunto do Enem</summary><div class="eo-stack">' +
    '<div><label class="eo-label" for="eoe-area">Área</label><select id="eoe-area">' + areaOptions + '</select></div>' +
    '<div><label class="eo-label" for="eoe-subject">Assunto</label><select id="eoe-subject"></select></div>' +
    '<div class="eo-actions"><button type="button" class="eo-btn eo-white" id="eoe-add-btn">Adicionar à lista</button></div></div></details>' +
    '<div><label class="eo-label" for="eoe-title">Título da folha</label><input id="eoe-title" maxlength="40" autocomplete="off"></div>' +
    '<div><label class="eo-label" for="eoe-week">Semana</label><input id="eoe-week" maxlength="30" autocomplete="off"></div>' +
    '<div><label class="eo-label" for="eoe-goal">Meta da semana <span>(opcional)</span></label><input id="eoe-goal" maxlength="90" autocomplete="off" placeholder="Ex.: terminar a revisão de Natureza"></div>' +
    '<fieldset class="eoe-ink"><legend class="eo-label">Impressão</legend><label><input type="radio" name="eoe-ink" value="normal"> Normal, colorida</label><label><input type="radio" name="eoe-ink" value="eco"> Economia de tinta</label></fieldset>' +
    '<div class="eo-actions"><button type="button" class="eo-btn eo-primary" id="eoe-pdf">Baixar PDF</button><button type="button" class="eo-btn eo-white" id="eoe-clear">Limpar lista</button></div>' +
    '<p class="eo-note">Escreva o dia antes do assunto (Seg · , Ter · …) para ele aparecer na etiqueta. Sem assuntos, o PDF sai com etiquetas em branco para escrever à mão. Imprima em A4, na escala 100% (tamanho real). Na economia de tinta, a folha sai sem áreas coloridas.</p>' +
    '</div><div class="eo-preview eoe-preview"><canvas id="eoe-canvas" width="' + W + '" height="' + PH + '" role="img" aria-label="Prévia da folha de etiquetas"></canvas>' +
    '<div class="eo-actions eoe-pager" id="eoe-pager" hidden><button type="button" class="eo-btn eo-white eoe-small" id="eoe-prev">Folha anterior</button><span class="eo-msg" id="eoe-page"></span><button type="button" class="eo-btn eo-white eoe-small" id="eoe-next">Próxima folha</button></div>' +
    '<p class="eo-note eoe-center">Prévia da folha em A4.</p></div></div>';
  var $ = function (id) { return mount.querySelector('#' + id); };
  var list = $('eoe-list'), title = $('eoe-title'), week = $('eoe-week'), goal = $('eoe-goal'), canvas = $('eoe-canvas');
  list.value = draft.lista; title.value = draft.titulo; week.value = draft.semana; goal.value = draft.meta;
  var inkInputs = Array.prototype.slice.call(mount.querySelectorAll('input[name="eoe-ink"]'));
  inkInputs.forEach(function (r) { r.checked = r.value === (draft.tinta === 'eco' ? 'eco' : 'normal'); });
  function inkMode() { var c = inkInputs.find(function (r) { return r.checked; }); return c ? c.value : 'normal'; }
  function fillSubjects() {
    var key = $('eoe-area').value;
    $('eoe-subject').innerHTML = H.topics.filter(function (t) { return t.areaKey === key; }).map(function (t) {
      var label = t.title.length > 80 ? t.title.slice(0, 78) + '…' : t.title;
      return '<option value="' + esc(t.id) + '">' + esc(label) + '</option>';
    }).join('');
  }
  fillSubjects();
  function save() { H.setDraft('etiquetas', { lista: list.value, titulo: title.value, semana: week.value, meta: goal.value, tinta: inkMode() }); }
  function parse() {
    var lines = list.value.split('\n').map(function (l) { return l.replace(/\s+/g, ' ').trim(); }).filter(Boolean);
    var items = lines.slice(0, MAX_ITEMS).map(function (line) {
      var day = '', m = line.match(DIA_RE), text = line;
      if (m) { day = m[1].slice(0, 3); day = day.charAt(0).toUpperCase() + day.slice(1).toLowerCase(); if (day === 'Sab') day = 'Sáb'; text = line.slice(m[0].length).trim() || line; }
      if (text.length > MAX_LINE) text = text.slice(0, MAX_LINE - 1) + '…';
      return { day: day, text: text, topic: byTitle[norm(text)] || null };
    });
    return { items: items, extra: Math.max(0, lines.length - MAX_ITEMS) };
  }
  function pagesOf(items) {
    var pages = [];
    for (var i = 0; i < items.length; i += PER_PAGE) pages.push(items.slice(i, i + PER_PAGE));
    if (!pages.length) pages.push([]);
    return pages;
  }
  function allText(items) {
    return [title.value, week.value, goal.value].concat(items.map(function (it) { return it.text; })).join('\n');
  }
  function wrap(ctx, text, maxW) {
    var words = String(text).split(' '), lines = [], line = '';
    words.forEach(function (word) {
      while (ctx.measureText(word).width > maxW && word.length > 1) {
        var cut = word.length - 1;
        while (cut > 1 && ctx.measureText(word.slice(0, cut) + '-').width > maxW) cut--;
        if (line) { lines.push(line); line = ''; }
        lines.push(word.slice(0, cut) + '-'); word = word.slice(cut);
      }
      var test = line ? line + ' ' + word : word;
      if (line && ctx.measureText(test).width > maxW) { lines.push(line); line = word; } else line = test;
    });
    if (line) lines.push(line);
    return lines;
  }
  function round(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
  }
  function fit(ctx, text, font, maxW, start, min) {
    var size = start;
    while (size > min) { ctx.font = font.replace('#', size); if (ctx.measureText(text).width <= maxW) break; size -= 2; }
    ctx.font = font.replace('#', size);
    return size;
  }
  function triangle(ctx, x, y, s, dir) {
    ctx.beginPath(); ctx.moveTo(x - dir * s * 0.6, y - s); ctx.lineTo(x + dir * s * 0.8, y); ctx.lineTo(x - dir * s * 0.6, y + s); ctx.closePath(); ctx.fill();
  }
  function drawPage(cv, items, pi, total, offset, scale) {
    cv.width = Math.round(W * scale); cv.height = Math.round(PH * scale);
    var ctx = cv.getContext('2d'), eco = inkMode() === 'eco';
    function tint(c) { return eco ? '#FFFFFF' : c; }
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, W, PH);
    ctx.setLineDash([]);
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = INK;
    ctx.font = '800 20px Montserrat, sans-serif'; ctx.fillText('ENEM DINÂMICO  ·  OFICINA DE ESTUDO', W / 2, 116);
    var head = (title.value.trim() || DEFAULT_TITLE).toUpperCase();
    fit(ctx, head, '400 #px Anton, Impact, sans-serif', W - 180, 126, 56); ctx.fillText(head, W / 2, 246);
    var call = 'ESTUDOU? DESTAQUE UMA';
    ctx.font = '400 62px Anton, Impact, sans-serif'; var cw = ctx.measureText(call).width; ctx.fillText(call, W / 2, 334);
    triangle(ctx, W / 2 - cw / 2 - 42, 312, 18, 1); triangle(ctx, W / 2 + cw / 2 + 42, 312, 18, -1);
    var sub = [week.value.trim(), total > 1 ? 'Folha ' + (pi + 1) + ' de ' + total : '', 'enemdinamico.com.br'].filter(Boolean).join('  ·  ');
    ctx.fillStyle = MUTED; fit(ctx, '[ ' + sub + ' ]', '500 #px Montserrat, sans-serif', W - 180, 24, 16); ctx.fillText('[ ' + sub + ' ]', W / 2, 392);
    var y = 470, meta = goal.value.trim();
    if (meta) {
      ctx.font = '700 30px Montserrat, sans-serif';
      var ml = wrap(ctx, meta, 930).slice(0, 2);
      var bh = 74 + ml.length * 40;
      round(ctx, 120, 432, W - 240, bh, 22); ctx.fillStyle = tint('#FFF8EC'); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
      ctx.textAlign = 'left'; ctx.fillStyle = INK; ctx.font = '800 19px Montserrat, sans-serif'; ctx.fillText('META DA SEMANA', 155, 474);
      ctx.font = '700 30px Montserrat, sans-serif'; ml.forEach(function (l, i) { ctx.fillText(l, 155, 516 + i * 40); });
      y = 432 + bh + 34;
    }
    var colW3 = (W - 160) / 3;
    STEPS.forEach(function (text, i) {
      var x = 80 + i * colW3, a = H.areas[i] || H.areas[0];
      ctx.beginPath(); ctx.arc(x + 26, y + 26, 24, 0, Math.PI * 2); ctx.fillStyle = tint(a.color); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.font = '800 22px Montserrat, sans-serif'; ctx.fillText(String(i + 1), x + 26, y + 34);
      ctx.textAlign = 'left'; ctx.font = '600 22px Montserrat, sans-serif';
      wrap(ctx, text, colW3 - 84).slice(0, 3).forEach(function (l, j) { ctx.fillText(l, x + 64, y + 22 + j * 29); });
    });
    var top = Math.max(y + 140, 760), bottom = PH - 40;
    ctx.textAlign = 'center'; ctx.fillStyle = MUTED; ctx.font = '600 17px Montserrat, sans-serif';
    ctx.fillText('Corte nas linhas verticais até esta linha. Depois, é só destacar uma etiqueta.', W / 2, top - 16);
    var cols = Math.min(PER_PAGE, Math.max(MIN_COLS, items.length)), colW = (W - 80) / cols;
    ctx.strokeStyle = '#4A5160'; ctx.lineWidth = 2.5; ctx.setLineDash([14, 10]);
    ctx.beginPath(); ctx.moveTo(40, top); ctx.lineTo(W - 40, top); ctx.moveTo(40, bottom); ctx.lineTo(W - 40, bottom);
    for (var k = 0; k <= cols; k++) { ctx.moveTo(40 + k * colW, top); ctx.lineTo(40 + k * colW, bottom); }
    ctx.stroke(); ctx.setLineDash([]);
    var start = top + 100, end = bottom - 26, len = end - start;
    for (var s = 0; s < cols; s++) {
      var cx = 40 + s * colW + colW / 2, it = items[s];
      ctx.save();
      if (it) {
        var area = it.topic ? areaOf(it.topic.areaKey) : null;
        ctx.beginPath(); ctx.arc(cx, top + 50, 24, 0, Math.PI * 2); ctx.fillStyle = area ? tint(area.color) : '#FFFFFF'; ctx.fill();
        ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.font = '800 21px Montserrat, sans-serif'; ctx.fillText(String(offset + s + 1), cx, top + 58);
        var label = [it.day ? it.day.toUpperCase() : '', area ? area.name.toUpperCase() : ''].filter(Boolean).join(' · ');
        var across = colW - 26, labelH = label ? 30 : 0, size = 40, lines = [], lh = 0;
        for (; size >= 18; size -= 2) {
          ctx.font = '700 ' + size + 'px Montserrat, sans-serif';
          lines = wrap(ctx, it.text, len); lh = size * 1.18;
          if (labelH + lines.length * lh <= across) break;
        }
        if (size < 18) {
          size = 18; ctx.font = '700 18px Montserrat, sans-serif'; lh = 18 * 1.18;
          var max = Math.max(1, Math.floor((across - labelH) / lh));
          if (lines.length > max) { lines = lines.slice(0, max); lines[max - 1] = lines[max - 1].replace(/\s*\S*$/, '') + '…'; }
        }
        var block = labelH + lines.length * lh, off = -block / 2;
        ctx.translate(cx, end); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'left';
        if (label) { ctx.fillStyle = MUTED; ctx.font = '800 18px Montserrat, sans-serif'; ctx.fillText(label, 0, off + 19); }
        ctx.fillStyle = INK; ctx.font = '700 ' + size + 'px Montserrat, sans-serif';
        lines.forEach(function (l, i) { ctx.fillText(l, 0, off + labelH + i * lh + size * 0.86); });
      } else {
        ctx.beginPath(); ctx.arc(cx, top + 50, 24, 0, Math.PI * 2); ctx.setLineDash([5, 5]); ctx.strokeStyle = '#B9B3A8'; ctx.lineWidth = 2; ctx.stroke(); ctx.setLineDash([]);
        ctx.translate(cx, end); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'left'; ctx.fillStyle = '#B9B3A8'; ctx.font = '600 22px Montserrat, sans-serif'; ctx.fillText('escreva aqui', 0, 8);
      }
      ctx.restore();
    }
  }
  var fontsReady = null;
  function ensureFonts() {
    if (!fontsReady) {
      fontsReady = (document.fonts && document.fonts.load) ? Promise.all(['400 62px Anton', '800 20px Montserrat', '700 30px Montserrat', '600 22px Montserrat', '500 24px Montserrat'].map(function (f) {
        return document.fonts.load(f).catch(function () { return null; });
      })).then(function () { return null; }) : Promise.resolve(null);
    }
    return fontsReady;
  }
  function paint() {
    var parsed = parse(), pages = pagesOf(parsed.items);
    if (page >= pages.length) page = pages.length - 1;
    var count = parsed.items.length, msg = count + ' de ' + MAX_ITEMS + ' etiquetas · ' + pages.length + (pages.length > 1 ? ' folhas' : ' folha');
    if (!count) msg = 'Nenhum assunto ainda. O PDF sai com etiquetas em branco.';
    var el = $('eoe-count');
    el.textContent = parsed.extra ? msg + '. ' + parsed.extra + (parsed.extra > 1 ? ' linhas a mais ficaram de fora.' : ' linha a mais ficou de fora.') : msg;
    el.classList.toggle('eoe-warn', parsed.extra > 0);
    $('eoe-pager').hidden = pages.length < 2;
    $('eoe-page').textContent = 'Folha ' + (page + 1) + ' de ' + pages.length;
    $('eoe-prev').disabled = page === 0; $('eoe-next').disabled = page >= pages.length - 1;
    ensureFonts().then(function () {
      drawPage(canvas, pages[page], page, pages.length, page * PER_PAGE, 1);
      H.checkImage(allText(parsed.items), canvas);
    });
  }
  function schedule() { clearTimeout(timer); timer = setTimeout(paint, 160); }
  function appendLines(lines) {
    var current = list.value.split('\n').map(function (l) { return l.trim(); }).filter(Boolean);
    var seen = Object.create(null);
    current.forEach(function (l) { seen[norm(l.replace(DIA_RE, ''))] = true; });
    var added = 0;
    lines.forEach(function (l) { var key = norm(l.replace(DIA_RE, '')); if (!seen[key]) { seen[key] = true; current.push(l); added++; } });
    list.value = current.join('\n');
    save(); paint();
    return added;
  }
  function importPlan() {
    var data = null;
    try { var raw = localStorage.getItem(PLAN_KEY); data = raw ? JSON.parse(raw) : null; } catch (error) { data = null; }
    var plano = data && data.plano, lines = [];
    if (plano && Array.isArray(plano.dias)) {
      [1, 2, 3, 4, 5, 6, 0].forEach(function (d) {
        var day = plano.dias.find(function (x) { return x && x.d === d; });
        if (day && Array.isArray(day.its)) day.its.forEach(function (id) { var t = H.byId[id]; if (t) lines.push(DIAS[d] + ' · ' + t.title); });
        if (Array.isArray(plano.livres)) plano.livres.forEach(function (l) {
          if (l && l.d === d && typeof l.texto === 'string' && l.texto.trim()) lines.push(DIAS[d] + ' · ' + l.texto.replace(/\s+/g, ' ').trim());
        });
      });
    }
    if (!lines.length) { H.notify('Seu cronograma desta semana ainda está vazio. Monte a semana em Meu cronograma, no Plano de estudo, ou escreva os assuntos aqui.'); return; }
    if (plano && typeof plano.semana === 'string' && /^\d{2}\/\d{2}$/.test(plano.semana) && /^Semana de \d{2}\/\d{2}$/.test(week.value.trim())) week.value = 'Semana de ' + plano.semana;
    var added = appendLines(lines);
    H.notify(added ? added + (added > 1 ? ' assuntos do cronograma foram adicionados.' : ' assunto do cronograma foi adicionado.') : 'Os assuntos do cronograma já estavam na lista.');
  }
  function bytes(dataUrl) {
    var bin = atob(dataUrl.split(',')[1]), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function buildPdf(images, iw, ih) {
    var parts = [], offsets = [], size = 0;
    function add(p) {
      var u = p;
      if (typeof p === 'string') { u = new Uint8Array(p.length); for (var i = 0; i < p.length; i++) u[i] = p.charCodeAt(i) & 255; }
      parts.push(u); size += u.length;
    }
    function obj(id, body) { offsets[id] = size; add(id + ' 0 obj\n'); body.forEach(add); add('\nendobj\n'); }
    add('%PDF-1.4\n%âãÏÓ\n');
    var n = images.length, kids = [];
    for (var i = 0; i < n; i++) kids.push((3 + 3 * i) + ' 0 R');
    obj(1, ['<< /Type /Catalog /Pages 2 0 R >>']);
    obj(2, ['<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + n + ' >>']);
    images.forEach(function (img, i) {
      var p = 3 + 3 * i, content = 'q 595.28 0 0 841.89 0 0 cm /Im0 Do Q';
      obj(p, ['<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 ' + (p + 2) + ' 0 R >> >> /Contents ' + (p + 1) + ' 0 R >>']);
      obj(p + 1, ['<< /Length ' + content.length + ' >>\nstream\n' + content + '\nendstream']);
      obj(p + 2, ['<< /Type /XObject /Subtype /Image /Width ' + iw + ' /Height ' + ih + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + img.length + ' >>\nstream\n', img, '\nendstream']);
    });
    var xref = size, count = 3 + 3 * n, table = 'xref\n0 ' + count + '\n0000000000 65535 f \n';
    for (var id = 1; id < count; id++) table += String(offsets[id]).padStart(10, '0') + ' 00000 n \n';
    add(table); add('trailer\n<< /Size ' + count + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n');
    return new Blob(parts, { type: 'application/pdf' });
  }
  var busy = false;
  function downloadPdf() {
    if (busy) return;
    var parsed = parse();
    if (!H.isContentAllowed(allText(parsed.items))) { H.contentWarning(); return; }
    busy = true; var button = $('eoe-pdf'); button.disabled = true; button.textContent = 'Gerando PDF…';
    ensureFonts().then(function () {
      var pages = pagesOf(parsed.items), off = document.createElement('canvas'), images = [];
      pages.forEach(function (items, i) {
        drawPage(off, items, i, pages.length, i * PER_PAGE, EXPORT_SCALE);
        images.push(bytes(off.toDataURL('image/jpeg', 0.92)));
      });
      var blob = buildPdf(images, off.width, off.height);
      var name = 'etiquetas-' + H.slug(week.value.trim() || 'da-semana') + (inkMode() === 'eco' ? '-economia' : '') + '.pdf';
      var url = URL.createObjectURL(blob), a = document.createElement('a');
      a.href = url; a.download = name; a.rel = 'noopener'; a.style.display = 'none'; root.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 30000);
      H.notify('PDF baixado. Imprima em A4, na escala 100% (tamanho real), e procure o arquivo na pasta Downloads.');
    }).catch(function () {
      H.notify('Não foi possível gerar o PDF neste navegador. Tente novamente ou use outro navegador.');
    }).then(function () { busy = false; button.disabled = false; button.textContent = 'Baixar PDF'; });
  }
  [list, title, week, goal].forEach(function (field) { field.addEventListener('input', function () { save(); schedule(); }); });
  inkInputs.forEach(function (r) { r.addEventListener('change', function () { save(); paint(); }); });
  $('eoe-area').addEventListener('change', fillSubjects);
  mount.addEventListener('click', function (event) {
    var b = event.target.closest('button');
    if (!b || !mount.contains(b)) return;
    if (b.id === 'eoe-import') importPlan();
    else if (b.id === 'eoe-add-btn') {
      var t = H.byId[$('eoe-subject').value];
      if (t) H.notify(appendLines([t.title]) ? 'Assunto adicionado à lista.' : 'Esse assunto já está na lista.');
    } else if (b.id === 'eoe-clear') { list.value = ''; save(); paint(); list.focus(); H.notify('Lista limpa. Título, semana e meta foram mantidos.'); }
    else if (b.id === 'eoe-pdf') downloadPdf();
    else if (b.id === 'eoe-prev') { page = Math.max(0, page - 1); paint(); }
    else if (b.id === 'eoe-next') { page = page + 1; paint(); }
  });
  if (H.active === 'etiquetas' && H.incomingSubject && H.byId[H.incomingSubject] && !list.value.trim()) { list.value = H.byId[H.incomingSubject].title; save(); }
  root.addEventListener('eo:tool', function (event) { if (event.detail && event.detail.tool === 'etiquetas') paint(); });
  paint();
}());
} catch (error) {
var mountE = document.getElementById('eo-etiquetas'); if (mountE) mountE.textContent = 'Não foi possível iniciar as etiquetas. As outras ferramentas da Oficina não foram alteradas.'; if (window.console) console.error('Oficina: etiquetas', error);
}
