/* Assuntos do Enem — checklist, progresso compartilhado e integração de mídia. */
(function () {
  'use strict';

  const root = document.getElementById('ed-assuntos-v1');
  if (!root || root.dataset.initialized === 'true') return;
  root.dataset.initialized = 'true';

  const DATA = [{"c":"l0-0","n":1,"a":"l","g":"","t":"Estudo do texto: as sequências discursivas e os gêneros textuais no sistema de comunicação e informação","s":"Modos de organização da composição textual","e":"Um texto pode narrar (contar fatos), descrever (mostrar como algo é), expor (explicar), argumentar (defender uma ideia) ou instruir (dar comandos, a sequência injuntiva), e quase sempre mistura esses modos. Uma receita é injuntiva, mas também descreve o ponto da massa. No Enem, a pergunta costuma ser qual modo predomina e por quê."},{"c":"l0-1","n":2,"a":"l","g":"","t":"Estudo do texto: as sequências discursivas e os gêneros textuais no sistema de comunicação e informação","s":"Atividades de produção escrita e de leitura de textos gerados nas diferentes esferas sociais — públicas e privadas","e":"Cada lugar da vida social tem os seus textos: em casa, um bilhete; na escola, um resumo; no governo, uma lei; no trabalho, um e-mail. Ler bem é perceber quem escreveu, para quem e com que objetivo. É como perceber se uma roupa é de festa ou de academia: o contexto define o que é adequado."},{"c":"l1-0","n":3,"a":"l","g":"","t":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","s":"Performance corporal e identidades juvenis","e":"Passinho, skate e breaking podem expressar gostos, experiências e vínculos entre jovens. É como vestir a camisa de uma banda para mostrar que você curte aquele som. No Enem, observe que sentidos os gestos e os estilos ganham para as pessoas que praticam ou acompanham essas manifestações."},{"c":"l1-1","n":4,"a":"l","g":"","t":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","s":"Possibilidades de vivência crítica e emancipada do lazer","e":"Lazer não é só passatempo: é um direito e também algo que pode ser vendido como produto. Vivê-lo de forma crítica é perguntar quem tem acesso a ele e quem lucra. Uma pista de skate pública num bairro de periferia amplia o acesso; um parque caro e distante, não. No Enem, aparece essa leitura de acesso e consumo."},{"c":"l1-2","n":5,"a":"l","g":"","t":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","s":"Mitos e verdades sobre os corpos masculino e feminino na sociedade atual","e":"A sociedade cria ideias sobre o que o corpo do homem e da mulher pode ou deve fazer, por exemplo, que meninas não jogam futebol. Muitas dessas ideias são culturais, não biológicas. O Enem cobra a diferença entre o que é do corpo e o que é preconceito ou estereótipo construído ao longo do tempo."},{"c":"l1-3","n":6,"a":"l","g":"","t":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","s":"Exercício físico e saúde","e":"Atividade física é qualquer movimento que gasta energia, como subir escadas. Exercício físico é a atividade planejada e repetida com um objetivo, como seguir um treino de bicicleta para ganhar resistência. Os dois ajudam o coração, os músculos e o humor. No Enem, aparecem os benefícios e os cuidados com o excesso."},{"c":"l1-4","n":7,"a":"l","g":"","t":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","s":"Corpo e expressão artística e cultural","e":"O corpo também cria arte: dança, teatro, capoeira e performance usam gestos para expressar ideias e emoções. Cada cultura tem os seus movimentos, que contam a sua história. No Enem, a questão costuma pedir que você interprete o que um movimento ou uma manifestação corporal está comunicando."},{"c":"l1-5","n":8,"a":"l","g":"","t":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","s":"O corpo no mundo dos símbolos e como produção da cultura","e":"O corpo carrega símbolos: tatuagens, cortes de cabelo, gestos e roupas podem ter significados que mudam de cultura para cultura. Um aceno pode ser cumprimento num lugar e ofensa em outro. Entender isso é ler o corpo como uma linguagem construída na interação entre natureza, cultura e sociedade."},{"c":"l1-6","n":9,"a":"l","g":"","t":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","s":"Práticas corporais e autonomia","e":"Ter autonomia nas práticas corporais é saber escolher, planejar e cuidar da própria atividade física, sem depender sempre de um professor ou de uma moda. É como aprender a cozinhar em vez de só pedir comida: você entende o que faz bem e decide com consciência."},{"c":"l1-7","n":10,"a":"l","g":"","t":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","s":"Condicionamentos e esforços físicos","e":"Condicionamento físico reúne capacidades como força, resistência, flexibilidade e velocidade. Pense numa subida de bicicleta: com um treino que aumenta aos poucos e descanso para o corpo se recuperar, você sobe a mesma ladeira com menos cansaço. Treinar demais, sem pausa, pode causar lesões. No Enem, observe qual capacidade está em jogo e como o esforço foi dosado."},{"c":"l1-8","n":11,"a":"l","g":"","t":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","s":"O esporte","e":"Esporte é uma prática corporal com regras reconhecidas, que pode ser vivida de jeitos diferentes. O futebol pode ser uma pelada entre amigos, com foco na diversão, ou um campeonato com arbitragem e regras oficiais, com foco no rendimento. No Enem, observe como o esporte se relaciona com lazer, mídia, negócio, rendimento e inclusão."},{"c":"l1-9","n":12,"a":"l","g":"","t":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","s":"A dança","e":"A dança é uma linguagem: usa ritmo, espaço e gestos para expressar sentimentos, ideias e experiências. Frevo, samba, hip-hop e balé carregam marcas das culturas e dos contextos em que se desenvolveram. Pense na dança como uma conversa sem palavras entre o corpo, a música e o público."},{"c":"l1-10","n":13,"a":"l","g":"","t":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","s":"As lutas","e":"Lutas são práticas de ataque e defesa com técnica, regras e respeito ao oponente, como judô, jiu-jítsu e capoeira; é isso que as diferencia de uma briga. A capoeira foi criada por africanos escravizados e seus descendentes no Brasil e tem vínculos com a resistência à escravidão. Hoje, a roda de capoeira é patrimônio cultural."},{"c":"l1-11","n":14,"a":"l","g":"","t":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","s":"Os jogos","e":"Jogos são atividades feitas pelo prazer de jogar, com regras que dizem como participar e o que vale como ponto ou vitória. Muitas regras podem ser adaptadas pelo grupo: na queimada, a turma combina o tamanho da quadra; no tabuleiro, pode seguir o manual ou criar regras da casa. Isso ensina convivência e negociação."},{"c":"l1-12","n":15,"a":"l","g":"","t":"Estudo das práticas corporais: a linguagem corporal como integradora social e formadora de identidade","s":"As brincadeiras","e":"Brincadeiras são práticas lúdicas, geralmente espontâneas ou organizadas, como amarelinha, pipa e pega-pega. Muitas são transmitidas entre gerações e variam de região para região, guardando aspectos da cultura de um povo. No Enem, aparecem como patrimônio cultural e forma de aprender a conviver."},{"c":"l2-0","n":16,"a":"l","g":"","t":"Produção e recepção de textos artísticos: interpretação e representação do mundo para o fortalecimento dos processos de identidade e cidadania","s":"Artes Visuais: estrutura morfológica, sintática, o contexto da obra artística, o contexto da comunidade","e":"Uma obra visual tem elementos (linha, cor, forma, textura), que são a parte \"morfológica\", e o jeito como eles se combinam na composição, que é a parte \"sintática\". Mas o sentido também depende de quando, onde e para quem a obra foi feita. É como uma frase: as palavras importam, a ordem importa e o contexto muda tudo."},{"c":"l2-1","n":17,"a":"l","g":"","t":"Produção e recepção de textos artísticos: interpretação e representação do mundo para o fortalecimento dos processos de identidade e cidadania","s":"Teatro: estrutura morfológica, sintática, o contexto da obra artística, o contexto da comunidade, as fontes de criação","e":"No teatro, o texto é só o ponto de partida: a peça acontece na encenação, quando atores, direção, cenário, luz e figurino se juntam diante do público. Uma cena pode nascer de uma notícia, de uma memória do bairro ou de uma improvisação. Gestos e falas ganham sentidos diferentes conforme a época e o público."},{"c":"l2-2","n":18,"a":"l","g":"","t":"Produção e recepção de textos artísticos: interpretação e representação do mundo para o fortalecimento dos processos de identidade e cidadania","s":"Música: estrutura morfológica, sintática, o contexto da obra artística, o contexto da comunidade, as fontes de criação","e":"Ritmo, melodia, harmonia e timbre são como ingredientes: a combinação dá à música um jeito próprio. Uma canção pode nascer de uma festa, de uma história ou de um protesto. No Enem, ligue o contexto às pistas disponíveis, como a letra, os instrumentos ou a maneira de cantar."},{"c":"l2-3","n":19,"a":"l","g":"","t":"Produção e recepção de textos artísticos: interpretação e representação do mundo para o fortalecimento dos processos de identidade e cidadania","s":"Dança: estrutura morfológica, sintática, o contexto da obra artística, o contexto da comunidade, as fontes de criação","e":"Na dança, os elementos são corpo, movimento, espaço, tempo e ritmo; a coreografia organiza tudo isso. Cada dança tem origem e fontes de criação, como rituais, festas e protestos. Entender uma dança é perguntar de onde ela veio e o que quer comunicar."},{"c":"l2-4","n":20,"a":"l","g":"","t":"Produção e recepção de textos artísticos: interpretação e representação do mundo para o fortalecimento dos processos de identidade e cidadania","s":"Conteúdos estruturantes das linguagens artísticas (Artes Visuais, Dança, Música, Teatro), elaborados a partir de suas estruturas morfológicas e sintáticas","e":"Cada arte tem peças que podem ser combinadas de vários jeitos, como num jogo de montar. Numa pintura, cores podem criar contraste. Na música, sons podem formar um ritmo. Na dança, passos podem desenhar caminhos no espaço. No teatro, gestos e luz podem mudar o clima de uma cena."},{"c":"l2-5","n":21,"a":"l","g":"","t":"Produção e recepção de textos artísticos: interpretação e representação do mundo para o fortalecimento dos processos de identidade e cidadania","s":"Inclusão, diversidade e multiculturalidade: a valorização da pluralidade expressada nas produções estéticas e artísticas das minorias sociais e das pessoas com deficiência","e":"Imagine uma mostra de arte da escola com obras de artistas indígenas, negros, de periferia e com deficiência. Cada obra traz um jeito de ver o mundo. Se a mostra usa audiodescrição, mais pessoas podem conhecer as obras visuais. No Enem, observe quem cria, quem tem acesso e quais visões ganham espaço."},{"c":"l3-0","n":22,"a":"l","g":"","t":"Estudo do texto literário: relações entre produção literária e processo social, concepções artísticas, procedimentos de construção e recepção de textos","s":"Produção literária e processo social","e":"A literatura nasce da sociedade e também fala sobre ela: um romance pode denunciar a escravidão, a seca ou a desigualdade. Ler bem é perceber como o texto conversa com o momento histórico em que foi escrito. É como uma fotografia: mostra a cena, mas também revela o olhar de quem fotografou."},{"c":"l3-1","n":23,"a":"l","g":"","t":"Estudo do texto literário: relações entre produção literária e processo social, concepções artísticas, procedimentos de construção e recepção de textos","s":"Processos de formação literária e de formação nacional","e":"No século XIX, sobretudo depois da Independência, escritores românticos buscaram criar uma literatura com a cara do Brasil, valorizando a natureza, a língua falada aqui e o indígena, muitas vezes idealizado como herói. Foi como montar um álbum do país para construir uma ideia de nação. No Enem, observe o que essa imagem mostra e o que ela esconde."},{"c":"l3-2","n":24,"a":"l","g":"","t":"Estudo do texto literário: relações entre produção literária e processo social, concepções artísticas, procedimentos de construção e recepção de textos","s":"Produção de textos literários, sua recepção e a constituição do patrimônio literário nacional","e":"O patrimônio literário reúne obras que seguem circulando e ganhando novos leitores. É como um caderno de receitas que passa de mão em mão: algumas páginas são copiadas muitas vezes, outras ficam esquecidas. Escolas, editoras, bibliotecas, críticos e leitores influenciam quais obras ficam conhecidas e quais podem ser redescobertas."},{"c":"l3-3","n":25,"a":"l","g":"","t":"Estudo do texto literário: relações entre produção literária e processo social, concepções artísticas, procedimentos de construção e recepção de textos","s":"Relações entre a dialética cosmopolitismo/localismo e a produção literária nacional","e":"A literatura brasileira combina referências estrangeiras e experiências locais. O cosmopolitismo amplia o diálogo com outras culturas; o localismo valoriza questões do próprio país. O Modernismo buscou reelaborar influências externas, como na antropofagia de Oswald de Andrade: “devorar” o estrangeiro e transformá-lo em algo nosso."},{"c":"l3-4","n":26,"a":"l","g":"","t":"Estudo do texto literário: relações entre produção literária e processo social, concepções artísticas, procedimentos de construção e recepção de textos","s":"Elementos de continuidade e ruptura entre os diversos momentos da literatura brasileira","e":"A literatura é como uma playlist que mistura faixas antigas e novas. O Modernismo brasileiro questionou o apego parnasiano aos versos regulares e retomou uma pergunta que já aparecia no Romantismo: como representar o Brasil? No Enem, compare os textos e veja o que cada um retoma e o que transforma."},{"c":"l3-5","n":27,"a":"l","g":"","t":"Estudo do texto literário: relações entre produção literária e processo social, concepções artísticas, procedimentos de construção e recepção de textos","s":"Associações entre concepções artísticas e procedimentos de construção do texto literário em seus gêneros (épico/narrativo, lírico e dramático) e formas diversas","e":"Os gêneros mudam o jeito de apresentar uma mesma situação, como uma despedida. No narrativo, um narrador conta o que aconteceu. No lírico, uma voz subjetiva, o eu lírico, explora impressões e emoções. No dramático, não há narrador: as personagens agem e falam em diálogo. No Enem, identifique quem fala e que efeito a forma cria."},{"c":"l3-6","n":28,"a":"l","g":"","t":"Estudo do texto literário: relações entre produção literária e processo social, concepções artísticas, procedimentos de construção e recepção de textos","s":"Articulações entre os recursos expressivos e estruturais do texto literário e o processo social relacionado ao momento de sua produção","e":"Os recursos de um texto literário, como as metáforas, a pontuação e o ritmo, não são enfeite: eles se ligam ao momento histórico. Frases curtas e secas podem refletir uma vida dura, como em \"Vidas Secas\". O Enem pede para ligar a forma do texto ao contexto social."},{"c":"l3-7","n":29,"a":"l","g":"","t":"Estudo do texto literário: relações entre produção literária e processo social, concepções artísticas, procedimentos de construção e recepção de textos","s":"Representação literária: natureza, função, organização e estrutura do texto literário","e":"A literatura recria o mundo como um mapa que destaca certos caminhos. Um romance pode fazer isso com narrador e personagens. Um poema pode usar imagens e ritmo para mudar o jeito de olhar uma cena. No Enem, veja quais escolhas da obra moldam a realidade que ela apresenta."},{"c":"l3-8","n":30,"a":"l","g":"","t":"Estudo do texto literário: relações entre produção literária e processo social, concepções artísticas, procedimentos de construção e recepção de textos","s":"Relações entre literatura, outras artes e outros saberes","e":"A literatura conversa com a pintura, a música, o cinema, a história e a ciência. Um poema pode virar canção, um romance pode virar filme, e um quadro pode inspirar um conto. No Enem, é comum comparar uma obra literária com outra linguagem e perguntar o que elas têm em comum."},{"c":"l4-0","n":31,"a":"l","g":"","t":"Estudo dos aspectos linguísticos em diferentes textos: recursos expressivos da língua, procedimentos de construção e recepção de textos","s":"Organização da macroestrutura semântica e a articulação entre ideias e proposições (relações lógico-semânticas)","e":"Um texto é uma rede de ideias ligadas por relações lógicas: causa, consequência, oposição, conclusão, condição. Palavras como \"porque\", \"mas\" e \"portanto\" são as pontes entre essas ideias. Se você trocar \"mas\" por \"portanto\", o sentido inteiro muda. O Enem adora perguntar qual relação um conectivo estabelece."},{"c":"l5-0","n":32,"a":"l","g":"","t":"Estudo do texto argumentativo, seus gêneros e recursos linguísticos: argumentação — tipo, gêneros e usos em Língua Portuguesa","s":"Formas de apresentação de diferentes pontos de vista","e":"Um texto pode trazer a opinião do autor e também dar voz a outras pessoas: com a fala delas entre aspas (discurso direto), contando o que disseram com as palavras do autor (discurso indireto) ou citando especialistas. É como um debate na TV: você precisa saber quem defende o quê antes de concordar ou discordar."},{"c":"l5-1","n":33,"a":"l","g":"","t":"Estudo do texto argumentativo, seus gêneros e recursos linguísticos: argumentação — tipo, gêneros e usos em Língua Portuguesa","s":"Organização e progressão textual","e":"Um texto bem organizado avança como uma escada: cada degrau se apoia no anterior. Um parágrafo pode retomar uma ideia para dar um exemplo, acrescentar um dado ou mostrar uma consequência. No Enem, observe como cada trecho se conecta ao que veio antes e ajuda a desenvolver o assunto."},{"c":"l5-2","n":34,"a":"l","g":"","t":"Estudo do texto argumentativo, seus gêneros e recursos linguísticos: argumentação — tipo, gêneros e usos em Língua Portuguesa","s":"Papéis sociais e comunicativos dos interlocutores, relação entre usos e propósitos comunicativos, função sociocomunicativa do gênero, aspectos da dimensão espaçotemporal em que se produz o texto","e":"Todo texto tem quem fala, para quem, com que objetivo, onde e quando. Um cartaz de vacinação na escola, por exemplo, é feito por uma equipe de saúde para estudantes e famílias, e quer informar e mobilizar ao mesmo tempo. Entender o gênero e a situação explica as escolhas de linguagem. No Enem, procure o objetivo do texto."},{"c":"l6-0","n":35,"a":"l","g":"","t":"Estudo dos aspectos linguísticos da Língua Portuguesa: usos da língua — norma culta e variação linguística","s":"Uso dos recursos linguísticos em relação ao contexto em que o texto é constituído: elementos de referência pessoal, temporal, espacial, registro linguístico, grau de formalidade, seleção lexical, tempos e modos verbais","e":"Os recursos da língua mudam com o contexto. O registro, ou grau de formalidade, se ajusta à situação: “Bora lá amanhã?” para um amigo, “Podemos nos reunir amanhã?” num e-mail de trabalho. Já palavras como “eu”, “lá” e “amanhã” só ganham sentido quando se sabe quem fala, onde e quando. Em situações formais, a norma-padrão costuma ser esperada."},{"c":"l6-1","n":36,"a":"l","g":"","t":"Estudo dos aspectos linguísticos da Língua Portuguesa: usos da língua — norma culta e variação linguística","s":"Uso dos recursos linguísticos em processo de coesão textual: elementos de articulação das sequências dos textos ou à construção da microestrutura do texto","e":"Coesão é a costura do texto: pronomes, sinônimos e conectivos ligam frases e evitam repetições. Quando você escreve \"Maria chegou. Ela estava cansada\", o \"ela\" retoma Maria. É como os elos de uma corrente: sem eles, as frases ficam soltas. O Enem pede muito para identificar a quem um termo se refere."},{"c":"l7-0","n":37,"a":"l","g":"","t":"Estudo dos gêneros digitais: tecnologia da comunicação e informação — impacto e função social","s":"Texto literário típico da cultura de massa: o suporte textual em gêneros digitais","e":"A literatura digital pode ser um microconto, uma fanfic de muitos capítulos ou um poema com som e movimento. O suporte é como o palco de uma apresentação: oferece recursos que a obra pode usar. No Enem, observe se links, imagens ou comentários mudam o jeito de ler ou participar."},{"c":"l7-1","n":38,"a":"l","g":"","t":"Estudo dos gêneros digitais: tecnologia da comunicação e informação — impacto e função social","s":"Caracterização dos interlocutores na comunicação tecnológica","e":"Numa transmissão ao vivo, o público pode escrever na hora. Num fórum, alguém pode responder horas depois. É como a diferença entre conversar por telefone e deixar um recado. No Enem, observe quem produz a mensagem, quem a recebe e quando o leitor também contribui com conteúdo."},{"c":"l7-2","n":39,"a":"l","g":"","t":"Estudo dos gêneros digitais: tecnologia da comunicação e informação — impacto e função social","s":"Recursos linguísticos e os gêneros digitais","e":"Emojis, hashtags, links, abreviações e memes cumprem tarefas diferentes. Uma hashtag reúne posts sobre um assunto. Um emoji pode marcar o tom de uma mensagem. É como uma piada interna: o mesmo símbolo pode soar carinhoso ou irônico dependendo de quem conversa. No Enem, veja que efeito o recurso produz naquele texto."},{"c":"l7-3","n":40,"a":"l","g":"","t":"Estudo dos gêneros digitais: tecnologia da comunicação e informação — impacto e função social","s":"Função social das novas tecnologias","e":"As tecnologias mudaram o jeito de estudar, trabalhar, se informar e participar da política. Trazem acesso e conexão, mas também desinformação, exclusão digital e vigilância. O Enem costuma pedir uma leitura crítica: quais são os benefícios e quais são os riscos?"},{"c":"h0-0","n":41,"a":"h","g":"","t":"Diversidade cultural, conflitos e vida em sociedade","s":"Cultura material e imaterial: patrimônio e diversidade cultural no Brasil","e":"Patrimônio é o que uma sociedade decide preservar porque conta a sua história. O material dá para tocar, como igrejas e sítios arqueológicos; o imaterial são saberes e celebrações, como o frevo, a roda de capoeira e o ofício das baianas de acarajé. É como o álbum de família de um país: guarda o que nos faz ser quem somos."},{"c":"h0-1","n":42,"a":"h","g":"","t":"Diversidade cultural, conflitos e vida em sociedade","s":"A Conquista da América: conflitos entre europeus e indígenas na América colonial","e":"A chegada dos europeus à América foi uma conquista violenta: guerras, doenças trazidas pelos colonizadores, trabalho forçado e imposição da religião. Os indígenas resistiram de várias formas. O Enem costuma mostrar essa história pelo olhar dos povos conquistados, e não só dos europeus."},{"c":"h0-2","n":43,"a":"h","g":"","t":"Diversidade cultural, conflitos e vida em sociedade","s":"A escravidão e as formas de resistência indígena e africana na América","e":"Indígenas e africanos escravizados não aceitaram a escravidão passivamente: fugiram, fizeram revoltas, preservaram religiões e culturas e criaram formas de resistência. Quilombos foram comunidades formadas principalmente por africanos escravizados e seus descendentes. Pense na resistência como tudo o que mantinha a dignidade, das armas às músicas e festas."},{"c":"h0-3","n":44,"a":"h","g":"","t":"Diversidade cultural, conflitos e vida em sociedade","s":"História cultural dos povos africanos: a luta dos negros no Brasil e o negro na formação da sociedade brasileira","e":"Os povos africanos tinham reinos, comércio, ciência e arte muito antes da escravidão. No Brasil, a população negra construiu a economia, a cultura, a culinária e a língua, e lutou por liberdade e direitos. O Enem cobra a valorização dessa história e o combate ao racismo."},{"c":"h0-4","n":45,"a":"h","g":"","t":"Diversidade cultural, conflitos e vida em sociedade","s":"História dos povos indígenas e a formação sócio-cultural brasileira","e":"Os povos indígenas são muitos, com línguas e culturas diferentes, e estavam aqui antes dos europeus. Eles deixaram marcas no vocabulário, na alimentação e nos costumes brasileiros e continuam lutando por terra e por direitos. O Enem destaca a diversidade desses povos e as suas lutas atuais."},{"c":"h0-5","n":46,"a":"h","g":"","t":"Diversidade cultural, conflitos e vida em sociedade","s":"Movimentos culturais no mundo ocidental e seus impactos na vida política e social","e":"Movimentos como o Renascimento, o Iluminismo, o Romantismo e a contracultura dos anos 1960 mudaram ideias, valores e formas de expressão, influenciando a política e a sociedade. Essas mudanças não foram automáticas, mas ajudaram a questionar autoridades e costumes. É como uma onda que começa em certos grupos e se espalha pela vida social."},{"c":"h1-0","n":47,"a":"h","g":"","t":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","s":"Cidadania e democracia na Antiguidade","e":"Em Atenas, a democracia era direta: os cidadãos participavam pessoalmente das assembleias. Mas mulheres, estrangeiros e escravizados não eram cidadãos. Em Roma, a República tinha Senado, magistrados e assembleias, mas não era uma democracia representativa como as atuais. O Enem compara essas experiências antigas, limitadas, com a democracia de hoje."},{"c":"h1-1","n":48,"a":"h","g":"","t":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","s":"Estado e direitos do cidadão a partir da Idade Moderna","e":"Na Idade Moderna, fortaleceram-se os Estados centralizados e, depois, a ideia de que as pessoas têm direitos que o governo deve respeitar, como liberdade e propriedade. Pensadores como Locke e Rousseau defenderam princípios diferentes. É uma transformação gradual: de súdito do rei para cidadão com direitos, embora eles não fossem universais."},{"c":"h1-2","n":49,"a":"h","g":"","t":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","s":"Democracia direta, indireta e representativa","e":"Na democracia direta, o próprio povo decide, como nas assembleias da Atenas antiga. Na indireta, ou representativa, o povo elege quem decide por ele, como vereadores e deputados. O Brasil mistura as duas: elege representantes, mas a Constituição prevê plebiscito, referendo e iniciativa popular. É como uma turma que elege um representante, mas vota direto nas decisões mais importantes."},{"c":"h1-3","n":50,"a":"h","g":"","t":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","s":"Revoluções sociais e políticas na Europa Moderna","e":"Na Europa dos séculos XVII e XVIII, revoluções e conflitos limitaram o poder absoluto em alguns países. A Revolução Inglesa fortaleceu o Parlamento, e a Revolução Francesa derrubou a monarquia e difundiu o lema “liberdade, igualdade, fraternidade”. Esses processos contribuíram para novas ideias de direitos e Estado, mas não os criaram sozinhos."},{"c":"h1-4","n":51,"a":"h","g":"","t":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","s":"Formação territorial brasileira","e":"O território brasileiro foi se formando aos poucos: tratados como o de Tordesilhas e o de Madri, as bandeiras, a mineração, a pecuária e a diplomacia ampliaram as fronteiras. É como um quebra-cabeça montado ao longo de séculos, com peças conquistadas, negociadas e compradas."},{"c":"h1-5","n":52,"a":"h","g":"","t":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","s":"Regiões brasileiras","e":"Regionalizar é como separar os mesmos livros por tema ou por autor: o resultado muda com o critério. O IBGE divide o Brasil em cinco grandes regiões que respeitam os limites estaduais. Os complexos regionais consideram a formação histórica e econômica e podem atravessar esses limites. No Enem, veja qual divisão o mapa usa."},{"c":"h1-6","n":53,"a":"h","g":"","t":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","s":"Políticas de reordenamento territorial","e":"Às vezes o governo muda a organização do território: cria estados, como Tocantins em 1988, transfere a capital, como Brasília, ou cria áreas especiais de desenvolvimento. O objetivo costuma ser ocupar regiões, distribuir melhor a população ou estimular a economia."},{"c":"h1-7","n":54,"a":"h","g":"","t":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","s":"Lutas pela conquista da independência política das colônias da América","e":"As independências americanas aconteceram em momentos diferentes, como um mapa que se redesenha aos poucos. As Treze Colônias romperam com a Inglaterra em 1776. No Haiti, uma revolução de escravizados levou à independência em 1804: foi o primeiro país governado por ex-escravizados e aboliu a escravidão. A América espanhola deu origem a vários países. O Brasil virou império e enfrentou revoltas pela manutenção da unidade."},{"c":"h1-8","n":55,"a":"h","g":"","t":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","s":"Grupos sociais em conflito no Brasil imperial e a construção da nação","e":"No Império, houve muitas revoltas, como a Cabanagem, a Balaiada, a Sabinada e a Farroupilha, entre elites regionais, camadas pobres e o governo central. Construir a nação foi uma disputa sobre quem mandava e quem tinha direitos. O Enem pede para entender os interesses de cada grupo."},{"c":"h1-9","n":56,"a":"h","g":"","t":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","s":"Desenvolvimento do pensamento liberal na sociedade capitalista e seus críticos nos séculos XIX e XX","e":"O liberalismo valoriza liberdades individuais, propriedade e mercado, mas suas correntes divergem sobre o papel do Estado. Críticos como Marx e os socialistas denunciaram a exploração dos trabalhadores. No século XX, o Estado de bem-estar ampliou direitos e intervenção pública em alguns países, sem ser simplesmente um meio-termo."},{"c":"h1-10","n":57,"a":"h","g":"","t":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","s":"Políticas de colonização, migração, imigração e emigração no Brasil nos séculos XIX e XX","e":"No fim do século XIX, o Brasil atraiu imigrantes europeus, como italianos e alemães, para as lavouras de café e para colônias no Sul, substituindo a mão de obra escravizada. Por trás disso estava a ideia de \"branquear\" a população, uma teoria racista aceita na época. No século XX chegaram os japoneses (a partir de 1908), muitos nordestinos migraram para São Paulo e, nos anos 1980, brasileiros emigraram para os EUA e o Japão. O Enem cobra causas e consequências desses movimentos."},{"c":"h1-11","n":58,"a":"h","g":"","t":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","s":"Atuação dos grupos sociais e os grandes processos revolucionários do século XX: Revolução Bolchevique, Revolução Chinesa, Revolução Cubana","e":"No século XX, revoluções socialistas envolveram diferentes grupos e contextos: na Rússia (1917), os bolcheviques tomaram o poder; na China (1949), os comunistas liderados por Mao tiveram forte apoio camponês; em Cuba (1959), a revolução derrubou Batista e depois se aproximou do socialismo. O Enem compara participantes e mudanças."},{"c":"h1-12","n":59,"a":"h","g":"","t":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","s":"Geopolítica e conflitos entre os séculos XIX e XX: Imperialismo, a ocupação da Ásia e da África, as Guerras Mundiais e a Guerra Fria","e":"Potências europeias dividiram áreas da África e da Ásia para ampliar seu poder, controlar mercados e explorar recursos: isso foi o imperialismo. Rivalidades imperialistas contribuíram para a Primeira Guerra Mundial, mas as guerras tiveram várias causas. Depois, EUA e URSS disputaram influência sem confronto direto entre si: a Guerra Fria redesenhou o mapa político."},{"c":"h1-13","n":60,"a":"h","g":"","t":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","s":"Sistemas totalitários na Europa do século XX: nazifascista, franquismo, salazarismo e stalinismo","e":"Regimes totalitários buscaram controlar amplamente a sociedade com partido único, mobilização das massas, propaganda, repressão e culto ao líder. Nazismo e fascismo são exemplos; o stalinismo também é frequentemente estudado nessa categoria. Franquismo e salazarismo foram ditaduras autoritárias: reprimiam a oposição, mas não buscavam mobilizar as massas da mesma forma. O Enem cobra características e consequências."},{"c":"h1-14","n":61,"a":"h","g":"","t":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","s":"Ditaduras políticas na América Latina: Estado Novo no Brasil e ditaduras na América","e":"No Brasil, o Estado Novo de Vargas (1937–1945) foi uma ditadura com censura e trabalhismo. Nas décadas de 1960 a 1980, militares tomaram o poder no Brasil, no Chile, na Argentina e em outros países, com censura, tortura e perseguição. O Enem destaca a memória dessas ditaduras e a luta pela democracia."},{"c":"h1-15","n":62,"a":"h","g":"","t":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","s":"Conflitos político-culturais pós-Guerra Fria, reorganização política internacional e os organismos multilaterais nos séculos XX e XXI","e":"Depois da Guerra Fria, conflitos regionais, nacionalismos, disputas étnicas e religiosas e o terrorismo ganharam destaque, como nos Bálcãs e em Ruanda nos anos 1990, enquanto novas potências cresceram. A ONU cuida da paz e da segurança; a OMC, das regras do comércio. É como um condomínio global: há regras e conselhos, mas os moradores têm poderes diferentes."},{"c":"h1-16","n":63,"a":"h","g":"","t":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","s":"Luta pela conquista de direitos pelos cidadãos: direitos civis, humanos, políticos e sociais","e":"Os direitos foram conquistados aos poucos: civis (liberdade de expressão), políticos (votar e ser votado) e sociais (saúde, educação, trabalho). Muitos vieram de lutas, como a dos trabalhadores, das mulheres e do movimento negro, e alguns ainda estão em disputa. O Enem mostra que direito não é presente: é conquista."},{"c":"h1-17","n":64,"a":"h","g":"","t":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","s":"Direitos sociais nas constituições brasileiras","e":"As constituições brasileiras foram incluindo direitos sociais: a de 1934 ampliou direitos trabalhistas, e a de 1988, a “Constituição Cidadã”, garantiu saúde, educação, trabalho e outros direitos. A moradia foi reconhecida explicitamente como direito social por emenda posterior. É como um contrato que ganhou novas cláusulas ao longo do tempo."},{"c":"h1-18","n":65,"a":"h","g":"","t":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","s":"Políticas afirmativas.","e":"Ações afirmativas buscam reduzir barreiras que limitam o acesso de certos grupos. Imagine uma corrida em que alguns encontram obstáculos extras no caminho. Cotas em universidades, por exemplo, ajudam a ampliar o acesso de grupos historicamente excluídos. No Enem, identifique a desigualdade que a medida procura enfrentar."},{"c":"h1-19","n":66,"a":"h","g":"","t":"Formas de organização social, movimentos sociais, pensamento político e ação do Estado","s":"Vida urbana: redes e hierarquia nas cidades, pobreza e segregação espacial","e":"As cidades formam redes com diferentes níveis de influência: metrópoles concentram serviços e decisões, mas não simplesmente “comandam” todas as cidades menores. Dentro delas, há segregação socioespacial: grupos pobres são frequentemente empurrados para áreas com menos empregos e serviços. O Enem cobra como desigualdades se distribuem no espaço urbano."},{"c":"h2-0","n":67,"a":"h","g":"","t":"Características e transformações das estruturas produtivas","s":"Diferentes formas de organização da produção: escravismo antigo, feudalismo, capitalismo, socialismo e suas diferentes experiências","e":"Cada sociedade organizou o trabalho de um jeito: no escravismo antigo, pessoas escravizadas produziam; no feudalismo, servos trabalhavam a terra; no capitalismo, trabalhadores assalariados produzem para empresas; no socialismo, diferentes experiências buscaram propriedade social ou estatal dos meios de produção. A pergunta é quem trabalha, controla e se apropria do produzido."},{"c":"h2-1","n":68,"a":"h","g":"","t":"Características e transformações das estruturas produtivas","s":"Economia agroexportadora brasileira: complexo açucareiro, mineração no período colonial, economia cafeeira e borracha na Amazônia","e":"Por séculos, o Brasil viveu de vender produtos para fora: açúcar no Nordeste colonial, ouro em Minas no século XVIII, café no Sudeste no século XIX e borracha na Amazônia na virada para o século XX. É uma economia de ciclos, que enriquecia uma região e depois entrava em crise."},{"c":"h2-2","n":69,"a":"h","g":"","t":"Características e transformações das estruturas produtivas","s":"Revolução Industrial: criação do sistema de fábrica na Europa e transformações no processo de produção","e":"A Revolução Industrial começou na Inglaterra no século XVIII e expandiu o uso de máquinas, fábricas e novas fontes de energia, transformando o trabalho artesanal e outras formas de produção. A produção aumentou, mas os operários enfrentaram jornadas longas e condições duras. Ela ajudou a formar o mundo do trabalho moderno."},{"c":"h2-3","n":70,"a":"h","g":"","t":"Características e transformações das estruturas produtivas","s":"Formação do espaço urbano-industrial","e":"Com as indústrias, as pessoas saíram do campo e foram para as cidades em busca de emprego, e as cidades cresceram rápido, muitas vezes sem planejamento. Surgiram bairros operários, periferias e problemas de moradia e transporte. Fábrica e cidade cresceram juntas."},{"c":"h2-4","n":71,"a":"h","g":"","t":"Características e transformações das estruturas produtivas","s":"Transformações na estrutura produtiva no século XX: fordismo, toyotismo, novas técnicas de produção e seus impactos","e":"No fordismo, cada trabalhador fazia uma tarefa repetitiva numa linha de montagem, produzindo em massa. No toyotismo, a produção é flexível, sob demanda (just in time), com trabalhadores que fazem várias funções. Hoje, a automação e a robótica mudam o emprego mais uma vez."},{"c":"h2-5","n":72,"a":"h","g":"","t":"Características e transformações das estruturas produtivas","s":"Industrialização brasileira, urbanização e transformações sociais e trabalhistas","e":"A industrialização brasileira começou ainda no século XIX, ganhou impulso a partir de 1930 com Vargas e acelerou no governo Juscelino Kubitschek. As cidades cresceram, expandiram-se as leis trabalhistas e formou-se uma classe operária. O país se urbanizou, mas a economia rural continuou importante e desigual."},{"c":"h2-6","n":73,"a":"h","g":"","t":"Características e transformações das estruturas produtivas","s":"Globalização e novas tecnologias de telecomunicação e suas consequências econômicas, políticas e sociais","e":"A globalização intensifica conexões entre países por comércio, finanças, tecnologia e comunicação. Ela aproxima mercados e pessoas, mas distribui benefícios e custos de forma desigual, podendo reforçar dependências e vulnerabilidades. É como uma grande vizinhança: as casas ficam mais conectadas, mas não têm os mesmos recursos."},{"c":"h2-7","n":74,"a":"h","g":"","t":"Características e transformações das estruturas produtivas","s":"Produção e transformação dos espaços agrários","e":"O espaço rural muda conforme o que se produz e como: monoculturas, pecuária, agricultura familiar, uso de máquinas. Essas mudanças alteram a paisagem e a vida de quem mora no campo. O Enem pede para ler essas transformações em mapas, imagens e textos."},{"c":"h2-8","n":75,"a":"h","g":"","t":"Características e transformações das estruturas produtivas","s":"Modernização da agricultura e estruturas agrárias tradicionais","e":"Modernização conservadora é como trocar as ferramentas de uma oficina e manter as chaves nas mesmas mãos. Máquinas, insumos e sementes mudaram a produção rural. Em muitas áreas, a terra continuou concentrada e trabalhadores perderam postos. No Enem, observe o contraste entre inovação na produção e permanência da desigualdade no acesso à terra."},{"c":"h2-9","n":76,"a":"h","g":"","t":"Características e transformações das estruturas produtivas","s":"Agronegócio, agricultura familiar, assalariados do campo e lutas sociais no campo","e":"O agronegócio reúne atividades em grande escala e frequentemente voltadas à exportação; a agricultura familiar é diversificada e tem papel importante no abastecimento interno. No campo há disputas por terra e políticas públicas, como nas lutas do MST pela reforma agrária. O Enem cobra quem produz, para quem e em quais condições."},{"c":"h2-10","n":77,"a":"h","g":"","t":"Características e transformações das estruturas produtivas","s":"Relação campo-cidade","e":"Campo e cidade dependem um do outro: o campo fornece alimentos e matérias-primas, e a cidade fornece máquinas, serviços e mercado. Hoje, as fronteiras se misturam, com gente que mora no campo e trabalha na cidade. É uma troca constante, e não dois mundos separados."},{"c":"h3-0","n":78,"a":"h","g":"","t":"Os domínios naturais e a relação do ser humano com o ambiente","s":"Relação homem-natureza e a apropriação dos recursos naturais pelas sociedades ao longo do tempo","e":"Ao longo da história, as sociedades transformaram a natureza para obter alimento, abrigo, energia e matérias-primas. Agricultura, indústria e mineração ampliaram a escala e a velocidade dessas mudanças, mas os impactos variam conforme tecnologia, consumo e organização social. O Enem cobra diferentes formas de apropriação e suas consequências ambientais."},{"c":"h3-1","n":79,"a":"h","g":"","t":"Os domínios naturais e a relação do ser humano com o ambiente","s":"Impacto ambiental das atividades econômicas no Brasil","e":"Cada atividade econômica deixa marcas: desmatamento pode acompanhar a expansão agropecuária, a indústria pode poluir, a mineração pode causar rompimentos de barragens, e hidrelétricas alagam áreas para formar reservatórios. O Enem explora casos brasileiros, como Mariana e Brumadinho, relacionando atividade, território, população e risco ambiental."},{"c":"h3-2","n":80,"a":"h","g":"","t":"Os domínios naturais e a relação do ser humano com o ambiente","s":"Recursos minerais e energéticos: exploração e impactos","e":"Recursos minerais, como ferro e bauxita, e energéticos, como petróleo, carvão e água para hidrelétricas, sustentam a economia. Mas extrair esses recursos gera impactos: desmatamento, poluição, conflitos com comunidades. O Enem pergunta sobre o custo ambiental da energia e da mineração."},{"c":"h3-3","n":81,"a":"h","g":"","t":"Os domínios naturais e a relação do ser humano com o ambiente","s":"Recursos hídricos","e":"O Brasil tem muita água doce, distribuída de forma desigual. A Amazônia concentra grande disponibilidade, enquanto o Semiárido tem chuvas mais irregulares. Uma cidade pode estar perto de um rio e ainda ter problemas de abastecimento, como uma caixa-d’água cheia ligada a canos ruins. No Enem, diferencie disponibilidade, qualidade e acesso."},{"c":"h3-4","n":82,"a":"h","g":"","t":"Os domínios naturais e a relação do ser humano com o ambiente","s":"Bacias hidrográficas e seus aproveitamentos","e":"Bacia hidrográfica é a área drenada por um rio principal e seus afluentes, delimitada por divisores de água. As bacias brasileiras são usadas para gerar energia, transportar cargas e irrigar. É como um funil gigante: a água escoa para uma saída comum, levando também efeitos da ocupação da área."},{"c":"h3-5","n":83,"a":"h","g":"","t":"Os domínios naturais e a relação do ser humano com o ambiente","s":"Questões ambientais contemporâneas: mudança climática, ilhas de calor, efeito estufa, chuva ácida, destruição da camada de ozônio","e":"O efeito estufa é natural e aquece a Terra, mas a queima de combustíveis o intensifica e causa mudança climática. As ilhas de calor são cidades mais quentes que o entorno, e a chuva ácida vem de poluentes no ar. Já a destruição da camada de ozônio, causada por gases como os CFCs, é um problema diferente do aquecimento: o ozônio filtra os raios ultravioleta. O Enem cobra causas e soluções."},{"c":"h3-6","n":84,"a":"h","g":"","t":"Os domínios naturais e a relação do ser humano com o ambiente","s":"Nova ordem ambiental internacional","e":"Desde os anos 1970, os países discutem o meio ambiente em conferências, como Estocolmo (1972) e a Rio-92, e firmam acordos, como o Protocolo de Kyoto (1997) e o Acordo de Paris (2015). O impasse é quem paga a conta: os países ricos poluíram mais ao longo da história, e os países em desenvolvimento querem crescer. Daí o princípio das \"responsabilidades comuns, porém diferenciadas\": todos cuidam do planeta, mas quem poluiu mais faz mais."},{"c":"h3-7","n":85,"a":"h","g":"","t":"Os domínios naturais e a relação do ser humano com o ambiente","s":"Políticas territoriais ambientais","e":"O governo cria regras para proteger o ambiente no território: o Código Florestal, as áreas de preservação, a fiscalização e os licenciamentos. Essas políticas definem onde se pode produzir e onde se deve preservar. É como o plano diretor de uma cidade, aplicado à natureza."},{"c":"h3-8","n":86,"a":"h","g":"","t":"Os domínios naturais e a relação do ser humano com o ambiente","s":"Uso e conservação dos recursos naturais, unidades de conservação, corredores ecológicos, zoneamento ecológico e econômico","e":"Unidades de conservação são áreas protegidas, como parques nacionais. Corredores ecológicos ligam áreas verdes para os animais circularem. O zoneamento ecológico-econômico divide o território conforme o uso mais adequado. Tudo isso tenta usar a natureza sem destruí-la."},{"c":"h3-9","n":87,"a":"h","g":"","t":"Os domínios naturais e a relação do ser humano com o ambiente","s":"Origem e evolução do conceito de sustentabilidade","e":"Sustentabilidade é atender às necessidades de hoje sem prejudicar as gerações futuras. O conceito ganhou força com o Relatório Brundtland (1987) e envolve três pilares: ambiental, social e econômico. É como gastar o rendimento da poupança sem mexer no valor guardado."},{"c":"h3-10","n":88,"a":"h","g":"","t":"Os domínios naturais e a relação do ser humano com o ambiente","s":"Estrutura interna da terra","e":"Pense na Terra como um pêssego: casca fina (a crosta), polpa grossa (o manto) e caroço (o núcleo, dividido em externo e interno). O manto é rocha sólida que se deforma muito devagar. A crosta e o topo rígido do manto formam a litosfera, partida em placas que se movem sobre a astenosfera. Esses movimentos explicam terremotos e vulcões."},{"c":"h3-11","n":89,"a":"h","g":"","t":"Os domínios naturais e a relação do ser humano com o ambiente","s":"Estruturas do solo e do relevo","e":"O solo resulta da ação do clima, dos organismos, do relevo, da rocha e do tempo; pode ser fértil ou não. O relevo são as formas da superfície, como planaltos, planícies, depressões e montanhas. Solo e relevo influenciam agricultura, ocupação e riscos, como erosão e deslizamentos."},{"c":"h3-12","n":90,"a":"h","g":"","t":"Os domínios naturais e a relação do ser humano com o ambiente","s":"Agentes internos e externos modeladores do relevo","e":"O relevo é moldado por forças de dentro da Terra (agentes internos, como tectonismo e vulcanismo), que levantam e dobram o terreno, e por forças de fora (agentes externos, como chuva, vento, rios e ação humana), que desgastam e depositam. É como uma escultura: uma força cria a forma, e a outra lixa e esculpe."},{"c":"h3-13","n":91,"a":"h","g":"","t":"Os domínios naturais e a relação do ser humano com o ambiente","s":"Situação geral da atmosfera e classificação climática","e":"A atmosfera é a camada de gases que envolve a Terra, e o clima é o comportamento médio do tempo num lugar ao longo dos anos. Os climas são classificados por temperatura e chuva, como equatorial, tropical, temperado e polar. Tempo é o que acontece hoje; clima é o padrão de anos."},{"c":"h3-14","n":92,"a":"h","g":"","t":"Os domínios naturais e a relação do ser humano com o ambiente","s":"Características climáticas do território brasileiro","e":"O Brasil tem vários climas: equatorial (quente e úmido, na Amazônia), tropical (com estação seca e chuvosa), semiárido (pouca chuva, no Sertão), tropical de altitude e subtropical (no Sul, com invernos mais frios). O clima explica a vegetação e a agricultura de cada região."},{"c":"h3-15","n":93,"a":"h","g":"","t":"Os domínios naturais e a relação do ser humano com o ambiente","s":"Grandes domínios da vegetação no Brasil e no mundo","e":"Os grandes domínios de vegetação dependem do clima, do solo, do relevo e da ação humana: florestas tropicais, savanas, desertos, tundras e florestas temperadas. No Brasil, destacam-se Amazônia, Cerrado, Caatinga, Mata Atlântica, Pampa e Pantanal. O Enem cobra características, distribuição e ameaças de cada domínio."},{"c":"h4-0","n":94,"a":"h","g":"","t":"Representação espacial","s":"Projeções cartográficas; leitura de mapas temáticos, físicos e políticos; tecnologias modernas aplicadas à cartografia","e":"Achatar a casca de uma laranja ajuda a imaginar uma projeção: sempre há distorção. Mercator amplia áreas perto dos polos. Mapas físicos mostram relevo ou rios. Políticos mostram fronteiras. Temáticos destacam dados como população. GPS e imagens de satélite ajudam a localizar e mapear. No Enem, confira legenda, escala e projeção."},{"c":"n0-0","n":95,"a":"n","g":"Física","t":"Conhecimentos básicos e fundamentais","s":"Noções de ordem de grandeza","e":"Ordem de grandeza é a potência de 10 mais próxima de um número: serve para estimar sem calcular tudo. Um prédio tem altura na ordem de 10 metros ou 100 metros, nunca de 1 milímetro. É como saber se uma compra custa dezenas ou milhares de reais. No Enem, ajuda a eliminar alternativas absurdas."},{"c":"n0-1","n":96,"a":"n","g":"Física","t":"Conhecimentos básicos e fundamentais","s":"Notação Científica","e":"Notação científica escreve números muito grandes ou pequenos como um número entre 1 e 10 multiplicado por uma potência de 10: 300.000.000 vira 3 × 10⁸. É uma forma compacta, como abreviar um nome muito longo. Para multiplicar, multiplique os números e some os expoentes."},{"c":"n0-2","n":97,"a":"n","g":"Física","t":"Conhecimentos básicos e fundamentais","s":"Sistema Internacional de Unidades","e":"O Sistema Internacional (SI) é a \"língua comum\" das medidas: metro para comprimento, quilograma para massa, segundo para tempo, ampere para corrente elétrica e kelvin para temperatura. Usar as mesmas unidades evita confusão, como todos usarem o mesmo idioma numa conversa. No Enem, saber converter unidades ajuda a resolver muitos problemas."},{"c":"n0-3","n":98,"a":"n","g":"Física","t":"Conhecimentos básicos e fundamentais","s":"Metodologia de investigação: a procura de regularidades e de sinais na interpretação física do mundo","e":"A física procura padrões na natureza: observa, mede, levanta hipóteses e testa. Se algo se repete sempre do mesmo jeito, pode virar uma lei. É como um detetive juntando pistas até descobrir a regra por trás dos fatos. O Enem cobra a leitura de experimentos e de conclusões."},{"c":"n0-4","n":99,"a":"n","g":"Física","t":"Conhecimentos básicos e fundamentais","s":"Observações e mensurações: representação de grandezas físicas como grandezas mensuráveis","e":"Medir é comparar uma grandeza com um padrão: a régua compara com o centímetro, o relógio com o segundo. Toda medida tem uma unidade e uma incerteza. Dizer \"5\" não basta: são 5 metros, 5 quilos ou 5 segundos? No Enem, ler tabelas e instrumentos com atenção às unidades é essencial."},{"c":"n0-5","n":100,"a":"n","g":"Física","t":"Conhecimentos básicos e fundamentais","s":"Ferramentas básicas: gráficos e vetores","e":"Gráficos mostram como uma grandeza muda em relação a outra, como a posição ao longo do tempo. Vetores são setas que mostram intensidade, direção e sentido. É como um mapa com setas de \"siga por aqui\". No Enem, a inclinação de um gráfico e o tamanho da seta trazem informação."},{"c":"n0-6","n":101,"a":"n","g":"Física","t":"Conhecimentos básicos e fundamentais","s":"Conceituação de grandezas vetoriais e escalares","e":"Grandeza escalar precisa só de um número e de uma unidade: massa, tempo, temperatura. Grandeza vetorial precisa também de direção e sentido: força, velocidade, aceleração. Dizer \"10 km/h\" não basta para um GPS; ele precisa saber \"para o norte\". Essa é a diferença."},{"c":"n0-7","n":102,"a":"n","g":"Física","t":"Conhecimentos básicos e fundamentais","s":"Operações básicas com vetores","e":"Somar vetores é juntar setas: se apontam no mesmo sentido, os valores se somam; em sentidos opostos, se subtraem; em ângulo reto, usa-se Pitágoras. É como duas pessoas puxando uma caixa: o resultado depende de para onde cada uma puxa."},{"c":"n1-0","n":103,"a":"n","g":"Física","t":"O movimento, o equilíbrio e a descoberta de leis físicas","s":"Grandezas fundamentais da mecânica: tempo, espaço, velocidade e aceleração","e":"Tempo diz quando, espaço diz onde, velocidade diz quão rápido a posição muda (v = Δs/Δt) e aceleração diz quão rápido a velocidade muda (a = Δv/Δt). É como dirigir: o velocímetro mostra a velocidade; pisar no acelerador ou no freio muda a velocidade, e isso é aceleração."},{"c":"n1-1","n":104,"a":"n","g":"Física","t":"O movimento, o equilíbrio e a descoberta de leis físicas","s":"Relação histórica entre força e movimento","e":"Aristóteles achava que, para algo continuar se movendo, era preciso uma força constante. Galileu e Newton mostraram o contrário: sem atrito, um objeto em movimento continua se movendo sozinho. A força serve para mudar o movimento, não para mantê-lo. Essa virada é muito cobrada no Enem."},{"c":"n1-2","n":105,"a":"n","g":"Física","t":"O movimento, o equilíbrio e a descoberta de leis físicas","s":"Descrições do movimento e sua interpretação: quantificação do movimento e sua descrição matemática e gráfica","e":"Descrever um movimento é dizer posição, velocidade e aceleração ao longo do tempo, por equações ou gráficos. No gráfico posição × tempo, a inclinação é a velocidade; no gráfico velocidade × tempo, a área sob a curva é o deslocamento. Ler gráficos é a habilidade número um aqui."},{"c":"n1-3","n":106,"a":"n","g":"Física","t":"O movimento, o equilíbrio e a descoberta de leis físicas","s":"Casos especiais de movimentos e suas regularidades observáveis","e":"Alguns movimentos têm padrões: no uniforme (MU), a velocidade é constante; no uniformemente variado (MUV), a aceleração é constante; na queda livre, todos os corpos caem com a mesma aceleração, se não houver ar. É como reconhecer um ritmo numa música: depois que você vê o padrão, prevê o resto."},{"c":"n1-4","n":107,"a":"n","g":"Física","t":"O movimento, o equilíbrio e a descoberta de leis físicas","s":"Conceito de inércia","e":"Inércia é a tendência de um corpo a continuar como está: parado, se estiver parado, ou em movimento, se estiver se movendo. Por isso você é jogado para a frente quando o ônibus freia de repente. Quanto maior a massa, maior a inércia. É a base da 1ª Lei de Newton."},{"c":"n1-5","n":108,"a":"n","g":"Física","t":"O movimento, o equilíbrio e a descoberta de leis físicas","s":"Noção de sistemas de referência inerciais e não inerciais","e":"Referencial é o ponto de vista usado para descrever o movimento. Quem está dentro de um trem vê o colega parado; quem está na plataforma pode vê-lo passar. Um referencial inercial é aquele em que um corpo sem força resultante permanece em repouso ou em movimento retilíneo uniforme. No ônibus freando, o referencial é não inercial, e surgem forças aparentes."},{"c":"n1-6","n":109,"a":"n","g":"Física","t":"O movimento, o equilíbrio e a descoberta de leis físicas","s":"Noção dinâmica de massa e quantidade de movimento (momento linear)","e":"Massa mede a resistência de um corpo a mudar de movimento. Quantidade de movimento é massa vezes velocidade (Q = m·v). Um caminhão devagar pode ter mais quantidade de movimento que uma bicicleta rápida. É por isso que é mais difícil parar um caminhão."},{"c":"n1-7","n":110,"a":"n","g":"Física","t":"O movimento, o equilíbrio e a descoberta de leis físicas","s":"Força e variação da quantidade de movimento","e":"Para mudar a quantidade de movimento de um corpo, é preciso aplicar força durante um tempo: isso é o impulso (I = F·Δt = ΔQ). Airbags aumentam o tempo da colisão e, assim, diminuem a força sobre o corpo. É como dobrar os joelhos ao pular: você amortece porque leva mais tempo para parar."},{"c":"n1-8","n":111,"a":"n","g":"Física","t":"O movimento, o equilíbrio e a descoberta de leis físicas","s":"Leis de Newton","e":"1ª lei (inércia): se a força resultante é zero, o corpo mantém o repouso ou o movimento retilíneo uniforme. 2ª lei: a força resultante é massa vezes aceleração (F = m·a). 3ª lei (ação e reação): se você empurra a parede, ela empurra você de volta com a mesma força. As duas forças agem em corpos diferentes, por isso não se anulam."},{"c":"n1-9","n":112,"a":"n","g":"Física","t":"O movimento, o equilíbrio e a descoberta de leis físicas","s":"Centro de massa e a ideia de ponto material","e":"Centro de massa é o ponto onde podemos imaginar que toda a massa do corpo está concentrada. Ponto material é um corpo cujo tamanho não importa no problema, como um carro numa viagem de 500 km. É como olhar um avião no mapa: ele vira um ponto, e isso simplifica as contas."},{"c":"n1-10","n":113,"a":"n","g":"Física","t":"O movimento, o equilíbrio e a descoberta de leis físicas","s":"Conceito de forças externas e internas","e":"Forças internas acontecem entre partes do mesmo sistema; forças externas vêm de fora. Num carro, você empurrar o painel não move o carro (força interna); o atrito do pneu com o chão move (força externa). Só forças externas mudam o movimento do sistema como um todo."},{"c":"n1-11","n":114,"a":"n","g":"Física","t":"O movimento, o equilíbrio e a descoberta de leis físicas","s":"Lei da conservação da quantidade de movimento (momento linear) e teorema do impulso","e":"Se nenhuma força externa atua, a quantidade de movimento total de um sistema se conserva. Na explosão de um fogo de artifício ou no recuo de uma arma, o que vai para um lado é compensado pelo que vai para o outro. Teorema do impulso: impulso = variação da quantidade de movimento."},{"c":"n1-12","n":115,"a":"n","g":"Física","t":"O movimento, o equilíbrio e a descoberta de leis físicas","s":"Momento de uma força (torque)","e":"Torque é a capacidade de uma força de girar algo: depende da força e da distância perpendicular até o eixo, chamada braço de alavanca (M = F·d). Por isso a maçaneta fica longe da dobradiça e uma chave de roda comprida facilita soltar o parafuso. Para o mesmo torque, um braço maior exige menos força."},{"c":"n1-13","n":116,"a":"n","g":"Física","t":"O movimento, o equilíbrio e a descoberta de leis físicas","s":"Condições de equilíbrio estático de ponto material e de corpos rígidos","e":"Um corpo está em equilíbrio quando não acelera nem gira. Para um ponto, basta a soma das forças ser zero. Para um corpo extenso, como uma gangorra, a soma dos torques também precisa ser zero. É por isso que uma criança leve consegue equilibrar um adulto sentando mais longe do centro."},{"c":"n1-14","n":117,"a":"n","g":"Física","t":"O movimento, o equilíbrio e a descoberta de leis físicas","s":"Força de atrito, força peso, força normal de contato e tração","e":"Peso é a força com que a Terra puxa o corpo (P = m·g). Normal é a força de apoio da superfície, perpendicular a ela. Atrito é a força que se opõe ao deslizamento. Tração é a força transmitida por cordas e cabos. Saber nomear cada uma é o primeiro passo para resolver qualquer questão de dinâmica."},{"c":"n1-15","n":118,"a":"n","g":"Física","t":"O movimento, o equilíbrio e a descoberta de leis físicas","s":"Diagramas de forças","e":"Diagrama de forças é um desenho do corpo isolado com uma seta para cada força que atua nele. É como um raio X das forças: mostra tudo o que puxa e empurra. Com o diagrama pronto, basta aplicar F = m·a em cada direção."},{"c":"n1-16","n":119,"a":"n","g":"Física","t":"O movimento, o equilíbrio e a descoberta de leis físicas","s":"Identificação das forças que atuam nos movimentos circulares","e":"Em todo movimento circular, a força resultante aponta para o centro da curva: é a força centrípeta. Ela não é uma força a mais, e sim o papel que outra força cumpre: num carro, o atrito dos pneus; num satélite, a gravidade; numa bola presa a um barbante, a tração. Sem ela, o corpo sairia pela tangente, em linha reta."},{"c":"n1-17","n":120,"a":"n","g":"Física","t":"O movimento, o equilíbrio e a descoberta de leis físicas","s":"Noção de força centrípeta e sua quantificação","e":"Força centrípeta é a força resultante que aponta para o centro e mantém o corpo na curva: Fc = m·v²/r. Mais velocidade ou curva mais fechada exigem mais força. Por isso curvas fechadas em alta velocidade são perigosas: o atrito pode não dar conta."},{"c":"n1-18","n":121,"a":"n","g":"Física","t":"O movimento, o equilíbrio e a descoberta de leis físicas","s":"A hidrostática: aspectos históricos e variáveis relevantes","e":"Hidrostática estuda fluidos parados, como água e ar. As variáveis principais são densidade (massa por volume) e pressão (força por área). Arquimedes, Pascal e Stevin descobriram as leis básicas. É a física por trás de barragens, mergulho e elevadores hidráulicos."},{"c":"n1-19","n":122,"a":"n","g":"Física","t":"O movimento, o equilíbrio e a descoberta de leis físicas","s":"Empuxo","e":"Um fluido empurra um corpo para cima com uma força igual ao peso do fluido deslocado. Se o empuxo superar o peso do corpo, ele acelera para cima. Quando o navio fica parado na superfície, desloca água suficiente para que o empuxo iguale seu peso."},{"c":"n1-20","n":123,"a":"n","g":"Física","t":"O movimento, o equilíbrio e a descoberta de leis físicas","s":"Princípios de Pascal, Arquimedes e Stevin: condições de flutuação, relação entre diferença de nível e pressão hidrostática","e":"Stevin: a pressão aumenta com a profundidade (p = d·g·h), por isso o ouvido dói no fundo da piscina. Pascal: a pressão aplicada num líquido se transmite igualmente para todo ele, como no macaco hidráulico. Arquimedes: o empuxo é igual ao peso do líquido deslocado. Flutua quem tem densidade menor que o líquido."},{"c":"n2-0","n":124,"a":"n","g":"Física","t":"Energia, trabalho e potência","s":"Conceituação de trabalho, energia e potência","e":"Energia é a capacidade de realizar trabalho; trabalho é a energia transferida quando uma força desloca algo (τ = F·d); potência é a rapidez dessa transferência (P = τ/Δt). Subir a escada correndo ou andando exige o mesmo trabalho, mas correndo a potência é maior."},{"c":"n2-1","n":125,"a":"n","g":"Física","t":"Energia, trabalho e potência","s":"Conceito de energia potencial e de energia cinética","e":"Energia cinética é a do movimento (Ec = m·v²/2): dobrar a velocidade quadruplica essa energia. Energia potencial é a energia guardada pela posição, como a de um objeto no alto (Ep = m·g·h) ou de uma mola esticada. Numa montanha-russa, uma se transforma na outra o tempo todo."},{"c":"n2-2","n":126,"a":"n","g":"Física","t":"Energia, trabalho e potência","s":"Conservação de energia mecânica e dissipação de energia","e":"Sem atrito, a energia mecânica (cinética + potencial) se conserva: o que diminui em uma forma aumenta na outra. Com atrito, parte dela vira calor e som: é a dissipação. A energia total não some, ela muda de forma. É como passar água de um copo para outro: um pouco respinga na mesa, mas não desaparece."},{"c":"n2-3","n":127,"a":"n","g":"Física","t":"Energia, trabalho e potência","s":"Trabalho da força gravitacional e energia potencial gravitacional","e":"O trabalho da força gravitacional depende apenas da diferença de altura, não do caminho: ao subir por uma rampa ou escada até a mesma altura, a gravidade realiza o mesmo trabalho (negativo), enquanto você realiza trabalho positivo de valor m·g·h. Esse trabalho aumenta a energia potencial gravitacional: Ep = m·g·h."},{"c":"n2-4","n":128,"a":"n","g":"Física","t":"Energia, trabalho e potência","s":"Forças conservativas e dissipativas","e":"Forças conservativas, como o peso e a força elástica, guardam a energia e devolvem depois: o trabalho não depende do caminho. Forças dissipativas, como o atrito e a resistência do ar, transformam energia mecânica em calor, que não volta. Freios esquentam por causa disso."},{"c":"n3-0","n":129,"a":"n","g":"Física","t":"A Mecânica e o funcionamento do Universo","s":"Força peso","e":"Peso é a força com que um planeta atrai um corpo: P = m·g. Massa é a quantidade de matéria e não muda; o peso muda conforme o lugar. Na Lua, você teria a mesma massa, mas pesaria cerca de seis vezes menos."},{"c":"n3-1","n":130,"a":"n","g":"Física","t":"A Mecânica e o funcionamento do Universo","s":"Aceleração gravitacional","e":"Aceleração gravitacional é o quanto a velocidade de um corpo em queda livre aumenta a cada segundo: na Terra, cerca de 9,8 m/s², arredondada para 10 no Enem. Sem ar, uma pena e um martelo cairiam juntos, como mostraram os astronautas na Lua."},{"c":"n3-2","n":131,"a":"n","g":"Física","t":"A Mecânica e o funcionamento do Universo","s":"Lei da Gravitação Universal","e":"Newton mostrou que todos os corpos com massa se atraem: a força é maior quanto maiores as massas e menor quanto maior a distância, caindo com o quadrado dela (F = G·M·m/d²). Dobrar a distância divide a força por quatro. A mesma lei explica a maçã caindo e a Lua girando."},{"c":"n3-3","n":132,"a":"n","g":"Física","t":"A Mecânica e o funcionamento do Universo","s":"Leis de Kepler","e":"1ª: as órbitas dos planetas são elipses, com o Sol em um dos focos. 2ª: o planeta se move mais rápido perto do Sol e mais lentamente longe dele. 3ª: quanto maior o semieixo maior da órbita, maior o período orbital (T² é proporcional a a³). Kepler descreveu como os planetas se movem; Newton explicou por quê."},{"c":"n3-4","n":133,"a":"n","g":"Física","t":"A Mecânica e o funcionamento do Universo","s":"Movimentos de corpos celestes","e":"Planetas, luas, cometas e satélites se movem sob a ação da gravidade, em órbitas. A rotação da Terra (24 h) causa o dia e a noite; a translação (cerca de 365 dias), com o eixo inclinado, causa as estações do ano. As fases da Lua dependem da posição dela em relação à Terra e ao Sol."},{"c":"n3-5","n":134,"a":"n","g":"Física","t":"A Mecânica e o funcionamento do Universo","s":"Influência na Terra: marés e variações climáticas","e":"As marés acontecem porque a Lua (e, em menor grau, o Sol) puxa a água dos oceanos com intensidades diferentes em cada lado da Terra. A inclinação do eixo e a órbita da Terra influenciam as estações e o clima ao longo do ano. A gravidade mexe até com o mar."},{"c":"n3-6","n":135,"a":"n","g":"Física","t":"A Mecânica e o funcionamento do Universo","s":"Concepções históricas sobre a origem do universo e sua evolução","e":"Muitos povos explicaram a origem do universo com mitos. A ciência passou do modelo geocêntrico (Terra no centro) para o heliocêntrico (Sol no centro) e, no século XX, desenvolveu o modelo do Big Bang: o universo evoluiu de um estado muito quente e denso, há cerca de 13,8 bilhões de anos, e continua se expandindo."},{"c":"n4-0","n":136,"a":"n","g":"Física","t":"Fenômenos Elétricos e Magnéticos","s":"Carga elétrica e corrente elétrica","e":"Carga elétrica é uma propriedade das partículas: prótons são positivos e elétrons, negativos. Cargas iguais se repelem e opostas se atraem. Corrente elétrica é o movimento organizado de cargas num fio, medido em ampères. É como água correndo num cano: a corrente é quanto passa por segundo."},{"c":"n4-1","n":137,"a":"n","g":"Física","t":"Fenômenos Elétricos e Magnéticos","s":"Lei de Coulomb","e":"A Lei de Coulomb diz que a força entre duas cargas é proporcional ao produto delas e cai com o quadrado da distância (F = k·Q·q/d²). Afastar as cargas o dobro reduz a força a um quarto. É a \"gravidade\" das cargas, só que pode atrair ou repelir."},{"c":"n4-2","n":138,"a":"n","g":"Física","t":"Fenômenos Elétricos e Magnéticos","s":"Campo elétrico e potencial elétrico","e":"Campo elétrico é a força que cada unidade de carga sente num ponto: diz para onde e com que intensidade a carga é empurrada. Potencial elétrico é a energia por unidade de carga nesse ponto, medida em volts. Pense num terreno: o campo é a inclinação, e o potencial é a altura. A diferença de potencial (tensão) é o que empurra a corrente num circuito."},{"c":"n4-3","n":139,"a":"n","g":"Física","t":"Fenômenos Elétricos e Magnéticos","s":"Linhas de campo","e":"Linhas de campo são desenhos que mostram a direção da força elétrica: saem das cargas positivas e chegam nas negativas. Onde as linhas estão mais juntas, o campo é mais forte. É como as setas de vento num mapa do tempo."},{"c":"n4-4","n":140,"a":"n","g":"Física","t":"Fenômenos Elétricos e Magnéticos","s":"Superfícies equipotenciais","e":"Superfícies equipotenciais reúnem pontos com o mesmo potencial elétrico e são sempre perpendiculares às linhas de campo. Mover uma carga ao longo delas não gasta energia. É como andar numa curva de nível de um mapa de montanha: você não sobe nem desce."},{"c":"n4-5","n":141,"a":"n","g":"Física","t":"Fenômenos Elétricos e Magnéticos","s":"Poder das pontas","e":"Em um condutor carregado, as cargas se acumulam mais nas regiões pontiagudas, onde o campo elétrico é mais intenso. A ponta favorece a ionização do ar e a descarga elétrica. Por isso, o para-raios oferece um caminho preferencial e seguro para a corrente do raio chegar ao solo; ele não “atrai” o raio de forma garantida."},{"c":"n4-6","n":142,"a":"n","g":"Física","t":"Fenômenos Elétricos e Magnéticos","s":"Blindagem","e":"Dentro de um condutor fechado, o campo elétrico externo é anulado: é a gaiola de Faraday. Por isso, dentro de um carro ou de um avião, você fica protegido de raios, e o celular perde sinal num elevador de metal. A casca metálica \"segura\" o campo do lado de fora."},{"c":"n4-7","n":143,"a":"n","g":"Física","t":"Fenômenos Elétricos e Magnéticos","s":"Capacitores","e":"Capacitor é um componente que armazena carga e energia elétrica entre duas placas separadas por um isolante, para liberar depois. É como uma caixa d'água do circuito: enche e depois solta de uma vez. O flash de uma câmera usa esse princípio."},{"c":"n4-8","n":144,"a":"n","g":"Física","t":"Fenômenos Elétricos e Magnéticos","s":"Efeito Joule","e":"Efeito Joule é o aquecimento de um condutor quando a corrente passa por ele: os elétrons esbarram nos átomos e geram calor. É assim que funcionam o chuveiro, o ferro de passar e a torradeira. Também explica por que fios finos demais esquentam e podem causar incêndio."},{"c":"n4-9","n":145,"a":"n","g":"Física","t":"Fenômenos Elétricos e Magnéticos","s":"Lei de Ohm","e":"Num resistor ôhmico, a resistência fica constante, e a tensão é proporcional à corrente: U = R·i. Por isso o gráfico U × i é uma reta. Com mais resistência, passa menos corrente para a mesma tensão. É como uma mangueira: apertar a ponta (mais resistência) diminui a vazão (corrente) para a mesma pressão (tensão)."},{"c":"n4-10","n":146,"a":"n","g":"Física","t":"Fenômenos Elétricos e Magnéticos","s":"Resistência elétrica e resistividade","e":"Resistência é a dificuldade que um material oferece à passagem da corrente. Ela depende do material (resistividade), do comprimento e da espessura do fio: R = ρ·L/A. Fio longo e fino resiste mais. É por isso que os fios do chuveiro são grossos."},{"c":"n4-11","n":147,"a":"n","g":"Física","t":"Fenômenos Elétricos e Magnéticos","s":"Relações entre grandezas elétricas: tensão, corrente, potência e energia","e":"Tensão (V) funciona como um empurrão, corrente (A) é o que passa, potência (W) é a energia por segundo (P = U·i) e energia é potência vezes tempo (E = P·Δt). Um chuveiro de 5.000 W ligado por 1 h consome 5 kWh. No Enem, essas contas de luz aparecem muito."},{"c":"n4-12","n":148,"a":"n","g":"Física","t":"Fenômenos Elétricos e Magnéticos","s":"Circuitos elétricos simples","e":"Circuito é um caminho fechado para a corrente: fonte, fios e aparelhos. Em série, os componentes ficam um atrás do outro e a mesma corrente passa por todos; se um queima, tudo apaga. Em paralelo, cada um tem o seu caminho e recebe a mesma tensão, como as tomadas de uma casa."},{"c":"n4-13","n":149,"a":"n","g":"Física","t":"Fenômenos Elétricos e Magnéticos","s":"Correntes contínua e alternada","e":"Na corrente contínua (CC), os elétrons apresentam fluxo preferencial em um sentido, como nas pilhas e baterias. Na alternada (CA), esse movimento oscila e muda de sentido 60 vezes por segundo no Brasil, como na tomada. A CA facilita a transformação para alta tensão, reduzindo perdas no transporte por longas distâncias."},{"c":"n4-14","n":150,"a":"n","g":"Física","t":"Fenômenos Elétricos e Magnéticos","s":"Medidores elétricos","e":"O amperímetro mede a corrente e é ligado em série, no caminho da corrente. O voltímetro mede a tensão e é ligado em paralelo, entre dois pontos. O multímetro faz as duas coisas. Ligar errado pode estragar o aparelho ou dar leitura falsa."},{"c":"n4-15","n":151,"a":"n","g":"Física","t":"Fenômenos Elétricos e Magnéticos","s":"Representação gráfica de circuitos","e":"Circuitos são desenhados com esquemas: linhas para os fios e símbolos para os componentes. O esquema mostra a lógica das ligações, não a aparência real. É como o mapa do metrô: não mostra as ruas, mas deixa claro como as estações se conectam."},{"c":"n4-16","n":152,"a":"n","g":"Física","t":"Fenômenos Elétricos e Magnéticos","s":"Símbolos convencionais","e":"Cada componente tem um símbolo: zigue-zague ou retângulo para resistor, traços longo e curto para pilha, círculo com A para amperímetro, com V para voltímetro, e uma chave aberta ou fechada. Conhecer os símbolos é como conhecer as placas de trânsito: sem isso, não dá para ler o mapa."},{"c":"n4-17","n":153,"a":"n","g":"Física","t":"Fenômenos Elétricos e Magnéticos","s":"Potência e consumo de energia em dispositivos elétricos","e":"A potência de um aparelho (em watts) diz quanta energia ele usa por segundo. O consumo é potência vezes tempo de uso, em kWh, que é o que a conta de luz cobra. Um chuveiro potente ligado por pouco tempo pode gastar mais que uma lâmpada ligada o dia todo."},{"c":"n4-18","n":154,"a":"n","g":"Física","t":"Fenômenos Elétricos e Magnéticos","s":"Campo magnético","e":"Campo magnético é a região ao redor de um ímã ou de uma corrente elétrica onde podem surgir forças magnéticas. Correntes elétricas criam campos magnéticos, e a variação do campo magnético pode induzir correntes em condutores. Esse é o princípio dos motores e geradores. Eletricidade e magnetismo estão relacionados."},{"c":"n4-19","n":155,"a":"n","g":"Física","t":"Fenômenos Elétricos e Magnéticos","s":"Imãs permanentes","e":"Ímãs permanentes têm polo norte e polo sul: polos iguais se repelem e diferentes se atraem. Se você corta um ímã ao meio, cada pedaço vira um ímã completo, com os dois polos. Não existe um polo sozinho."},{"c":"n4-20","n":156,"a":"n","g":"Física","t":"Fenômenos Elétricos e Magnéticos","s":"Linhas de campo magnético","e":"As linhas de campo magnético saem do polo norte e entram no polo sul, formando caminhos fechados. Limalha de ferro sobre um papel em cima de um ímã mostra essas linhas. Onde estão mais juntas, o campo é mais forte, como perto dos polos."},{"c":"n4-21","n":157,"a":"n","g":"Física","t":"Fenômenos Elétricos e Magnéticos","s":"Campo magnético terrestre","e":"A ponta norte da bússola se alinha à direção do campo magnético local. Em muitos lugares ela aponta aproximadamente para o norte geográfico, com um desvio chamado declinação magnética. O campo terrestre também desvia muitas partículas solares. Parte delas interage com a atmosfera e ajuda a produzir auroras."},{"c":"n5-0","n":158,"a":"n","g":"Física","t":"Oscilações, ondas, óptica e radiação","s":"Feixes e frentes de ondas","e":"Uma onda se espalha a partir de uma fonte, como os círculos de uma pedra jogada na água. A frente de onda é a linha formada pelos pontos que estão na mesma fase da onda; o raio é a seta que mostra a direção de propagação. Raio e frente de onda são sempre perpendiculares."},{"c":"n5-1","n":159,"a":"n","g":"Física","t":"Oscilações, ondas, óptica e radiação","s":"Reflexão e refração","e":"Reflexão: a onda bate numa superfície e volta, como a luz no espelho ou o eco do som. Refração: a onda muda de meio e de velocidade, e por isso desvia, como o canudo que parece quebrado dentro do copo d'água. Na reflexão, o ângulo de chegada é igual ao de saída."},{"c":"n5-2","n":160,"a":"n","g":"Física","t":"Oscilações, ondas, óptica e radiação","s":"Óptica geométrica: lentes e espelhos","e":"Espelhos refletem a luz: o espelho plano forma imagens do mesmo tamanho; o côncavo pode ampliar (espelho de maquiagem); o convexo amplia o campo de visão (retrovisor). Lentes refratam a luz: a convergente junta os raios (lupa) e a divergente os espalha. Óculos corrigem a visão com lentes."},{"c":"n5-3","n":161,"a":"n","g":"Física","t":"Oscilações, ondas, óptica e radiação","s":"Formação de imagens","e":"Uma imagem se forma onde os raios de luz se encontram, ou parecem se encontrar. Imagem real pode ser projetada numa tela, como no cinema; imagem virtual só é vista olhando para o espelho ou a lente. Ela pode ser direita ou invertida, maior ou menor."},{"c":"n5-4","n":162,"a":"n","g":"Física","t":"Oscilações, ondas, óptica e radiação","s":"Instrumentos ópticos simples","e":"Lupa, câmera, projetor, telescópio e microscópio usam lentes e espelhos para ampliar ou formar imagens. O olho humano também é um instrumento óptico: o cristalino é uma lente, e a retina é a tela. Miopia e hipermetropia são problemas de foco corrigidos com lentes."},{"c":"n5-5","n":163,"a":"n","g":"Física","t":"Oscilações, ondas, óptica e radiação","s":"Fenômenos ondulatórios","e":"As ondas fazem coisas que partículas não fazem: difração (contornar obstáculos, por isso você ouve alguém atrás de um muro), interferência (ondas que se somam ou se anulam, como no fone com cancelamento de ruído) e ressonância (uma taça que quebra com um som na frequência certa)."},{"c":"n5-6","n":164,"a":"n","g":"Física","t":"Oscilações, ondas, óptica e radiação","s":"Pulsos e ondas","e":"Pulso é uma perturbação única que se propaga; onda é uma sequência de pulsos. Ondas transportam energia sem transportar matéria: na \"ola\" do estádio, a onda dá a volta, mas cada torcedor fica no seu lugar."},{"c":"n5-7","n":165,"a":"n","g":"Física","t":"Oscilações, ondas, óptica e radiação","s":"Período, frequência, ciclo","e":"Período (T) é o tempo de uma oscilação completa; frequência (f) é quantas oscilações acontecem por segundo, em hertz; ciclo é uma volta completa. Um é o inverso do outro (f = 1/T). Se um pêndulo leva 2 s por vai e vem, a frequência é 0,5 Hz."},{"c":"n5-8","n":166,"a":"n","g":"Física","t":"Oscilações, ondas, óptica e radiação","s":"Propagação: relação entre velocidade, frequência e comprimento de onda","e":"A velocidade de uma onda é o comprimento de onda vezes a frequência: v = λ·f. Num mesmo meio, a velocidade é fixa, então, se a frequência aumenta, o comprimento de onda diminui. É a equação fundamental da ondulatória no Enem."},{"c":"n5-9","n":167,"a":"n","g":"Física","t":"Oscilações, ondas, óptica e radiação","s":"Ondas em diferentes meios de propagação","e":"A velocidade da onda depende do meio: o som é mais rápido na água e nos sólidos do que no ar, e não se propaga no vácuo. A luz é mais rápida no vácuo e mais lenta no vidro e na água. Ondas mecânicas precisam de um meio; as eletromagnéticas, não."},{"c":"n6-0","n":168,"a":"n","g":"Física","t":"O calor e os fenômenos térmicos","s":"Conceitos de calor e de temperatura","e":"Temperatura mede a agitação das partículas de um corpo. Calor é a energia que passa de um corpo mais quente para um mais frio. Um corpo não \"tem\" calor: ele tem temperatura e troca calor. É como a água entre dois copos ligados: ela flui do nível mais alto para o mais baixo."},{"c":"n6-1","n":169,"a":"n","g":"Física","t":"O calor e os fenômenos térmicos","s":"Escalas termométricas","e":"As escalas mais usadas são Celsius (0 °C no gelo e 100 °C na água fervendo, ao nível do mar), Fahrenheit (32 °F e 212 °F) e Kelvin (absoluta, que começa no zero absoluto; 0 °C = 273 K). Para converter: C/5 = (F − 32)/9 = (K − 273)/5."},{"c":"n6-2","n":170,"a":"n","g":"Física","t":"O calor e os fenômenos térmicos","s":"Transferência de calor e equilíbrio térmico","e":"O calor passa por condução (contato, como a panela no fogo), convecção (movimento do fluido, como o ar quente subindo) e irradiação (ondas, como o calor do Sol). Quando dois corpos chegam à mesma temperatura, param de trocar calor: é o equilíbrio térmico."},{"c":"n6-3","n":171,"a":"n","g":"Física","t":"O calor e os fenômenos térmicos","s":"Capacidade calorífica e calor específico","e":"Capacidade calorífica é a quantidade de calor necessária para aumentar em 1 °C a temperatura de um corpo. Calor específico é essa quantidade por unidade de massa; a água tem valor alto, por isso demora para esquentar e esfriar. O mar ajuda a regular o clima litorâneo. As fórmulas são C = Q/ΔT e Q = m·c·ΔT."},{"c":"n6-4","n":172,"a":"n","g":"Física","t":"O calor e os fenômenos térmicos","s":"Condução do calor","e":"Na condução, o calor passa de partícula em partícula, sem que elas mudem de lugar. Metais conduzem bem (a colher esquenta na panela); madeira, isopor e ar conduzem mal, por isso são isolantes. Cabos de panela de madeira usam essa ideia."},{"c":"n6-5","n":173,"a":"n","g":"Física","t":"O calor e os fenômenos térmicos","s":"Dilatação térmica","e":"Quase tudo aumenta de tamanho quando esquenta: é a dilatação. Por isso pontes e trilhos têm juntas com espaço vazio, e uma tampa metálica abre mais fácil sob água quente. A água é diferente: entre 0 °C e 4 °C, ela diminui de volume ao esquentar. E o gelo flutua por outro motivo: ao congelar, a água forma uma estrutura cheia de espaços e fica menos densa que a líquida."},{"c":"n6-6","n":174,"a":"n","g":"Física","t":"O calor e os fenômenos térmicos","s":"Mudanças de estado físico e calor latente de transformação","e":"Para mudar de estado físico (fundir, ferver), a substância recebe calor, mas a temperatura fica parada até a mudança terminar: esse é o calor latente (Q = m·L). Gelo derretendo fica em 0 °C até virar todo água. Suor evaporando tira calor da pele."},{"c":"n6-7","n":175,"a":"n","g":"Física","t":"O calor e os fenômenos térmicos","s":"Comportamento de gases ideais","e":"No gás ideal, pressão, volume e temperatura se relacionam: p·V = n·R·T, sempre com a temperatura em kelvin. Com a mesma quantidade de gás, aquecer num recipiente rígido aumenta a pressão (por isso latas de spray não devem ir ao fogo); mantendo a temperatura, aumentar o volume diminui a pressão. A pressão vem das colisões das partículas com as paredes."},{"c":"n6-8","n":176,"a":"n","g":"Física","t":"O calor e os fenômenos térmicos","s":"Máquinas térmicas","e":"Máquina térmica transforma calor em trabalho: recebe calor de uma fonte quente, usa parte para se mover e joga o resto numa fonte fria. Motores de carro e usinas térmicas funcionam assim. Nenhuma máquina aproveita 100% do calor."},{"c":"n6-9","n":177,"a":"n","g":"Física","t":"O calor e os fenômenos térmicos","s":"Ciclo de Carnot","e":"O ciclo de Carnot é um ciclo ideal que dá o maior rendimento possível entre duas temperaturas: η = 1 − Tfria/Tquente, com as temperaturas em kelvin. Nenhuma máquina real supera esse limite. Ele serve como régua para comparar motores."},{"c":"n6-10","n":178,"a":"n","g":"Física","t":"O calor e os fenômenos térmicos","s":"Leis da Termodinâmica","e":"1ª lei: a energia se conserva (calor recebido = trabalho realizado + variação da energia interna). 2ª lei: o calor flui espontaneamente do quente para o frio, e nenhuma máquina converte todo calor em trabalho. É como um orçamento: não dá para gastar mais do que entra, e sempre há perdas."},{"c":"n6-11","n":179,"a":"n","g":"Física","t":"O calor e os fenômenos térmicos","s":"Aplicações e fenômenos térmicos de uso cotidiano","e":"Geladeira, ar-condicionado, garrafa térmica, panela de pressão e roupas de frio usam a termologia. A garrafa térmica, por exemplo, tem vácuo (contra condução e convecção) e espelho (contra irradiação). O Enem adora explicar aparelhos do dia a dia pela física."},{"c":"n6-12","n":180,"a":"n","g":"Física","t":"O calor e os fenômenos térmicos","s":"Compreensão de fenômenos climáticos relacionados ao ciclo da água","e":"O ciclo da água envolve mudanças de estado: a energia do Sol favorece a evaporação, o vapor d’água é transportado, esfria e condensa, formando nuvens; depois, pode cair como chuva. Orvalho e neblina resultam de condensação, enquanto a geada se forma por deposição do vapor em superfícies frias. A física do calor ajuda a explicar esses fenômenos climáticos."},{"c":"n7-0","n":181,"a":"n","g":"Química","t":"Transformações químicas","s":"Evidências de transformações químicas","e":"Uma transformação química forma substâncias novas. As pistas são: mudança de cor, liberação de gás (bolhas), formação de sólido (precipitado), luz ou mudança de temperatura. Ferro enferrujando e bolo assando são exemplos. Já gelo derretendo é transformação física: continua sendo água."},{"c":"n7-1","n":182,"a":"n","g":"Química","t":"Transformações químicas","s":"Interpretando transformações químicas","e":"Numa reação, os átomos dos reagentes se separam e se reorganizam em novas combinações, os produtos. Nenhum átomo some nem aparece: eles só trocam de parceiro. É como desmontar peças de Lego e montar outro brinquedo com as mesmas peças."},{"c":"n7-2","n":183,"a":"n","g":"Química","t":"Transformações químicas","s":"Sistemas Gasosos: Lei dos gases","e":"Os gases seguem relações simples: com temperatura constante, aumentar a pressão reduz o volume (lei de Boyle); com pressão constante, aumentar a temperatura aumenta o volume (lei de Charles); com volume constante, aumentar a temperatura aumenta a pressão (lei de Gay-Lussac). Por isso, a pressão dos pneus tende a subir no calor."},{"c":"n7-3","n":184,"a":"n","g":"Química","t":"Transformações químicas","s":"Equação geral dos gases ideais, Princípio de Avogadro, conceito de molécula","e":"A equação geral junta tudo: p·V = n·R·T. O Princípio de Avogadro diz que volumes iguais de gases diferentes, na mesma pressão e temperatura, têm o mesmo número de moléculas. Molécula é o grupo de átomos ligados que forma a menor parte de uma substância."},{"c":"n7-4","n":185,"a":"n","g":"Química","t":"Transformações químicas","s":"Massa molar, volume molar dos gases","e":"Massa molar é a massa de 1 mol de uma substância, em g/mol: a da água é 18 g/mol. Volume molar é o espaço ocupado por 1 mol de gás: cerca de 22,4 L nas condições normais (0 °C e 1 atm). Com isso, dá para converter gramas em litros de gás."},{"c":"n7-5","n":186,"a":"n","g":"Química","t":"Transformações químicas","s":"Teoria cinética dos gases","e":"A teoria cinética diz que um gás é formado por partículas em movimento constante e desordenado, que se chocam com as paredes do recipiente, e isso é a pressão. Quanto maior a temperatura, mais rápido elas se movem. É como pipoca estourando dentro de uma panela fechada."},{"c":"n7-6","n":187,"a":"n","g":"Química","t":"Transformações químicas","s":"Misturas gasosas","e":"Numa mistura de gases, como o ar, cada gás contribui com uma parte da pressão total: a pressão parcial (Lei de Dalton). O ar tem cerca de 78% de nitrogênio e 21% de oxigênio. A pressão parcial de cada gás é proporcional à quantidade dele na mistura."},{"c":"n7-7","n":188,"a":"n","g":"Química","t":"Transformações químicas","s":"Modelo corpuscular da matéria","e":"O modelo corpuscular diz que toda matéria é feita de partículas minúsculas, com espaços entre elas e sempre em movimento. Nos sólidos, ficam presas e juntas; nos líquidos, deslizam; nos gases, ficam soltas e afastadas. Esse modelo explica os estados físicos e a dilatação."},{"c":"n7-8","n":189,"a":"n","g":"Química","t":"Transformações químicas","s":"Modelo atômico de Dalton","e":"Dalton (1808) propôs que o átomo é uma esfera maciça e indivisível, como uma bola de bilhar. Átomos de um mesmo elemento são iguais, e as reações apenas os rearranjam. Foi o primeiro modelo científico do átomo."},{"c":"n7-9","n":190,"a":"n","g":"Química","t":"Transformações químicas","s":"Natureza elétrica da matéria: Modelo Atômico de Thomson, Rutherford, Rutherford-Bohr","e":"Thomson descobriu o elétron e imaginou o átomo como um \"pudim de passas\": uma massa positiva com elétrons espalhados. Rutherford bombardeou uma lâmina de ouro e viu que o átomo é quase todo vazio, com um núcleo pequeno e denso. Bohr acrescentou níveis de energia, como degraus: o elétron absorve energia para subir e emite luz ao descer. É o que explica os fogos coloridos."},{"c":"n7-10","n":191,"a":"n","g":"Química","t":"Transformações químicas","s":"Átomos e sua estrutura","e":"O átomo tem um núcleo com prótons (carga positiva) e nêutrons (sem carga), e uma eletrosfera com elétrons (carga negativa). O núcleo é minúsculo, mas concentra quase toda a massa. Se o átomo fosse um estádio, o núcleo seria uma formiga no centro do campo."},{"c":"n7-11","n":192,"a":"n","g":"Química","t":"Transformações químicas","s":"Número atômico, número de massa, isótopos, massa atômica","e":"Número atômico (Z) é o número de prótons e define o elemento. Número de massa (A) é prótons + nêutrons. Isótopos são átomos do mesmo elemento com números diferentes de nêutrons, como o carbono-12 e o carbono-14. A massa atômica da tabela é a média ponderada dos isótopos."},{"c":"n7-12","n":193,"a":"n","g":"Química","t":"Transformações químicas","s":"Elementos químicos e Tabela Periódica","e":"A Tabela Periódica organiza os elementos por número atômico. Colunas (grupos ou famílias) reúnem elementos com propriedades parecidas, como os metais alcalinos e os gases nobres. Linhas (períodos) indicam o número de camadas de elétrons. É como um mapa: pela posição, você prevê o comportamento do elemento."},{"c":"n7-13","n":194,"a":"n","g":"Química","t":"Transformações químicas","s":"Reações químicas","e":"Reação química é o processo em que reagentes viram produtos, representado por uma equação: reagentes → produtos. Existem tipos: síntese (juntar), decomposição (separar), simples troca e dupla troca. A combustão é uma reação com o oxigênio que libera energia."},{"c":"n8-0","n":195,"a":"n","g":"Química","t":"Representação das transformações químicas","s":"Fórmulas químicas","e":"Fórmula química mostra quais elementos e quantos átomos formam uma substância: H₂O tem 2 hidrogênios e 1 oxigênio. O número pequeno embaixo (índice) conta os átomos. É como uma receita resumida: diz os ingredientes e as quantidades."},{"c":"n8-1","n":196,"a":"n","g":"Química","t":"Representação das transformações químicas","s":"Balanceamento de equações químicas","e":"Balancear é ajustar os números na frente das fórmulas (coeficientes) para que haja o mesmo número de cada átomo dos dois lados da equação. Na reação 2H₂ + O₂ → 2H₂O, há 4 hidrogênios e 2 oxigênios de cada lado. É contar para garantir que nada sumiu."},{"c":"n8-2","n":197,"a":"n","g":"Química","t":"Representação das transformações químicas","s":"Aspectos quantitativos das transformações químicas","e":"As reações acontecem em proporções fixas, como uma receita: se a receita pede 2 ovos para 1 xícara de farinha, o dobro de farinha exige o dobro de ovos. Na química, essas proporções vêm dos coeficientes da equação balanceada e permitem prever quanto se forma de produto."},{"c":"n8-3","n":198,"a":"n","g":"Química","t":"Representação das transformações químicas","s":"Leis ponderais das reações químicas","e":"Lavoisier: numa reação em sistema fechado, a massa total se conserva (\"nada se perde, nada se cria, tudo se transforma\"). Proust: uma substância tem sempre a mesma proporção em massa dos seus elementos; a água tem sempre 1 g de hidrogênio para 8 g de oxigênio."},{"c":"n8-4","n":199,"a":"n","g":"Química","t":"Representação das transformações químicas","s":"Determinação de fórmulas químicas","e":"Determinar a fórmula é descobrir quais átomos e em que proporção formam uma substância, a partir das porcentagens em massa. Fórmula mínima é a proporção mais simples; fórmula molecular é o número real de átomos. A glicose tem fórmula mínima CH₂O e molecular C₆H₁₂O₆."},{"c":"n8-5","n":200,"a":"n","g":"Química","t":"Representação das transformações químicas","s":"Grandezas Químicas: massa, volume, mol, massa molar, constante de Avogadro","e":"Mol é uma quantidade: 6,02 × 10²³ partículas (constante de Avogadro), como \"dúzia\" é 12. Massa molar é a massa de 1 mol (g/mol). Com isso, converte-se massa em número de partículas. Uma dúzia de ovos e uma dúzia de melancias têm o mesmo número de itens, mas massas diferentes."},{"c":"n8-6","n":201,"a":"n","g":"Química","t":"Representação das transformações químicas","s":"Cálculos estequiométricos","e":"Estequiometria é a regra de três da química: usando a equação balanceada, calcula-se quanto reagente é preciso ou quanto produto se forma. O caminho é: converter para mol, usar a proporção da equação e voltar para a unidade pedida. Algumas questões ainda pedem ajuste pela pureza, pelo rendimento ou pelo reagente limitante. É um dos temas de química mais cobrados no Enem."},{"c":"n9-0","n":202,"a":"n","g":"Química","t":"Materiais, suas propriedades e usos","s":"Propriedades de materiais","e":"Cada material tem propriedades que ajudam a identificá-lo e a escolher o seu uso: densidade, pontos de fusão e ebulição, dureza, condutividade, solubilidade. Panela é de metal porque conduz calor; cabo é de plástico porque isola. A propriedade explica o uso."},{"c":"n9-1","n":203,"a":"n","g":"Química","t":"Materiais, suas propriedades e usos","s":"Estados físicos de materiais","e":"Os estados físicos são sólido (forma e volume fixos), líquido (volume fixo, forma do recipiente) e gasoso (sem forma nem volume fixos). O que muda é o quanto as partículas estão presas umas às outras. A mesma água pode estar nos três estados."},{"c":"n9-2","n":204,"a":"n","g":"Química","t":"Materiais, suas propriedades e usos","s":"Mudanças de estado","e":"Fusão: sólido para líquido. Solidificação: o contrário. Vaporização: líquido para gás (evaporação lenta, ebulição rápida). Condensação: gás para líquido. Sublimação: sólido direto para gás, como a naftalina. A substância pura muda de estado a uma temperatura constante."},{"c":"n9-3","n":205,"a":"n","g":"Química","t":"Materiais, suas propriedades e usos","s":"Misturas: tipos e métodos de separação","e":"Misturas homogêneas têm uma fase só (água com sal); heterogêneas têm mais de uma (água e óleo). Para separar: filtração (sólido de líquido), decantação (líquidos que não se misturam), destilação (pela diferença de ponto de ebulição), evaporação, imantação e outras. O método depende da diferença entre os componentes."},{"c":"n9-4","n":206,"a":"n","g":"Química","t":"Materiais, suas propriedades e usos","s":"Substâncias químicas: classificação e características gerais","e":"Substância simples é formada por um só elemento (O₂, Fe); substância composta tem mais de um (H₂O, NaCl). Substâncias puras têm propriedades fixas, como o ponto de ebulição; misturas, não. É a diferença entre um ingrediente e um prato pronto."},{"c":"n9-5","n":207,"a":"n","g":"Química","t":"Materiais, suas propriedades e usos","s":"Metais e Ligas metálicas","e":"Metais conduzem calor e eletricidade, têm brilho e podem ser moldados em fios e chapas. Ligas metálicas são misturas de metais, ou de metal com outro elemento, que melhoram as propriedades: aço (ferro + carbono), bronze (cobre + estanho), latão (cobre + zinco)."},{"c":"n9-6","n":208,"a":"n","g":"Química","t":"Materiais, suas propriedades e usos","s":"Ferro, cobre e alumínio","e":"Ferro: abundante e resistente, usado no aço, mas enferruja. Cobre: ótimo condutor, usado em fios elétricos. Alumínio: leve e resistente à corrosão, usado em latas e janelas, e muito reciclável. O Enem cobra a obtenção, os usos e os impactos ambientais desses metais."},{"c":"n9-7","n":209,"a":"n","g":"Química","t":"Materiais, suas propriedades e usos","s":"Ligações metálicas","e":"Na ligação metálica, os átomos de metal ficam organizados e liberam elétrons que circulam livremente entre eles: o \"mar de elétrons\". É por isso que os metais conduzem eletricidade e calor, e podem ser dobrados sem quebrar."},{"c":"n9-8","n":210,"a":"n","g":"Química","t":"Materiais, suas propriedades e usos","s":"Substâncias iônicas: características e propriedades","e":"Substâncias iônicas são formadas por íons positivos e negativos que se atraem fortemente. Por isso são sólidas à temperatura ambiente, têm ponto de fusão alto e conduzem eletricidade quando dissolvidas em água ou derretidas, mas não como sólidos. O sal de cozinha é o exemplo clássico."},{"c":"n9-9","n":211,"a":"n","g":"Química","t":"Materiais, suas propriedades e usos","s":"Substâncias iônicas do grupo: cloreto, carbonato, nitrato e sulfato","e":"Cloretos (Cl⁻, como o NaCl, sal de cozinha), carbonatos (CO₃²⁻, como o calcário, CaCO₃), nitratos (NO₃⁻, usados em fertilizantes) e sulfatos (SO₄²⁻, como o gesso) são sais muito presentes no cotidiano. O Enem cobra os seus usos e os seus impactos, como o excesso de nitratos na água."},{"c":"n9-10","n":212,"a":"n","g":"Química","t":"Materiais, suas propriedades e usos","s":"Ligação iônica","e":"Na ligação iônica, um metal doa elétrons e um ametal recebe, formando íons de cargas opostas que se atraem. O sódio doa 1 elétron ao cloro e formam o NaCl. É como uma troca em que os dois ficam estáveis e passam a se atrair."},{"c":"n9-11","n":213,"a":"n","g":"Química","t":"Materiais, suas propriedades e usos","s":"Substâncias moleculares: características e propriedades","e":"Substâncias moleculares são formadas por moléculas, átomos ligados por compartilhamento de elétrons. Costumam ter pontos de fusão e de ebulição mais baixos que as iônicas e não conduzem eletricidade quando puras. Água, açúcar e gás oxigênio são exemplos."},{"c":"n9-12","n":214,"a":"n","g":"Química","t":"Materiais, suas propriedades e usos","s":"Substâncias moleculares: H2, O2, N2, Cl2, NH3, H2O, HCl, CH4","e":"O gás hidrogênio (H₂) é combustível; o oxigênio (O₂) participa da respiração e mantém combustões; o nitrogênio (N₂) é o principal componente do ar; o cloro (Cl₂) pode ser usado para desinfetar água; a amônia (NH₃) é matéria-prima de fertilizantes; a água (H₂O) é solvente; o HCl forma parte do suco gástrico; e o metano (CH₄) compõe o gás natural."},{"c":"n9-13","n":215,"a":"n","g":"Química","t":"Materiais, suas propriedades e usos","s":"Ligação Covalente","e":"Na ligação covalente, os átomos compartilham pares de elétrons em vez de doar. Acontece entre ametais e hidrogênio. Na água, o oxigênio divide elétrons com dois hidrogênios. É como dois vizinhos que dividem o mesmo muro."},{"c":"n9-14","n":216,"a":"n","g":"Química","t":"Materiais, suas propriedades e usos","s":"Polaridade de moléculas","e":"Uma molécula é polar quando os elétrons ficam mais puxados para um lado, criando um polo positivo e um negativo, como na água. O formato conta: no CO₂, as ligações são polares, mas a molécula é reta e os polos se anulam, então ela é apolar. Regra prática: semelhante dissolve semelhante. Por isso água e óleo não se misturam."},{"c":"n9-15","n":217,"a":"n","g":"Química","t":"Materiais, suas propriedades e usos","s":"Forças intermoleculares","e":"Forças intermoleculares são atrações entre moléculas. A mais forte é a ligação de hidrogênio (na água), depois vem a dipolo-dipolo e, por último, a dipolo induzido. Quanto mais fortes, maior o ponto de ebulição. A água ferve a 100 °C justamente por causa das ligações de hidrogênio."},{"c":"n9-16","n":218,"a":"n","g":"Química","t":"Materiais, suas propriedades e usos","s":"Relação entre estruturas, propriedade e aplicação das substâncias","e":"A estrutura de uma substância (tipo de ligação, polaridade, forças entre moléculas) explica as suas propriedades, e as propriedades explicam o uso. O sabão tem uma parte polar e outra apolar, por isso tira gordura. No Enem, a pergunta é quase sempre por que um material serve para algo."},{"c":"n10-0","n":219,"a":"n","g":"Química","t":"Água","s":"Ocorrência e importância na vida animal e vegetal","e":"A água é essencial para a vida: transporta nutrientes, regula a temperatura do corpo, participa da fotossíntese e é o meio onde acontecem as reações das células. Cerca de 60% do corpo humano é água. Sem água, não há vida como a conhecemos."},{"c":"n10-1","n":220,"a":"n","g":"Química","t":"Água","s":"Ligação, estrutura e propriedades","e":"A molécula de água (H₂O) é angular e polar, e as moléculas se ligam por ligações de hidrogênio. Isso explica o ponto de ebulição alto, o alto calor específico, a tensão superficial (o inseto que anda na água) e o fato de o gelo ser menos denso e flutuar."},{"c":"n10-2","n":221,"a":"n","g":"Química","t":"Água","s":"Sistemas em Solução Aquosa: soluções verdadeiras, soluções coloidais e suspensões","e":"Solução verdadeira: partículas tão pequenas que não se veem nem se separam (água com açúcar). Coloide: partículas médias, que espalham a luz (leite, gelatina, neblina). Suspensão: partículas grandes que se depositam com o tempo (água com areia). A diferença é o tamanho da partícula."},{"c":"n10-3","n":222,"a":"n","g":"Química","t":"Água","s":"Solubilidade","e":"Solubilidade é a quantidade máxima de uma substância que se dissolve em certa quantidade de solvente, a determinada temperatura, quando a solução está saturada. Acima desse limite, o excesso pode permanecer separado ou, no caso de gases, escapar. Geralmente, sólidos dissolvem mais no quente e gases menos: refrigerante quente perde gás."},{"c":"n10-4","n":223,"a":"n","g":"Química","t":"Água","s":"Concentração das soluções","e":"Concentração diz quanto soluto há em certa quantidade de solução: em g/L, mol/L, porcentagem ou ppm. Diluir é acrescentar solvente, e a quantidade de soluto não muda (C₁·V₁ = C₂·V₂). É como suco concentrado: mais água deixa o suco mais fraco, mas o pó continua o mesmo."},{"c":"n10-5","n":224,"a":"n","g":"Química","t":"Água","s":"Aspectos qualitativos das propriedades coligativas das soluções","e":"Propriedades coligativas dependem do número de partículas dissolvidas, não do tipo: adicionar soluto eleva o ponto de ebulição, abaixa o ponto de congelamento, diminui a evaporação e aumenta a pressão osmótica. Por isso se joga sal no gelo das estradas e se salga carne para conservar."},{"c":"n10-6","n":225,"a":"n","g":"Química","t":"Água","s":"Ácidos, bases, sais e óxidos: definição, classificação, propriedades, formulação e nomenclatura","e":"Ácidos liberam H⁺ na água (HCl); bases liberam OH⁻ (NaOH); sais vêm da reação entre ácido e base (NaCl); óxidos são compostos de oxigênio com outro elemento (CO₂). Cada grupo tem regras de nome e de fórmula. O Enem cobra mais as propriedades e os usos do que a nomenclatura decorada."},{"c":"n10-7","n":226,"a":"n","g":"Química","t":"Água","s":"Conceitos de ácidos e base","e":"Segundo Arrhenius, ácido libera H⁺ em água e base libera OH⁻. Segundo Brønsted-Lowry, ácido doa H⁺ e base recebe. Limão e vinagre são ácidos; sabão e soda cáustica são básicos. A teoria de Brønsted é mais ampla e funciona até fora da água."},{"c":"n10-8","n":227,"a":"n","g":"Química","t":"Água","s":"Principais propriedades dos ácidos e bases: indicadores, condutibilidade elétrica, reação com metais, reação de neutralização","e":"Indicadores mudam de cor conforme o meio é ácido ou básico, como o repolho roxo e a fenolftaleína. Ácidos e bases em água conduzem eletricidade, e ácidos reagem com metais liberando gás hidrogênio. Ácido + base gera sal + água: é a neutralização, como o antiácido no estômago."},{"c":"n11-0","n":228,"a":"n","g":"Química","t":"Transformações químicas e energia","s":"Transformações químicas e energia calorífica","e":"Toda reação química envolve troca de energia com o ambiente. Na reação exotérmica, energia é liberada, geralmente como calor (combustão e bolsa térmica quente); na endotérmica, energia é absorvida (compressa fria instantânea e fotossíntese, que absorve energia luminosa). É como uma conta bancária de energia: entra ou sai."},{"c":"n11-1","n":229,"a":"n","g":"Química","t":"Transformações químicas e energia","s":"Calor de reação","e":"Calor de reação é a energia transferida como calor em uma reação, podendo ser liberada ou absorvida. Na mesma reação e nas mesmas condições, queimar o dobro de gás libera aproximadamente o dobro de energia. Para comparar combustíveis, é preciso considerar a energia por massa ou volume e a eficiência do uso."},{"c":"n11-2","n":230,"a":"n","g":"Química","t":"Transformações químicas e energia","s":"Entalpia","e":"Entalpia (H) é a energia guardada nas substâncias. A variação de entalpia (ΔH) diz se a reação libera (ΔH negativo, exotérmica) ou absorve (ΔH positivo, endotérmica) energia. É a diferença entre a energia dos produtos e a dos reagentes."},{"c":"n11-3","n":231,"a":"n","g":"Química","t":"Transformações químicas e energia","s":"Equações termoquímicas","e":"Equação termoquímica é a equação química com os estados físicos (s, l, g) e o valor de ΔH. Por exemplo: CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l), com ΔH = −890 kJ. Ela indica a energia envolvida nessas quantidades, nas condições consideradas."},{"c":"n11-4","n":232,"a":"n","g":"Química","t":"Transformações químicas e energia","s":"Lei de Hess","e":"A Lei de Hess diz que o ΔH total de uma reação depende só do início e do fim, não do caminho. Por isso dá para somar equações conhecidas para descobrir o ΔH de outra: se inverter uma equação, inverta o sinal do ΔH; se multiplicar, multiplique o ΔH. É como subir um prédio pela escada ou pelo elevador: a altura final é a mesma."},{"c":"n11-5","n":233,"a":"n","g":"Química","t":"Transformações químicas e energia","s":"Transformações químicas e energia elétrica","e":"Algumas reações transformam energia química em elétrica, como as pilhas, e outras usam eletricidade para provocar reações, como a eletrólise. Tudo isso envolve transferência de elétrons. Celulares, carros elétricos e a galvanoplastia dependem desse princípio."},{"c":"n11-6","n":234,"a":"n","g":"Química","t":"Transformações químicas e energia","s":"Reação de oxirredução","e":"Oxidação é perder elétrons; redução é ganhar elétrons. As duas acontecem juntas: quem perde entrega para quem ganha. A ferrugem é o ferro se oxidando. Quem provoca a oxidação do outro é o agente oxidante, e ele mesmo se reduz."},{"c":"n11-7","n":235,"a":"n","g":"Química","t":"Transformações químicas e energia","s":"Potenciais padrão de redução","e":"O potencial padrão de redução (E°) mede a tendência de uma espécie ganhar elétrons. Quanto maior o E°, mais ela tende a se reduzir. Numa pilha, quem tem o maior E° se reduz e a outra se oxida. A voltagem é a diferença entre os dois: ΔE° = E° maior − E° menor."},{"c":"n11-8","n":236,"a":"n","g":"Química","t":"Transformações químicas e energia","s":"Pilha","e":"Pilha transforma uma reação de oxirredução espontânea em corrente elétrica. O ânodo é onde ocorre a oxidação (polo negativo), e o cátodo é onde ocorre a redução (polo positivo). Os elétrons andam pelo fio do ânodo para o cátodo. A pilha de Daniell, com zinco e cobre, é a clássica."},{"c":"n11-9","n":237,"a":"n","g":"Química","t":"Transformações químicas e energia","s":"Eletrólise","e":"Eletrólise usa corrente elétrica para forçar uma reação que não aconteceria sozinha, o contrário da pilha. Serve para obter alumínio, cloro e soda cáustica, e para cobrir objetos com metal (galvanoplastia). É como empurrar uma pedra morro acima: precisa de energia de fora."},{"c":"n11-10","n":238,"a":"n","g":"Química","t":"Transformações químicas e energia","s":"Leis de Faraday","e":"As Leis de Faraday dizem que a quantidade de substância formada na eletrólise é proporcional à carga elétrica que passou (Q = i·t). Mais corrente ou mais tempo, mais metal depositado. 1 mol de elétrons tem carga de cerca de 96.500 C."},{"c":"n11-11","n":239,"a":"n","g":"Química","t":"Transformações químicas e energia","s":"Transformações nucleares","e":"Transformações nucleares mudam o núcleo do átomo, e um elemento pode virar outro. Elas liberam uma quantidade de energia muito maior que as reações químicas, em que só os elétrons participam. É o que acontece no Sol, nas usinas nucleares e nos materiais radioativos."},{"c":"n11-12","n":240,"a":"n","g":"Química","t":"Transformações químicas e energia","s":"Conceitos fundamentais da radioatividade","e":"Radioatividade é a emissão espontânea de radiação por núcleos instáveis. Alfa (partícula pesada, barrada por uma folha de papel), beta (elétron, barrada por alumínio) e gama (onda eletromagnética, exige chumbo ou concreto). É o núcleo se livrando do excesso de energia."},{"c":"n11-13","n":241,"a":"n","g":"Química","t":"Transformações químicas e energia","s":"Reações de fissão e fusão nuclear","e":"Fissão é a quebra de um núcleo pesado, como o urânio, em núcleos menores, liberando energia: é o que acontece nas usinas nucleares. Fusão é a junção de núcleos leves, como o hidrogênio, formando um núcleo mais pesado: é o que acontece no Sol. A fusão libera ainda mais energia."},{"c":"n11-14","n":242,"a":"n","g":"Química","t":"Transformações químicas e energia","s":"Desintegração radioativa e radioisótopos","e":"Meia-vida é o tempo para metade dos núcleos radioativos de uma amostra se desintegrar. Depois de duas meias-vidas, sobra um quarto. Radioisótopos são usados na medicina (exames e tratamentos), na datação por carbono-14 e na agricultura. Meia-vida é muito cobrada no Enem."},{"c":"n12-0","n":243,"a":"n","g":"Química","t":"Dinâmica das transformações químicas","s":"Transformações químicas e velocidade","e":"As reações têm velocidades diferentes: a explosão de fogos é instantânea, e a ferrugem leva meses. A cinética química estuda essa rapidez e o que a altera. Saber isso ajuda a conservar alimentos e a acelerar processos industriais."},{"c":"n12-1","n":244,"a":"n","g":"Química","t":"Dinâmica das transformações químicas","s":"Velocidade de reação","e":"Velocidade de reação é quanto de reagente é consumido, ou de produto é formado, por unidade de tempo. Em muitas reações, ela é maior no início, quando há mais reagente, e diminui com o tempo. É como uma pista de dança: lotada, há muitos esbarrões (colisões); conforme as pessoas vão embora, eles ficam raros."},{"c":"n12-2","n":245,"a":"n","g":"Química","t":"Dinâmica das transformações químicas","s":"Energia de ativação","e":"Energia de ativação é a energia mínima que os reagentes precisam receber para a reação começar. É como empurrar um carro morro acima antes de ele descer sozinho: o fósforo precisa de atrito para acender. Quanto menor essa energia, mais rápida é a reação."},{"c":"n12-3","n":246,"a":"n","g":"Química","t":"Dinâmica das transformações químicas","s":"Fatores que alteram a velocidade de reação: concentração, pressão, temperatura e catalisador","e":"Mais concentração e mais pressão (nos gases) significam mais choques entre partículas. Mais temperatura significa choques mais fortes e frequentes. Mais superfície de contato (o comprimido em pó) também acelera. O catalisador diminui a energia de ativação, sem ser consumido. Geladeira conserva alimentos porque desacelera as reações."},{"c":"n13-0","n":247,"a":"n","g":"Química","t":"Transformação Química e Equilíbrio","s":"Caracterização do sistema em equilíbrio","e":"Algumas reações são reversíveis: os produtos voltam a formar reagentes. Equilíbrio químico é quando as duas velocidades ficam iguais e as concentrações param de mudar. Parece parado, mas é dinâmico: como uma escada rolante subindo e alguém descendo no mesmo ritmo."},{"c":"n13-1","n":248,"a":"n","g":"Química","t":"Transformação Química e Equilíbrio","s":"Constante de equilíbrio","e":"A constante de equilíbrio (K) é a razão entre as concentrações dos produtos e as dos reagentes, no equilíbrio, elevadas aos coeficientes da equação. K grande significa que o equilíbrio favorece os produtos; K pequeno, os reagentes. Ela muda só com a temperatura."},{"c":"n13-2","n":249,"a":"n","g":"Química","t":"Transformação Química e Equilíbrio","s":"Produto iônico da água, equilíbrio ácido-base e pH","e":"A água se ioniza um pouquinho em H⁺ e OH⁻ (Kw = 10⁻¹⁴ a 25 °C). O pH mede a acidez: abaixo de 7 é ácido, 7 é neutro e acima de 7 é básico. Cada unidade de pH vale 10 vezes: pH 3 é 10 vezes mais ácido que pH 4. Limão tem pH perto de 2; sabão, perto de 10."},{"c":"n13-3","n":250,"a":"n","g":"Química","t":"Transformação Química e Equilíbrio","s":"Solubilidade dos sais e hidrólise","e":"Solubilidade indica quanto sal se dissolve na água; sais pouco solúveis estabelecem equilíbrio entre o sólido e os íons dissolvidos. Hidrólise é a reação de íons do sal com a água, podendo tornar a solução ácida ou básica. Sal de ácido forte e base fraca tende a formar meio ácido; o bicarbonato deixa a água levemente básica."},{"c":"n13-4","n":251,"a":"n","g":"Química","t":"Transformação Química e Equilíbrio","s":"Fatores que alteram o sistema em equilíbrio","e":"Pelo princípio de Le Chatelier, quando se perturba um equilíbrio, ele se desloca para diminuir a perturbação. Aumentar a concentração de um reagente favorece os produtos; aquecer favorece o sentido endotérmico; aumentar a pressão favorece o lado com menos moléculas de gás. Só a temperatura muda o valor da constante K. O catalisador acelera a chegada ao equilíbrio, mas não o desloca."},{"c":"n13-5","n":252,"a":"n","g":"Química","t":"Transformação Química e Equilíbrio","s":"Aplicação da velocidade e do equilíbrio químico no cotidiano","e":"O equilíbrio e a velocidade explicam o refrigerante que perde gás quando aberto, o sangue que mantém o pH estável, a produção industrial de amônia e a conservação de alimentos. O Enem gosta de pedir que você aplique Le Chatelier a uma situação do dia a dia."},{"c":"n14-0","n":253,"a":"n","g":"Química","t":"Compostos de Carbono","s":"Características gerais dos compostos orgânicos","e":"Compostos orgânicos têm carbono formando cadeias, quase sempre com hidrogênio. O carbono faz 4 ligações e pode formar cadeias longas, ramificadas e anéis, o que gera milhões de compostos. Estão nos alimentos, nos combustíveis, nos remédios e nos plásticos."},{"c":"n14-1","n":254,"a":"n","g":"Química","t":"Compostos de Carbono","s":"Principais funções orgânicas","e":"Função orgânica é um conjunto de compostos que apresenta o mesmo grupo funcional, responsável por características semelhantes: álcool (hidroxila –OH ligada a carbono saturado), ácido carboxílico (–COOH), éster, aldeído, cetona e amina. É como uma família: o sobrenome indica características em comum."},{"c":"n14-2","n":255,"a":"n","g":"Química","t":"Compostos de Carbono","s":"Estrutura e propriedades de Hidrocarbonetos","e":"Hidrocarbonetos têm apenas carbono e hidrogênio. São apolares, não se dissolvem em água e queimam bem: gás de cozinha, gasolina e diesel. Alcanos têm só ligações simples; alcenos, dupla; alcinos, tripla. Quanto maior a cadeia, maior o ponto de ebulição."},{"c":"n14-3","n":256,"a":"n","g":"Química","t":"Compostos de Carbono","s":"Estrutura e propriedades de compostos orgânicos oxigenados","e":"Compostos orgânicos oxigenados possuem átomos de oxigênio, geralmente em grupos funcionais: álcoois (etanol), aldeídos (formaldeído, presente no formol), cetonas (acetona), ácidos carboxílicos (ácido acético do vinagre) e ésteres (aromas de frutas). Esses grupos alteram a polaridade, a solubilidade, o cheiro e os usos das moléculas. No Enem, reconhecer o grupo funcional ajuda a identificar propriedades."},{"c":"n14-4","n":257,"a":"n","g":"Química","t":"Compostos de Carbono","s":"Fermentação","e":"Fermentação é a quebra de açúcares por microrganismos, como leveduras e bactérias, sem oxigênio (ou com pouco). A fermentação alcoólica produz etanol e gás carbônico: é o que faz o pão crescer e a cana virar álcool combustível. A fermentação lática faz o iogurte."},{"c":"n14-5","n":258,"a":"n","g":"Química","t":"Compostos de Carbono","s":"Estrutura e propriedades de compostos orgânicos nitrogenados","e":"Compostos nitrogenados têm nitrogênio no grupo funcional: aminas (cheiro de peixe), amidas e aminoácidos, que formam as proteínas. Muitos remédios e corantes também são nitrogenados. A ureia, eliminada na urina, é uma amida."},{"c":"n14-6","n":259,"a":"n","g":"Química","t":"Compostos de Carbono","s":"Macromoléculas naturais e sintéticas","e":"Macromoléculas são moléculas gigantes formadas pela repetição de unidades menores. As naturais incluem proteínas, amido, celulose e DNA; as sintéticas, plásticos e fibras como o náilon. É como um colar feito de muitas contas iguais ou parecidas."},{"c":"n14-7","n":260,"a":"n","g":"Química","t":"Compostos de Carbono","s":"Noções básicas sobre polímeros","e":"Polímero é uma molécula enorme formada pela união de muitas unidades pequenas, os monômeros. Polimerização por adição junta monômeros com ligação dupla, como no polietileno; por condensação, libera uma molécula pequena, como água, a cada união, como no náilon. Plástico é polímero."},{"c":"n14-8","n":261,"a":"n","g":"Química","t":"Compostos de Carbono","s":"Amido, glicogênio e celulose","e":"Amido (reserva de energia das plantas, na batata e no arroz), glicogênio (reserva dos animais, no fígado e nos músculos) e celulose (estrutura das plantas, nas fibras e no papel) são polímeros da glicose. Diferem no jeito de ligar as glicoses, e por isso digerimos amido, mas não celulose."},{"c":"n14-9","n":262,"a":"n","g":"Química","t":"Compostos de Carbono","s":"Borracha natural e sintética","e":"A borracha natural vem do látex da seringueira (poli-isopreno). Ela fica melhor com a vulcanização: a adição de enxofre liga as cadeias e a deixa mais resistente e elástica, como nos pneus. A borracha sintética é produzida a partir do petróleo."},{"c":"n14-10","n":263,"a":"n","g":"Química","t":"Compostos de Carbono","s":"Polietileno, poliestireno, PVC, Teflon, náilon","e":"Polietileno: sacolas e garrafas. Poliestireno: copos descartáveis e isopor. PVC: canos e tubos. Teflon: antiaderente de panelas. Náilon: tecidos e cordas. São plásticos com propriedades diferentes, mas quase todos vêm do petróleo e demoram muito para se decompor."},{"c":"n14-11","n":264,"a":"n","g":"Química","t":"Compostos de Carbono","s":"Óleos e gorduras, sabões e detergentes sintéticos","e":"Óleos e gorduras são principalmente ésteres de glicerol e ácidos graxos. À temperatura ambiente, óleos são líquidos e gorduras, sólidas; ambos podem ter origem animal ou vegetal. O sabão resulta da reação desses materiais com base forte. Sabões e detergentes têm uma parte que interage com água e outra com gordura, ajudando a remover a sujeira."},{"c":"n14-12","n":265,"a":"n","g":"Química","t":"Compostos de Carbono","s":"Proteínas e enzimas","e":"Proteínas são polímeros de aminoácidos; a sequência e o formato definem a função. Enzimas são proteínas que funcionam como catalisadores biológicos e aceleram as reações do corpo. Calor ou pH errado deformam a proteína (desnaturação), como a clara do ovo que fica branca ao cozinhar."},{"c":"n15-0","n":266,"a":"n","g":"Química","t":"Relações da Química com as tecnologias, a sociedade e o meio ambiente","s":"Química no cotidiano","e":"A química está em tudo: no sabão, na comida, nos remédios, nos cosméticos, nas roupas, nos combustíveis e na limpeza. Entender as reações ajuda a usar produtos com segurança, como nunca misturar água sanitária com produtos à base de amônia. O Enem adora situações do dia a dia."},{"c":"n15-1","n":267,"a":"n","g":"Química","t":"Relações da Química com as tecnologias, a sociedade e o meio ambiente","s":"Química na agricultura e na saúde","e":"Na agricultura, a química produz fertilizantes, que repõem nutrientes, e agrotóxicos, que combatem pragas, mas que podem contaminar o ambiente e as pessoas. Na saúde, produz remédios, vacinas, desinfetantes e anestésicos. O Enem cobra os benefícios e os riscos."},{"c":"n15-2","n":268,"a":"n","g":"Química","t":"Relações da Química com as tecnologias, a sociedade e o meio ambiente","s":"Química nos alimentos","e":"Alimentos são feitos de carboidratos, proteínas, gorduras, vitaminas e minerais. A química também está em conservantes, corantes, no cozimento e na fermentação. Rótulos, aditivos e a conservação em geladeira ou com sal são temas frequentes."},{"c":"n15-3","n":269,"a":"n","g":"Química","t":"Relações da Química com as tecnologias, a sociedade e o meio ambiente","s":"Química e ambiente","e":"A química causa problemas ambientais, como poluição e resíduos tóxicos, mas também cria soluções, como tratamento de água, reciclagem e combustíveis mais limpos. A química verde busca processos que geram menos resíduos e usam menos substâncias perigosas."},{"c":"n15-4","n":270,"a":"n","g":"Química","t":"Relações da Química com as tecnologias, a sociedade e o meio ambiente","s":"Aspectos científico-tecnológicos, socioeconômicos e ambientais associados à obtenção ou produção de substâncias químicas","e":"Produzir uma substância envolve ciência (a reação), tecnologia (o processo industrial), economia (custo e empregos) e ambiente (resíduos e energia gasta). O Enem pede para pesar vantagens e desvantagens, como no caso do etanol ou da mineração."},{"c":"n15-5","n":271,"a":"n","g":"Química","t":"Relações da Química com as tecnologias, a sociedade e o meio ambiente","s":"Indústria química: obtenção e utilização do cloro, hidróxido de sódio, ácido sulfúrico, amônia e ácido nítrico","e":"Na eletrólise da salmoura, o processo cloro-álcali produz cloro e hidróxido de sódio, como uma fábrica que separa materiais. O cloro desinfeta a água; o hidróxido de sódio é usado em sabão e papel. O ácido sulfúrico é um dos produtos químicos mais fabricados, usado em fertilizantes e baterias. Amônia e ácido nítrico ajudam a fabricar fertilizantes e explosivos."},{"c":"n15-6","n":272,"a":"n","g":"Química","t":"Relações da Química com as tecnologias, a sociedade e o meio ambiente","s":"Mineração e metalurgia","e":"A mineração extrai minérios do solo, e a metalurgia transforma o minério em metal, geralmente por redução: o ferro sai da hematita no alto-forno, com carvão. O processo gasta muita energia e gera impactos, como desmatamento e barragens de rejeitos."},{"c":"n15-7","n":273,"a":"n","g":"Química","t":"Relações da Química com as tecnologias, a sociedade e o meio ambiente","s":"Poluição e tratamento de água","e":"A água é poluída por esgoto, lixo, agrotóxicos e metais pesados. O tratamento tem etapas: coagulação e floculação (juntar a sujeira), decantação, filtração, desinfecção com cloro e fluoretação. O esgoto também precisa ser tratado antes de voltar aos rios."},{"c":"n15-8","n":274,"a":"n","g":"Química","t":"Relações da Química com as tecnologias, a sociedade e o meio ambiente","s":"Poluição atmosférica","e":"A poluição do ar vem principalmente de veículos, indústrias e queimadas: monóxido de carbono, óxidos de enxofre e de nitrogênio e material particulado. Isso causa doenças respiratórias, chuva ácida e smog. Filtros, catalisadores nos carros e transporte público ajudam a reduzir."},{"c":"n15-9","n":275,"a":"n","g":"Química","t":"Relações da Química com as tecnologias, a sociedade e o meio ambiente","s":"Contaminação e proteção do ambiente","e":"Contaminação é a presença de substâncias nocivas no solo, na água ou no ar, como metais pesados, petróleo e lixo eletrônico. Protegemos o ambiente com coleta seletiva, descarte correto de pilhas e óleo, tratamento de resíduos e legislação."},{"c":"n16-0","n":276,"a":"n","g":"Química","t":"Energias químicas no cotidiano","s":"Petróleo, gás natural e carvão","e":"Petróleo, gás natural e carvão mineral são combustíveis fósseis: vêm de restos de seres vivos soterrados há milhões de anos. Liberam muita energia ao queimar, mas não são renováveis e emitem CO₂. O petróleo é separado em gasolina, diesel e outros por destilação fracionada."},{"c":"n16-1","n":277,"a":"n","g":"Química","t":"Energias químicas no cotidiano","s":"Madeira e hulha","e":"A madeira (lenha) foi o primeiro combustível da humanidade e ainda é usada em fornos e fogões. A hulha é um tipo de carvão mineral, rico em carbono, usado na siderurgia. A lenha pode ser renovável se houver reflorestamento; a hulha é fóssil."},{"c":"n16-2","n":278,"a":"n","g":"Química","t":"Energias químicas no cotidiano","s":"Biomassa","e":"Biomassa é matéria orgânica de origem biológica, como bagaço de cana, lenha, restos de colheita e esterco, que pode produzir energia. Como numa fogueira, sua queima libera CO₂. Ela é renovável quando a matéria-prima é reposta em prazo compatível, mas ainda pode causar impactos ambientais. No Brasil, o bagaço de cana é muito usado nas usinas."},{"c":"n16-3","n":279,"a":"n","g":"Química","t":"Energias químicas no cotidiano","s":"Biocombustíveis","e":"Biocombustíveis são combustíveis feitos de fontes renováveis: etanol da cana e biodiesel de óleos vegetais. Emitem menos gases do efeito estufa no ciclo total, mas podem disputar terras com alimentos e causar desmatamento. O Brasil é referência no etanol."},{"c":"n16-4","n":280,"a":"n","g":"Química","t":"Energias químicas no cotidiano","s":"Impactos ambientais de combustíveis fósseis","e":"Queimar combustíveis fósseis libera CO₂ (aquecimento global), óxidos de enxofre e de nitrogênio (chuva ácida) e fuligem (doenças respiratórias). A extração também gera vazamentos de petróleo e destruição de ecossistemas. Por isso se busca a transição energética."},{"c":"n16-5","n":281,"a":"n","g":"Química","t":"Energias químicas no cotidiano","s":"Energia nuclear","e":"Numa usina nuclear como Angra, a fissão do urânio libera calor, que aquece a água de outro circuito; o vapor gira a turbina e gera eletricidade. Produz muita energia com pouco combustível e emite pouco CO₂ durante a operação. Em troca, exige segurança rigorosa e gera lixo radioativo, que continua perigoso por muito tempo."},{"c":"n16-6","n":282,"a":"n","g":"Química","t":"Energias químicas no cotidiano","s":"Lixo atômico","e":"Lixo atômico é o resíduo radioativo das usinas e dos hospitais. Pode continuar perigoso por milhares de anos e precisa ficar guardado isolado, em locais blindados. O acidente com o césio-137 em Goiânia (1987) mostra o risco do descarte errado."},{"c":"n16-7","n":283,"a":"n","g":"Química","t":"Energias químicas no cotidiano","s":"Vantagens e desvantagens do uso de energia nuclear","e":"Vantagens: muita energia, pouco espaço, quase sem gases do efeito estufa e funcionamento independente do clima. Desvantagens: lixo radioativo, risco de acidentes (Chernobyl, Fukushima), custo alto e uso militar. O Enem pede para pesar os dois lados."},{"c":"n17-0","n":284,"a":"n","g":"Biologia","t":"Moléculas, células e tecidos","s":"Estrutura e fisiologia celular: membrana, citoplasma e núcleo","e":"Nas células eucarióticas, a membrana controla seletivamente o que entra e sai, como uma portaria; o citoplasma é o espaço onde ficam o citosol e muitas organelas, que realizam funções; e o núcleo abriga o DNA e coordena parte das atividades celulares. É como uma fábrica organizada. Bactérias não têm núcleo delimitado por membrana."},{"c":"n17-1","n":285,"a":"n","g":"Biologia","t":"Moléculas, células e tecidos","s":"Divisão celular","e":"Células se dividem para crescer, regenerar e, nos seres unicelulares, reproduzir. Na mitose, uma célula gera duas iguais, com o mesmo número de cromossomos: é o que fecha um corte na pele. Na meiose, o número de cromossomos cai pela metade e formam-se quatro células; na formação dos espermatozoides, as quatro viram gametas, mas na do óvulo só uma é funcional."},{"c":"n17-2","n":286,"a":"n","g":"Biologia","t":"Moléculas, células e tecidos","s":"Aspectos bioquímicos das estruturas celulares","e":"As células são feitas de água, sais minerais, carboidratos (energia), lipídios (membranas e reserva), proteínas (estrutura e enzimas) e ácidos nucleicos (DNA e RNA). Cada molécula tem uma função, como os tijolos, o cimento e a fiação de uma casa."},{"c":"n17-3","n":287,"a":"n","g":"Biologia","t":"Moléculas, células e tecidos","s":"Aspectos gerais do metabolismo celular","e":"Metabolismo é o conjunto de todas as reações químicas da célula. Anabolismo constrói moléculas e gasta energia; catabolismo quebra moléculas e libera energia. As enzimas controlam essas reações. É como uma cozinha que, ao mesmo tempo, prepara pratos e lava a louça."},{"c":"n17-4","n":288,"a":"n","g":"Biologia","t":"Moléculas, células e tecidos","s":"Metabolismo energético: fotossíntese e respiração","e":"Fotossíntese: plantas e algas usam luz, água e CO₂ para produzir glicose e liberar O₂, principalmente nos cloroplastos. Na respiração celular aeróbia, a glicose é degradada com O₂, liberando CO₂, água e ATP; em células eucarióticas, suas etapas finais ocorrem nas mitocôndrias. É como recarregar e usar uma bateria, não um simples inverso."},{"c":"n17-5","n":289,"a":"n","g":"Biologia","t":"Moléculas, células e tecidos","s":"Codificação da informação genética","e":"O DNA guarda a informação genética com quatro bases: A, T, C e G. Na produção de proteínas, o RNA mensageiro usa A, U, C e G; suas bases são lidas em trios, chamados códons, que indicam aminoácidos ou o fim da tradução. É como uma receita escrita com quatro letras e sinais de parada."},{"c":"n17-6","n":290,"a":"n","g":"Biologia","t":"Moléculas, células e tecidos","s":"Síntese proteica","e":"Para fazer uma proteína, o DNA é copiado em RNA mensageiro (transcrição, no núcleo). Depois, nos ribossomos, o RNA é lido e os aminoácidos são enfileirados na ordem certa (tradução). É como copiar uma receita do livro e levar a cópia para a cozinha."},{"c":"n17-7","n":291,"a":"n","g":"Biologia","t":"Moléculas, células e tecidos","s":"Diferenciação celular","e":"Todas as células do corpo têm o mesmo DNA, mas cada uma usa só uma parte dele: um neurônio liga genes diferentes dos de uma célula do músculo. Isso é a diferenciação. É como uma orquestra com a mesma partitura, em que cada músico toca só a sua parte."},{"c":"n17-8","n":292,"a":"n","g":"Biologia","t":"Moléculas, células e tecidos","s":"Principais tecidos animais e vegetais","e":"Tecidos são grupos de células com a mesma função. Nos animais: epitelial (reveste), conjuntivo (sustenta e liga, como osso e sangue), muscular (movimento) e nervoso (comunicação). Nas plantas: meristemas (crescimento), revestimento, condução (xilema e floema) e sustentação."},{"c":"n17-9","n":293,"a":"n","g":"Biologia","t":"Moléculas, células e tecidos","s":"Origem e evolução das células","e":"As primeiras células eram simples, sem núcleo (procariontes). As células com núcleo (eucariontes) surgiram depois, e a teoria endossimbiótica diz que mitocôndrias e cloroplastos eram bactérias que passaram a viver dentro de outras células. Uma parceria que deu muito certo."},{"c":"n17-10","n":294,"a":"n","g":"Biologia","t":"Moléculas, células e tecidos","s":"Noções sobre células-tronco, clonagem e tecnologia do DNA recombinante","e":"Células-tronco podem virar vários tipos de célula e prometem tratar doenças. Clonagem produz um ser geneticamente igual a outro, como a ovelha Dolly. DNA recombinante é juntar genes de espécies diferentes, como bactérias que produzem insulina humana."},{"c":"n17-11","n":295,"a":"n","g":"Biologia","t":"Moléculas, células e tecidos","s":"Aplicações de biotecnologia na produção de alimentos, fármacos e componentes biológicos","e":"A biotecnologia usa seres vivos para produzir coisas úteis: transgênicos resistentes a pragas, insulina e vacinas feitas por microrganismos, fermentação de pães e queijos e enzimas para a indústria. O Enem cobra os benefícios e os riscos, como o impacto ambiental e a rotulagem."},{"c":"n17-12","n":296,"a":"n","g":"Biologia","t":"Moléculas, células e tecidos","s":"Aplicações de tecnologias relacionadas ao DNA a investigações científicas, determinação da paternidade, investigação criminal e identificação de indivíduos","e":"Um perfil de DNA funciona como uma impressão digital genética, mas não é absolutamente único: gêmeos idênticos têm DNA praticamente igual. Comparando marcadores do DNA, é possível investigar paternidade (a criança recebe cerca de metade do DNA nuclear de cada progenitor), relacionar amostras, como sangue ou cabelo com raiz, a pessoas e identificar vítimas. É o conhecido teste de DNA."},{"c":"n17-13","n":297,"a":"n","g":"Biologia","t":"Moléculas, células e tecidos","s":"Aspectos éticos relacionados ao desenvolvimento biotecnológico","e":"A biotecnologia levanta dilemas: é certo clonar animais? Editar genes de embriões? Quem é dono de um gene? Patentes podem limitar o acesso a remédios. O Enem pede argumentos dos dois lados e o papel das leis e dos comitês de ética."},{"c":"n17-14","n":298,"a":"n","g":"Biologia","t":"Moléculas, células e tecidos","s":"Biotecnologia e sustentabilidade","e":"A biotecnologia pode ajudar a sustentabilidade: bactérias que limpam vazamentos de petróleo (biorremediação), plantas que precisam de menos agrotóxico, biocombustíveis e plásticos biodegradáveis. Mas precisa de controle para não criar novos problemas ambientais."},{"c":"n18-0","n":299,"a":"n","g":"Biologia","t":"Hereditariedade e diversidade da vida","s":"Princípios básicos que regem a transmissão de características hereditárias","e":"Em organismos diploides, geralmente herdamos um alelo de cada progenitor. Na dominância completa, a característica dominante aparece mesmo com um alelo recessivo; a recessiva aparece quando há duas cópias recessivas. É como uma dupla de cartas: a carta dominante define o resultado, e a recessiva só define quando aparece nas duas."},{"c":"n18-1","n":300,"a":"n","g":"Biologia","t":"Hereditariedade e diversidade da vida","s":"Concepções pré-mendelianas sobre a hereditariedade","e":"Antes de Mendel, achava-se que as características dos pais se misturavam como tintas (herança por mistura), ou que havia um homenzinho pronto dentro do espermatozoide (pré-formismo). Mendel mostrou que a herança vem em unidades separadas, os genes."},{"c":"n18-2","n":301,"a":"n","g":"Biologia","t":"Hereditariedade e diversidade da vida","s":"Aspectos genéticos do funcionamento do corpo humano","e":"Genes controlam proteínas que fazem o corpo funcionar: a cor dos olhos, o tipo sanguíneo, as enzimas e algumas doenças, como a anemia falciforme e o daltonismo. Muitas características dependem de vários genes e do ambiente juntos, como a altura."},{"c":"n18-3","n":302,"a":"n","g":"Biologia","t":"Hereditariedade e diversidade da vida","s":"Antígenos e anticorpos","e":"Antígeno é uma molécula que o corpo reconhece como estranha, como as de um vírus. Anticorpo é a proteína de defesa que se encaixa nesse antígeno e ajuda a destruí-lo, como uma chave na fechadura. As vacinas ensinam o corpo a produzir anticorpos sem ficar doente."},{"c":"n18-4","n":303,"a":"n","g":"Biologia","t":"Hereditariedade e diversidade da vida","s":"Grupos sanguíneos, transplantes e doenças autoimunes","e":"Na transfusão de hemácias, é preciso verificar a compatibilidade sanguínea: pelos sistemas ABO e Rh, O negativo é considerado doador universal e AB positivo, receptor universal, mas há outros antígenos. Nos transplantes, avaliam-se também proteínas como HLA. Nas doenças autoimunes, a defesa ataca tecidos próprios, como um alarme que confunde moradores com invasores."},{"c":"n18-5","n":304,"a":"n","g":"Biologia","t":"Hereditariedade e diversidade da vida","s":"Neoplasias e a influência de fatores ambientais","e":"Neoplasia (tumor) é o crescimento descontrolado de células, que pode ser benigno ou maligno (câncer). Fatores ambientais aumentam o risco: cigarro, radiação solar, álcool, alguns vírus e substâncias químicas. Prevenção e diagnóstico precoce salvam vidas."},{"c":"n18-6","n":305,"a":"n","g":"Biologia","t":"Hereditariedade e diversidade da vida","s":"Mutações gênicas e cromossômicas","e":"Mutação é uma mudança no DNA. Gênica: muda uma ou poucas \"letras\" de um gene, como na anemia falciforme. Cromossômica: muda o número ou a estrutura dos cromossomos, como na síndrome de Down (três cópias do cromossomo 21). Mutações também geram a variedade dos seres vivos."},{"c":"n18-7","n":306,"a":"n","g":"Biologia","t":"Hereditariedade e diversidade da vida","s":"Aconselhamento genético","e":"Aconselhamento genético é a orientação dada a famílias sobre o risco de terem filhos com doenças hereditárias, com base na história familiar e em exames. Não proíbe nada: informa para que as pessoas decidam com consciência."},{"c":"n18-8","n":307,"a":"n","g":"Biologia","t":"Hereditariedade e diversidade da vida","s":"Fundamentos genéticos da evolução","e":"A evolução depende da variação genética: mutações e a mistura de genes na reprodução sexuada criam indivíduos diferentes. A seleção natural favorece os mais adaptados, que deixam mais descendentes. Sem diferenças entre os indivíduos, não haveria evolução."},{"c":"n18-9","n":308,"a":"n","g":"Biologia","t":"Hereditariedade e diversidade da vida","s":"Aspectos genéticos da formação e manutenção da diversidade biológica","e":"A diversidade biológica envolve genes, espécies e ecossistemas. Mutações e recombinação geram novas combinações; fluxo gênico pode introduzir variantes, enquanto seleção natural e deriva genética mudam sua frequência. Se populações ficam isoladas por muitas gerações, diferenças podem se acumular e originar novas espécies. É como variar cartas de um baralho e, depois, separar os baralhos."},{"c":"n19-0","n":309,"a":"n","g":"Biologia","t":"Identidade dos seres vivos","s":"Níveis de organização dos seres vivos","e":"A vida se organiza em níveis: átomo, molécula, célula, tecido, órgão, sistema, organismo, população, comunidade, ecossistema e biosfera. Cada nível tem propriedades que o anterior não tinha. É como letras que formam palavras, frases, capítulos e livros."},{"c":"n19-1","n":310,"a":"n","g":"Biologia","t":"Identidade dos seres vivos","s":"Vírus, procariontes e eucariontes","e":"Vírus não têm célula e só se reproduzem dentro de outras células. Procariontes (bactérias) são células sem núcleo definido. Eucariontes (fungos, plantas, animais e protozoários) têm núcleo e organelas. Por isso antibiótico funciona contra bactéria, mas não contra vírus."},{"c":"n19-2","n":311,"a":"n","g":"Biologia","t":"Identidade dos seres vivos","s":"Autótrofos e heterótrofos","e":"Autótrofos produzem matéria orgânica a partir de substâncias inorgânicas, geralmente pela fotossíntese, como plantas e algas. Heterótrofos obtêm matéria orgânica do ambiente, alimentando-se de outros seres ou de seus restos, como animais e fungos. É como cozinhar com ingredientes básicos ou buscar alimento pronto."},{"c":"n19-3","n":312,"a":"n","g":"Biologia","t":"Identidade dos seres vivos","s":"Seres unicelulares e pluricelulares","e":"Unicelulares são formados por uma só célula, que faz tudo, como bactérias e amebas. Pluricelulares têm muitas células, com divisão de tarefas, como plantas e animais. É a diferença entre uma pessoa que faz tudo sozinha e uma empresa com vários setores."},{"c":"n19-4","n":313,"a":"n","g":"Biologia","t":"Identidade dos seres vivos","s":"Sistemática e as grandes linhas da evolução dos seres vivos","e":"Sistemática classifica os seres vivos conforme o parentesco evolutivo. Cladogramas são como árvores genealógicas: representam hipóteses de ancestralidade comum e mostram grupos aparentados, não necessariamente quem descendeu diretamente de quem. A classificação inclui domínio, reino, filo, classe, ordem, família, gênero e espécie. Em Homo sapiens, Homo começa com maiúscula e sapiens, com minúscula."},{"c":"n19-5","n":314,"a":"n","g":"Biologia","t":"Identidade dos seres vivos","s":"Tipos de ciclo de vida","e":"Os ciclos de vida variam. Em humanos, a fase multicelular é diploide (células com cromossomos em pares), mas os gametas são haploides. Em plantas como musgos e samambaias, há alternância de gerações: o gametófito produz gametas, e o esporófito produz esporos. É como um revezamento entre duas equipes, cada uma com uma função."},{"c":"n19-6","n":315,"a":"n","g":"Biologia","t":"Identidade dos seres vivos","s":"Evolução e padrões anatômicos e fisiológicos observados nos seres vivos","e":"Seres com parentesco próximo têm estruturas parecidas: o braço humano, a asa do morcego e a nadadeira da baleia têm os mesmos ossos (órgãos homólogos). Já a asa da ave e a do inseto têm a mesma função, mas origens diferentes (órgãos análogos). A anatomia conta a história da evolução."},{"c":"n19-7","n":316,"a":"n","g":"Biologia","t":"Identidade dos seres vivos","s":"Funções vitais dos seres vivos e sua relação com a adaptação desses organismos a diferentes ambientes","e":"Todos os seres precisam se nutrir, respirar, excretar e se reproduzir, e cada um faz isso de um jeito adaptado ao ambiente. O cacto guarda água; o peixe usa brânquias; o camelo economiza água. Adaptação é a combinação entre a função vital e o lugar onde se vive."},{"c":"n19-8","n":317,"a":"n","g":"Biologia","t":"Identidade dos seres vivos","s":"Embriologia, anatomia e fisiologia humana","e":"Embriologia estuda o desenvolvimento do ser desde a fecundação. Anatomia estuda as estruturas do corpo, e fisiologia, como elas funcionam: digestão, respiração, circulação, excreção, sistema nervoso e hormônios. O Enem gosta de situações do corpo no dia a dia, como o exercício e a alimentação."},{"c":"n19-9","n":318,"a":"n","g":"Biologia","t":"Identidade dos seres vivos","s":"Evolução humana","e":"Os humanos evoluíram na África, a partir de ancestrais comuns com os outros primatas, e não \"do macaco\" atual. Houve várias espécies de hominídeos, como o Australopithecus e o Homo erectus, até o Homo sapiens, que se espalhou pelo mundo. Andar em pé e o cérebro maior foram marcos."},{"c":"n19-10","n":319,"a":"n","g":"Biologia","t":"Identidade dos seres vivos","s":"Biotecnologia e sistemática","e":"A biotecnologia ajuda a classificar os seres vivos: comparando o DNA, os cientistas descobrem parentescos que a aparência escondia. Algumas espécies parecidas são distantes, e outras diferentes são próximas. O \"código de barras\" de DNA identifica espécies rapidamente."},{"c":"n20-0","n":320,"a":"n","g":"Biologia","t":"Ecologia e ciências ambientais","s":"Ecossistemas","e":"Ecossistema reúne os seres vivos de um lugar e o ambiente físico com que interagem, como uma lagoa, floresta ou aquário. A matéria circula e a energia flui entre os componentes. Alterar uma parte pode afetar o conjunto, como retirar uma peça de um jogo de dominó."},{"c":"n20-1","n":321,"a":"n","g":"Biologia","t":"Ecologia e ciências ambientais","s":"Fatores bióticos e abióticos","e":"Fatores bióticos são os seres vivos (plantas, animais, fungos, bactérias). Abióticos são os elementos não vivos: luz, água, temperatura, solo e ar. Os dois se influenciam: a temperatura define quais plantas crescem, e as plantas mudam a umidade do ar."},{"c":"n20-2","n":322,"a":"n","g":"Biologia","t":"Ecologia e ciências ambientais","s":"Habitat e nicho ecológico","e":"Habitat é o \"endereço\" do ser vivo, onde ele vive. Nicho ecológico é a \"profissão\": o que come, quando age, como interage. Duas espécies podem morar no mesmo lugar, mas se tiverem o mesmo nicho vão competir até uma sair perdendo."},{"c":"n20-3","n":323,"a":"n","g":"Biologia","t":"Ecologia e ciências ambientais","s":"Comunidade biológica: teia alimentar, sucessão e comunidade clímax","e":"Teia alimentar mostra quem come quem: produtores, consumidores e decompositores, com muitas ligações. Sucessão ecológica é a mudança gradual de uma comunidade, como num terreno abandonado que vira mata. A comunidade clímax é o estágio final, mais estável."},{"c":"n20-4","n":324,"a":"n","g":"Biologia","t":"Ecologia e ciências ambientais","s":"Dinâmica de populações","e":"Uma população aumenta com nascimentos e imigração e diminui com mortes e emigração. Esse crescimento não é infinito: alimento, espaço, predadores e doenças podem limitá-lo. A capacidade de suporte é o maior tamanho que o ambiente consegue manter, como o número de peixes que um lago sustenta. O Enem cobra a leitura de gráficos populacionais."},{"c":"n20-5","n":325,"a":"n","g":"Biologia","t":"Ecologia e ciências ambientais","s":"Interações entre os seres vivos","e":"As relações podem ser harmônicas (ninguém sai prejudicado), como o mutualismo da abelha com a flor e o comensalismo, ou desarmônicas (alguém é prejudicado), como a predação, o parasitismo e a competição. É como a convivência entre vizinhos: há parcerias e há conflitos."},{"c":"n20-6","n":326,"a":"n","g":"Biologia","t":"Ecologia e ciências ambientais","s":"Ciclos biogeoquímicos","e":"Os elementos químicos circulam entre os seres vivos e o ambiente: ciclo da água, do carbono (fotossíntese e respiração), do nitrogênio (bactérias fixadoras) e do oxigênio. A matéria é reciclada. O Enem liga esses ciclos ao aquecimento global e aos fertilizantes."},{"c":"n20-7","n":327,"a":"n","g":"Biologia","t":"Ecologia e ciências ambientais","s":"Fluxo de energia no ecossistema","e":"A energia entra pelo Sol, os produtores a captam, e ela passa para os consumidores. Em cada nível, a maior parte se perde como calor, só cerca de 10% passa adiante. Por isso a energia flui em um só sentido e as cadeias alimentares são curtas. Comer vegetais é mais eficiente que comer carne."},{"c":"n20-8","n":328,"a":"n","g":"Biologia","t":"Ecologia e ciências ambientais","s":"Biogeografia","e":"Biogeografia estuda por que cada espécie vive onde vive: clima, relevo, barreiras como mares e montanhas, e a história dos continentes. Espécies endêmicas só existem num lugar, como o mico-leão-dourado na Mata Atlântica. A geografia molda a vida."},{"c":"n20-9","n":329,"a":"n","g":"Biologia","t":"Ecologia e ciências ambientais","s":"Biomas brasileiros","e":"O Brasil tem seis biomas terrestres: Amazônia, Cerrado, Caatinga, Mata Atlântica, Pampa e Pantanal. Cada um tem paisagens e seres vivos característicos. Pense no Pantanal: é o ritmo entre cheias e secas que ajuda a explicar sua biodiversidade. No Enem, ligue clima, vegetação, água e pressões humanas."},{"c":"n20-10","n":330,"a":"n","g":"Biologia","t":"Ecologia e ciências ambientais","s":"Exploração e uso de recursos naturais","e":"Usamos água, solo, florestas, animais e minérios para viver e produzir. Água, solo, florestas e animais podem se renovar, mas em ritmos diferentes; minérios são recursos não renováveis em escala humana. O problema surge quando retiramos algo mais rápido do que ele se recupera, como gastar mais dinheiro do que entra. O Enem aborda uso sustentável, reciclagem e economia."},{"c":"n20-11","n":331,"a":"n","g":"Biologia","t":"Ecologia e ciências ambientais","s":"Problemas ambientais: mudanças climáticas, efeito estufa, desmatamento, erosão, poluição da água, do solo e do ar","e":"Os grandes problemas ambientais são as mudanças climáticas (ligadas ao aumento do efeito estufa), o desmatamento, a erosão (solo sem vegetação levado pela chuva) e a poluição da água, do solo e do ar. Quase todos têm causa humana e se ligam uns aos outros."},{"c":"n20-12","n":332,"a":"n","g":"Biologia","t":"Ecologia e ciências ambientais","s":"Conservação e recuperação de ecossistemas","e":"Conservar é proteger o que ainda existe; recuperar é restaurar o que foi destruído, com reflorestamento de espécies nativas, recuperação de nascentes e matas ciliares. É mais fácil e barato conservar do que recuperar."},{"c":"n20-13","n":333,"a":"n","g":"Biologia","t":"Ecologia e ciências ambientais","s":"Conservação da biodiversidade","e":"Biodiversidade é a variedade de espécies, de genes e de ecossistemas. Ela é conservada com unidades de conservação, combate ao tráfico de animais, bancos de sementes e corredores ecológicos. Perder espécies é como tirar peças de um motor: pode parar de funcionar."},{"c":"n20-14","n":334,"a":"n","g":"Biologia","t":"Ecologia e ciências ambientais","s":"Tecnologias ambientais","e":"Tecnologias ambientais reduzem os impactos: estações de tratamento de esgoto, aterros sanitários com aproveitamento de biogás, energia solar e eólica, biorremediação e reúso de água. O Enem pede para escolher a tecnologia que resolve um problema descrito."},{"c":"n20-15","n":335,"a":"n","g":"Biologia","t":"Ecologia e ciências ambientais","s":"Noções de saneamento básico","e":"Saneamento básico é água tratada, coleta e tratamento de esgoto, coleta de lixo e drenagem das chuvas. Sem ele, se espalham doenças como diarreia, hepatite A, leptospirose e verminoses. É uma das formas mais baratas de promover saúde."},{"c":"n20-16","n":336,"a":"n","g":"Biologia","t":"Ecologia e ciências ambientais","s":"Noções de legislação ambiental: água, florestas, unidades de conservação, biodiversidade","e":"O Brasil tem leis ambientais importantes: a Política Nacional de Recursos Hídricos (Lei das Águas), o Código Florestal, o SNUC (que organiza as unidades de conservação) e a Lei de Crimes Ambientais. Elas definem o que pode e o que não pode ser feito com a natureza."},{"c":"n21-0","n":337,"a":"n","g":"Biologia","t":"Origem e evolução da vida","s":"Biologia como ciência: história, métodos, técnicas e experimentação","e":"A biologia é uma ciência porque testa as suas ideias com observação e experimentos controlados: grupo de controle, uma variável alterada por vez e repetição. Pasteur e Redi derrubaram a geração espontânea assim. O Enem pede para interpretar experimentos."},{"c":"n21-1","n":338,"a":"n","g":"Biologia","t":"Origem e evolução da vida","s":"Hipóteses sobre a origem do Universo, da Terra e dos seres vivos","e":"O modelo do Big Bang descreve um Universo inicialmente muito quente e denso, há cerca de 13,8 bilhões de anos; a Terra se formou há 4,6 bilhões. A vida pode ter surgido por evolução química, mas o caminho exato é desconhecido. Miller-Urey produziu moléculas orgânicas em laboratório, não vida: simulou peças, sem montar o quebra-cabeça. A panspermia é outra hipótese."},{"c":"n21-2","n":339,"a":"n","g":"Biologia","t":"Origem e evolução da vida","s":"Teorias de evolução","e":"Teorias da evolução explicam como as espécies mudam ao longo do tempo. As principais são o lamarckismo (que não se sustentou), o darwinismo (seleção natural) e a teoria sintética (darwinismo com genética). A evolução é sustentada por fósseis, anatomia comparada e DNA."},{"c":"n21-3","n":340,"a":"n","g":"Biologia","t":"Origem e evolução da vida","s":"Explicações pré-darwinistas para a modificação das espécies","e":"Antes de Darwin, o fixismo dizia que as espécies não mudam. Lamarck propôs que o uso e o desuso mudam os órgãos e que essas mudanças passam aos filhos, como a girafa que esticaria o pescoço. Hoje se sabe que características adquiridas em vida não são herdadas assim."},{"c":"n21-4","n":341,"a":"n","g":"Biologia","t":"Origem e evolução da vida","s":"Teoria evolutiva de Charles Darwin","e":"Darwin propôs a seleção natural: indivíduos de uma espécie são diferentes; os que têm características mais favoráveis ao ambiente sobrevivem e se reproduzem mais, passando essas características adiante. Com o tempo, a espécie muda. O ambiente \"seleciona\", não \"cria\" as características."},{"c":"n21-5","n":342,"a":"n","g":"Biologia","t":"Origem e evolução da vida","s":"Teoria sintética da evolução","e":"A teoria sintética junta Darwin com a genética: as variações vêm de mutações e da recombinação dos genes, e a seleção natural escolhe quais se espalham. Também considera a deriva genética e as migrações. É a explicação moderna da evolução."},{"c":"n21-6","n":343,"a":"n","g":"Biologia","t":"Origem e evolução da vida","s":"Seleção artificial e seu impacto sobre ambientes naturais e sobre populações humanas","e":"Na seleção artificial, pessoas escolhem quais indivíduos se reproduzem para obter características desejadas, como cães de certas raças, milho maior ou gado mais produtivo. Isso pode aumentar a produção de alimentos, mas diminuir a diversidade genética. Já o uso excessivo de antibióticos e agrotóxicos exerce pressão seletiva, favorecendo a sobrevivência de bactérias e pragas resistentes."},{"c":"n22-0","n":344,"a":"n","g":"Biologia","t":"Qualidade de vida das populações humanas","s":"Aspectos biológicos da pobreza e do desenvolvimento humano","e":"A pobreza afeta a biologia do corpo: falta de alimento adequado causa desnutrição e atraso no crescimento; falta de saneamento traz doenças; falta de acesso à saúde aumenta a mortalidade infantil. Desenvolvimento humano também é saúde biológica."},{"c":"n22-1","n":345,"a":"n","g":"Biologia","t":"Qualidade de vida das populações humanas","s":"Indicadores sociais, ambientais e econômicos. Índice de desenvolvimento humano","e":"Indicadores medem a qualidade de vida: expectativa de vida, mortalidade infantil, escolaridade, renda e acesso a saneamento. O IDH junta saúde, educação e renda numa nota de 0 a 1. Quanto mais perto de 1, melhor. O Enem pede leitura e comparação desses dados."},{"c":"n22-2","n":346,"a":"n","g":"Biologia","t":"Qualidade de vida das populações humanas","s":"Principais doenças que afetam a população brasileira: caracterização, prevenção e profilaxia","e":"Doenças importantes no Brasil incluem a dengue, a zika e a chikungunya (transmitidas pelo mosquito Aedes aegypti), a tuberculose, a hanseníase, a doença de Chagas e as doenças crônicas, como diabetes e hipertensão. Prevenção: saneamento, vacinação, combate a vetores e hábitos saudáveis."},{"c":"n22-3","n":347,"a":"n","g":"Biologia","t":"Qualidade de vida das populações humanas","s":"Noções de primeiros socorros","e":"Primeiros socorros são cuidados imediatos até a chegada de ajuda: ligue para o 192 (SAMU), não mova a vítima com suspeita de lesão na coluna, exceto se houver perigo ou for necessário iniciar a reanimação; faça pressão direta em sangramentos e compressões torácicas em caso de parada cardíaca. Funcionam como uma ponte: mantenha a calma e peça ajuda."},{"c":"n22-4","n":348,"a":"n","g":"Biologia","t":"Qualidade de vida das populações humanas","s":"Infecções Sexualmente Transmissíveis","e":"ISTs são infecções passadas principalmente por relações sexuais sem proteção: HIV, sífilis, HPV, gonorreia, hepatite B, entre outras. A prevenção inclui camisinha, vacinas (contra HPV e hepatite B) e testes regulares. Muitas não dão sintomas no início, por isso o teste é importante."},{"c":"n22-5","n":349,"a":"n","g":"Biologia","t":"Qualidade de vida das populações humanas","s":"Aspectos sociais da biologia: uso indevido de drogas, gravidez na adolescência, obesidade","e":"Drogas, inclusive álcool e cigarro, afetam o cérebro e podem causar dependência. A gravidez na adolescência traz riscos à saúde e muda os planos de vida. A obesidade aumenta o risco de diabetes e de doenças do coração. O Enem trata esses temas como questões de saúde pública, sem julgamento."},{"c":"n22-6","n":350,"a":"n","g":"Biologia","t":"Qualidade de vida das populações humanas","s":"Violência e segurança pública","e":"A violência também é tema de saúde: causa mortes, ferimentos e traumas psicológicos, especialmente entre jovens. A segurança pública envolve prevenção, educação, oportunidades e políticas sociais, não apenas polícia. O Enem cobra a leitura de dados e as causas sociais da violência."},{"c":"n22-7","n":351,"a":"n","g":"Biologia","t":"Qualidade de vida das populações humanas","s":"Exercícios físicos e vida saudável","e":"Movimentar-se regularmente ajuda coração, músculos, ossos, sono e humor. Caminhar rápido, pedalar ou dançar são exemplos. A OMS indica para adolescentes uma média de 60 minutos por dia de atividade moderada a vigorosa. Para adultos, a referência é de 150 a 300 minutos semanais de atividade aeróbica moderada, ou equivalente."},{"c":"n22-8","n":352,"a":"n","g":"Biologia","t":"Qualidade de vida das populações humanas","s":"Aspectos biológicos do desenvolvimento sustentável","e":"Desenvolvimento sustentável, do ponto de vista biológico, é usar os recursos naturais sem esgotar os ecossistemas, garantindo água limpa, alimento e biodiversidade para as próximas gerações. Saúde humana e saúde do ambiente estão ligadas."},{"c":"n22-9","n":353,"a":"n","g":"Biologia","t":"Qualidade de vida das populações humanas","s":"Legislação e cidadania","e":"Leis orientam a proteção da saúde e do ambiente. A Constituição reconhece a saúde como direito de todos, e o SUS organiza ações e serviços para garantir esse direito. O Estatuto da Criança e do Adolescente protege crianças e adolescentes; leis ambientais protegem os ecossistemas. Conhecer essas regras, como conhecer regras de trânsito, ajuda a exercer a cidadania."},{"c":"m0-0","n":354,"a":"m","g":"","t":"Conhecimentos numéricos","s":"Operações em conjuntos numéricos (naturais, inteiros, racionais e reais)","e":"Os números se organizam em conjuntos: naturais (0, 1, 2...), inteiros (incluem os negativos), racionais (podem ser escritos como fração, como 0,5) e reais (incluem os irracionais, como √2 e π). Cada conjunto \"abraça\" o anterior. No Enem, a chave é operar com frações, decimais e sinais sem errar."},{"c":"m0-1","n":355,"a":"m","g":"","t":"Conhecimentos numéricos","s":"Desigualdades, divisibilidade, fatoração, razões e proporções, porcentagem e juros","e":"Razão compara duas quantidades (2 de cada 5); proporção é a igualdade entre razões, a base da regra de três. Porcentagem é uma razão sobre 100. Juros simples rendem sempre sobre o valor inicial; juros compostos rendem sobre o valor acumulado, como uma bola de neve. Fatorar ajuda a simplificar: 12/18 vira 2/3, dividindo os dois por 6."},{"c":"m0-2","n":356,"a":"m","g":"","t":"Conhecimentos numéricos","s":"Relações de dependência entre grandezas, sequências e progressões, princípios de contagem","e":"Grandezas diretamente proporcionais mantêm a mesma razão (salário por hora fixo: mais horas, mais salário); inversamente proporcionais mantêm o produto constante (mesmo trabalho: mais pedreiros, menos dias). Na PA, soma-se sempre o mesmo valor; na PG, multiplica-se pelo mesmo valor. Com 3 camisas e 4 calças, há 3 × 4 = 12 combinações."},{"c":"m1-0","n":357,"a":"m","g":"","t":"Conhecimentos geométricos","s":"Características das figuras geométricas planas e espaciais","e":"Figuras planas têm duas dimensões (triângulo, quadrado, círculo); espaciais têm três (cubo, cilindro, cone, esfera, pirâmide). Conhecer as faces, as arestas e os vértices ajuda a reconhecer uma figura pela planificação, que é como desmontar uma caixa e deixá-la aberta sobre a mesa."},{"c":"m1-1","n":358,"a":"m","g":"","t":"Conhecimentos geométricos","s":"Grandezas, unidades de medida e escalas","e":"Medir é comparar com uma unidade: metro, litro, quilo. Converter unidades é como trocar dinheiro: 1 m = 100 cm, 1 L = 1.000 mL, 1 m³ = 1.000 L. Cuidado com área e volume: 1 m² = 10.000 cm², não 100. Escala relaciona o desenho com o real: 1:100 significa que 1 cm no mapa equivale a 100 cm na realidade."},{"c":"m1-2","n":359,"a":"m","g":"","t":"Conhecimentos geométricos","s":"Comprimentos, áreas e volumes","e":"Comprimento mede linhas (perímetro é a volta toda), área mede superfícies (quanto de piso cobre o chão) e volume mede o espaço ocupado (quanto cabe na caixa d'água). Se todas as medidas dobram, a área quadruplica e o volume fica 8 vezes maior; se só a altura de uma caixa dobra, o volume apenas dobra. É uma pegadinha clássica do Enem."},{"c":"m1-3","n":360,"a":"m","g":"","t":"Conhecimentos geométricos","s":"Ângulos","e":"Ângulo mede a abertura entre duas linhas, em graus: 90° é reto (canto de folha), entre 0° e 90° é agudo, entre 90° e 180° é obtuso, e 180° é raso. A soma dos ângulos internos de um triângulo é sempre 180°. Ângulos aparecem em rampas, telhados, relógios e mapas."},{"c":"m1-4","n":361,"a":"m","g":"","t":"Conhecimentos geométricos","s":"Posições de retas","e":"Duas retas podem ser paralelas (nunca se encontram, como trilhos) ou concorrentes (se cruzam num ponto). Quando se cruzam em ângulo reto, como as bordas de uma folha, as concorrentes são perpendiculares. No espaço, existem também as retas reversas, que não se cruzam e não são paralelas, como duas arestas de uma caixa em direções diferentes que não se tocam."},{"c":"m1-5","n":362,"a":"m","g":"","t":"Conhecimentos geométricos","s":"Simetrias de figuras planas ou espaciais","e":"Simetria ocorre quando uma figura coincide consigo mesma após uma transformação, como reflexão ou rotação. Uma borboleta pode ter simetria em relação a uma linha (eixo de simetria), e uma estrela pode ter simetria de rotação. Em padrões, como azulejos e mosaicos, também pode haver simetria por deslocamento (translação), algo comum no Enem."},{"c":"m1-6","n":363,"a":"m","g":"","t":"Conhecimentos geométricos","s":"Congruência e semelhança de triângulos","e":"Triângulos congruentes são idênticos: mesmo formato e mesmo tamanho, mesmo que um esteja girado. Triângulos semelhantes têm o mesmo formato, com lados proporcionais e ângulos iguais, e podem ter tamanhos diferentes, como uma foto ampliada. Com semelhança, dá para medir a altura de um prédio usando a sombra."},{"c":"m1-7","n":364,"a":"m","g":"","t":"Conhecimentos geométricos","s":"Teorema de Tales","e":"O Teorema de Tales diz que, quando retas paralelas cortam duas transversais, os segmentos formados são proporcionais. É como várias ruas paralelas cortando duas avenidas: os quarteirões de uma avenida são proporcionais aos da outra. Serve para dividir terrenos e calcular distâncias."},{"c":"m1-8","n":365,"a":"m","g":"","t":"Conhecimentos geométricos","s":"Relações métricas nos triângulos","e":"No triângulo retângulo vale o Teorema de Pitágoras: a² = b² + c². A hipotenusa (a) é o lado oposto ao ângulo reto, sempre o maior. Um triângulo com lados 3, 4 e 5 é retângulo. A altura relativa à hipotenusa a divide em duas projeções, m e n, e h² = m·n. É a ferramenta para calcular diagonais, rampas e escadas."},{"c":"m1-9","n":366,"a":"m","g":"","t":"Conhecimentos geométricos","s":"Circunferências","e":"Circunferência é a linha de pontos à mesma distância do centro (o raio); círculo é a região dentro dela. Comprimento: C = 2πr. Área: A = πr². O diâmetro é o dobro do raio. No Enem, aparece em rodas, pizzas, praças e reservatórios cilíndricos."},{"c":"m1-10","n":367,"a":"m","g":"","t":"Conhecimentos geométricos","s":"Trigonometria do ângulo agudo","e":"No triângulo retângulo, seno = cateto oposto ÷ hipotenusa, cosseno = cateto adjacente ÷ hipotenusa e tangente = cateto oposto ÷ cateto adjacente. Com um ângulo e um lado, você descobre os outros lados. Serve para calcular a altura de uma árvore ou a inclinação de uma rampa sem subir nelas."},{"c":"m2-0","n":368,"a":"m","g":"","t":"Conhecimentos de estatística e probabilidade","s":"Representação e análise de dados","e":"Dados podem ser mostrados em tabelas, gráficos de barras, de setores (pizza), de linhas e infográficos. Ler bem é olhar o título, os eixos, as unidades e a escala antes de concluir algo. No Enem, muitas questões de matemática são, na verdade, leitura atenta de gráficos."},{"c":"m2-1","n":369,"a":"m","g":"","t":"Conhecimentos de estatística e probabilidade","s":"Medidas de tendência central (médias, moda e mediana)","e":"Média é a soma dividida pela quantidade; moda é o valor que mais aparece; mediana é o valor central (ou a média dos dois centrais) após ordenar os dados. Se uma renda muito alta entra no grupo, a média pode subir bastante, enquanto a mediana tende a variar menos. Por isso, costuma representar melhor o centro quando há valores extremos."},{"c":"m2-2","n":370,"a":"m","g":"","t":"Conhecimentos de estatística e probabilidade","s":"Desvios e variância","e":"Desvio é a diferença entre cada valor e a média. Somados, os desvios positivos e negativos se anulam; por isso, eles são elevados ao quadrado. Variância é a média desses quadrados, e o desvio padrão é a raiz quadrada da variância: ambos medem a dispersão. Dois alunos com média 7 podem ser diferentes: um tira sempre 7, outro alterna entre 4 e 10."},{"c":"m2-3","n":371,"a":"m","g":"","t":"Conhecimentos de estatística e probabilidade","s":"Noções de probabilidade","e":"Probabilidade é a chance de algo acontecer. Quando os resultados são igualmente prováveis, é casos favoráveis ÷ casos possíveis: tirar 6 num dado é 1/6 (num dado viciado, a conta não vale). Para dois eventos independentes acontecerem juntos, multiplicam-se as chances: duas caras em duas moedas é 1/2 × 1/2 = 1/4. Vai de 0 (impossível) a 1 (certeza)."},{"c":"m3-0","n":372,"a":"m","g":"","t":"Conhecimentos algébricos","s":"Gráficos e funções","e":"Uma função liga cada valor de entrada a um único valor de saída, como uma máquina: você coloca x e sai y. O gráfico mostra essa relação no plano cartesiano. No Enem, ler o gráfico (onde cresce, onde é máximo, onde corta os eixos) resolve boa parte das questões."},{"c":"m3-1","n":373,"a":"m","g":"","t":"Conhecimentos algébricos","s":"Funções algébricas do 1º e do 2º graus, polinomiais, racionais, exponenciais e logarítmicas","e":"1º grau: reta, com variação constante, como a corrida de táxi com bandeirada. 2º grau: parábola, com um máximo ou mínimo, como a trajetória de uma bola. Racional: uma divisão de polinômios. Exponencial (de base maior que 1): cresce cada vez mais rápido, como bactérias ou juros compostos. Logarítmica: o inverso da exponencial, usada em escalas como a de terremotos e o pH."},{"c":"m3-2","n":374,"a":"m","g":"","t":"Conhecimentos algébricos","s":"Equações e inequações","e":"Equação é uma igualdade com incógnita: descobrir o valor que a torna verdadeira (2x + 3 = 11, então x = 4). Inequação usa \u003e, \u003c, ≥ ou ≤; em casos lineares, a resposta é um intervalo de valores. É como uma balança, mas, ao multiplicar ou dividir por número negativo, invertemos o sinal."},{"c":"m3-3","n":375,"a":"m","g":"","t":"Conhecimentos algébricos","s":"Relações no ciclo trigonométrico e funções trigonométricas","e":"O ciclo trigonométrico é uma circunferência de raio 1 em que cada ângulo corresponde a um ponto: o cosseno é a coordenada horizontal e o seno, a vertical, e os dois podem ser negativos. As funções trigonométricas se repetem, como as marés e a roda-gigante. A amplitude é a altura da onda a partir do meio; o período é o tempo até ela se repetir."},{"c":"m4-0","n":376,"a":"m","g":"","t":"Conhecimentos algébricos/geométricos","s":"Plano cartesiano","e":"Plano cartesiano é uma grade com um eixo horizontal (x) e um vertical (y); cada ponto é um par (x, y). É como achar uma poltrona no cinema: fila e número. Com ele, dá para calcular distâncias, pontos médios e desenhar gráficos."},{"c":"m4-1","n":377,"a":"m","g":"","t":"Conhecimentos algébricos/geométricos","s":"Retas","e":"Uma reta não vertical tem a forma y = ax + b. O \"b\" é onde ela corta o eixo y; o \"a\" é a inclinação, quanto y muda quando x aumenta 1 (se a \u003c 0, a reta desce). Com dois pontos, a = variação de y ÷ variação de x. Na corrida de táxi, b é a bandeirada e a é o preço por quilômetro."},{"c":"m4-2","n":378,"a":"m","g":"","t":"Conhecimentos algébricos/geométricos","s":"Circunferências","e":"A equação da circunferência é (x − a)² + (y − b)² = r², em que (a, b) é o centro e r é o raio: ela desenha a borda, os pontos exatamente a uma distância r do centro. Para a região de dentro, como o alcance de uma antena ou o raio de entrega de uma loja, troca-se o = por ≤."},{"c":"m4-3","n":379,"a":"m","g":"","t":"Conhecimentos algébricos/geométricos","s":"Paralelismo e perpendicularidade, sistemas de equações","e":"Retas paralelas distintas têm a mesma inclinação, quando ela é definida; retas perpendiculares, com inclinações definidas, têm produto −1. Um sistema de duas equações procura os pontos que satisfazem as duas condições ao mesmo tempo, isto é, o encontro das retas. Retas paralelas distintas não têm solução; retas coincidentes têm infinitas soluções."}];
  const KS = 'enemdinamico-sorteador-v1';
  const KC = 'enemdinamico-checklist-v1';
  const PLAN = '/plano-de-estudo/#cronograma';
  const AREAS = [
    { k: 'linguagens', l: 'l', nome: 'Linguagens', titulo: 'Linguagens, Códigos e suas Tecnologias', cor: '#64c3ee', ink: '#0D1B36' },
    { k: 'humanas', l: 'h', nome: 'Humanas', titulo: 'Ciências Humanas e suas Tecnologias', cor: '#ffe14d', ink: '#0D1B36' },
    { k: 'natureza', l: 'n', nome: 'Natureza', titulo: 'Ciências da Natureza e suas Tecnologias', cor: '#7dcb6f', ink:'#1d1a16' },
    { k: 'matematica', l: 'm', nome: 'Matemática', titulo: 'Matemática e suas Tecnologias', cor: '#f2665a', ink:'#1d1a16' }
  ];
  const KEYS = AREAS.map((area) => area.k);
  const ORDER = [1, 2, 3, 4, 5, 6, 0];
  const DAYS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  const disciplineValues = ['', 'Física', 'Química', 'Biologia'];

  const esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
  const plain = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
  const clean = (value) => String(value == null ? '' : value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  /* Post-it Resumo: lidos do bloco <script id="eda-resumos"> no início da página. Formato de cada linha: "93": "https://...". */
  const RESUMOS = (function () {
    const out = Object.create(null);
    const node = document.getElementById('eda-resumos');
    if (!node) return out;
    String(node.textContent || '').replace(/"(\d{1,3})"\s*:\s*"([^"\s]+)"/g, function (match, number, url) { out[number] = url; return match; });
    return out;
  })();
  const resumoOf = (item) => RESUMOS[String(item.number)] || '';

  const byId = Object.create(null);
  const ITEMS = (Array.isArray(DATA) ? DATA : []).map((entry, number) => {
    const area = AREAS.find((candidate) => candidate.l === entry.a) || AREAS[0];
    const id = String(entry.c || area.l + number + '-0');
    const item = {
      id,
      area,
      discipline: entry.g || '',
      topic: entry.t || 'Outros assuntos',
      txt: entry.s || '',
      explanation: entry.e || '',
      number: number + 1,
      topicKey: id.split('-')[0]
    };
    item.search = clean([area.titulo, area.nome, item.discipline, item.topic, item.txt, item.explanation].join(' '));
    byId[item.id] = item;
    return item;
  });

  const topicMap = Object.create(null);
  const topicsByArea = Object.create(null);
  ITEMS.forEach((item, index) => {
    let group = topicMap[item.topicKey];
    if (!group) {
      group = topicMap[item.topicKey] = { key: item.topicKey, area: item.area, topic: item.topic, discipline: item.discipline, items: [], order: index };
      (topicsByArea[item.area.k] || (topicsByArea[item.area.k] = [])).push(group);
    }
    group.items.push(item);
    item.index = group.items.length - 1;
    item.topicCount = 0;
  });
  Object.keys(topicMap).forEach((key) => {
    topicMap[key].items.forEach((item) => { item.topicCount = topicMap[key].items.length; });
  });

  const UI = {
    area: 'all', q: '', discipline: '', status: 'all',
    openedAreas: new Set(), openedTopics: new Set(), openedActions: new Set(), day: {}, hashTarget: ''
  };
  const raw = {};
  const locked = {};
  const issues = {};
  let S;
  let C;
  let searchTimer;
  let toastTimer;
  let toastSerial = 0;
  let modalReturn = null;
  let printFrame = null;
  let printTimer = null;

  const defaults = () => ({
    aba: 'sortear', hist: [], cur: null, plano: null,
    cfg: { areas: KEYS.slice(), disc: '', pular: true, rev: false, rapido: false, som: false, min: 25 },
    pc: { dias: [1, 2, 3, 4, 5], porDia: 2, areas: KEYS.slice(), foco: '', pular: true }
  });

  function problem(key, text) {
    locked[key] = true;
    issues[key] = text;
  }

  function read(key) {
    try {
      raw[key] = localStorage.getItem(key);
      if (raw[key] === null) return null;
      const value = JSON.parse(raw[key]);
      if (!plain(value)) throw new Error('Formato inválido');
      return value;
    } catch (error) {
      problem(key, 'Não foi possível ler os dados salvos: formato inválido ou armazenamento bloqueado.');
      return null;
    }
  }

  function normalizePlan(saved) {
    const d = defaults();
    if (!saved) return d;
    const out = { ...d, ...saved, cfg: { ...d.cfg }, pc: { ...d.pc } };
    const bad = () => problem(KS, 'Há campos inválidos nos dados antigos do plano.');
    if (saved.cfg !== undefined && !plain(saved.cfg)) bad();
    if (saved.pc !== undefined && !plain(saved.pc)) bad();
    if (plain(saved.cfg)) out.cfg = { ...d.cfg, ...saved.cfg };
    if (plain(saved.pc)) out.pc = { ...d.pc, ...saved.pc };
    function list(value, allowed, fallback) {
      if (!Array.isArray(value)) { bad(); return fallback.slice(); }
      if (value.some((entry) => !allowed.includes(entry)) || new Set(value).size !== value.length) bad();
      return [...new Set(value.filter((entry) => allowed.includes(entry)))];
    }
    out.cfg.areas = list(out.cfg.areas, KEYS, d.cfg.areas);
    out.pc.areas = list(out.pc.areas, KEYS, d.pc.areas);
    out.pc.dias = list(out.pc.dias, ORDER, d.pc.dias);
    if (!['', 'Física', 'Química', 'Biologia'].includes(out.cfg.disc)) { bad(); out.cfg.disc = ''; }
    if (!['', ...KEYS].includes(out.pc.foco)) { bad(); out.pc.foco = ''; }
    ['pular', 'rev', 'rapido', 'som'].forEach((key) => {
      if (typeof out.cfg[key] !== 'boolean') { bad(); out.cfg[key] = d.cfg[key]; }
    });
    if (typeof out.pc.pular !== 'boolean') { bad(); out.pc.pular = true; }
    if (![15, 25, 50].includes(out.cfg.min)) { bad(); out.cfg.min = 25; }
    if (![1, 2, 3].includes(out.pc.porDia)) { bad(); out.pc.porDia = 2; }
    if (!['sortear', 'plano'].includes(out.aba)) { bad(); out.aba = 'sortear'; }
    if (!Array.isArray(out.hist)) { bad(); out.hist = []; }
    else {
      if (out.hist.some((id) => typeof id !== 'string' || !byId[id])) bad();
      out.hist = out.hist.filter((id) => typeof id === 'string' && byId[id]);
    }
    if (out.cur !== null && (typeof out.cur !== 'string' || !byId[out.cur])) { bad(); out.cur = null; }
    if (out.plano !== null) {
      const plan = out.plano;
      if (!plain(plan) || !Array.isArray(plan.dias) || typeof plan.semana !== 'string' || !/^\d{2}\/\d{2}$/.test(plan.semana)) {
        bad(); out.plano = null;
      } else {
        const days = [], seenDays = new Set(), seenItems = new Set();
        plan.dias.forEach((day) => {
          if (!plain(day) || !ORDER.includes(day.d) || !Array.isArray(day.its)) { bad(); return; }
          if (seenDays.has(day.d)) bad();
          seenDays.add(day.d);
          if (day.its.some((id) => typeof id !== 'string' || !byId[id])) bad();
          day.its.forEach(id => { if (seenItems.has(id)) bad(); seenItems.add(id); });
          days.push({ ...day, its: day.its.filter((id) => typeof id === 'string' && byId[id]) });
        });
        out.plano = { ...plan, dias: days };
      }
    }
    return out;
  }

  function validDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const [year, month, day] = value.split('-').map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
  }

  function normalizeChecklist(data) {
    if (!data) return { done: {}, flag: {} };
    const out = { ...data };
    ['done', 'flag'].forEach((key) => {
      out[key] = {};
      if (data[key] !== undefined && !plain(data[key])) problem(KC, 'Há campos inválidos no progresso antigo.');
      if (plain(data[key])) Object.entries(data[key]).forEach(([id, value]) => {
        if (byId[id] && (key === 'done' ? (validDate(value) || [true,false,1,0].includes(value)) : [0, 1, false, true].includes(value))) {
          out[key][id] = value;
        } else problem(KC, 'Há marcações inválidas no progresso antigo.');
      });
    });
    return out;
  }

  S = normalizePlan(read(KS));
  C = normalizeChecklist(read(KC));

  function write(key, value) {
    if (locked[key]) return false;
    try {
      if (localStorage.getItem(key) !== raw[key]) {
        problem(key, 'Outra aba alterou estes dados. O salvamento foi suspenso para não sobrescrever alterações.');
        return false;
      }
      const serialized = JSON.stringify(value);
      localStorage.setItem(key, serialized);
      raw[key] = serialized;
      return true;
    } catch (error) {
      problem(key, 'O navegador não conseguiu salvar as alterações: bloqueio ou limite de espaço.');
      return false;
    }
  }

  function today() {
    const date = new Date();
    return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
  }

  function weekStart() {
    const date = new Date();
    const weekDay = date.getDay();
    date.setDate(date.getDate() + (weekDay === 0 ? 1 : weekDay === 6 ? 2 : -(weekDay - 1)));
    return String(date.getDate()).padStart(2, '0') + '/' + String(date.getMonth() + 1).padStart(2, '0');
  }

  function planIds() {
    return S.plano ? S.plano.dias.flatMap((day) => day.its) : [];
  }

  function daysAvailable() {
    const days = new Set([...S.pc.dias, ...(S.plano ? S.plano.dias.map((day) => day.d) : [])]);
    return ORDER.filter((day) => days.has(day));
  }

  function studied(id) { return !!C.done[id]; }
  function review(id) { return !!C.flag[id]; }

  function notify(text) {
    const element = root.querySelector('#eda-status');
    if (!element) return;
    clearTimeout(toastTimer);
    const serial = ++toastSerial;
    element.textContent = '';
    element.hidden = false;
    requestAnimationFrame(() => { if (serial === toastSerial) element.textContent = text; });
    toastTimer = setTimeout(() => { element.hidden = true; }, 5500);
  }

  function mark(id, kind, value) {
    if (!byId[id]) return;
    if (!locked[KC]) C = normalizeChecklist(read(KC));
    const map = kind === 'done' ? 'done' : 'flag';
    if (value) C[map][id] = map === 'done' ? today() : 1;
    else delete C[map][id];
    const saved = write(KC, C);
    render();
    notify((saved ? '' : 'Só nesta sessão: ') + (kind === 'done'
      ? (value ? 'Assunto marcado como estudado.' : 'Marcação de estudado removida.')
      : (value ? 'Assunto sinalizado para revisar depois.' : 'Sinalização de revisão removida.')) + (!saved ? ' A alteração não foi salva; confira o aviso.' : ''));
  }

  function addToPlan(id) {
    if (!byId[id]) return;
    if (!locked[KS]) S = normalizePlan(read(KS));
    const days = daysAvailable();
    if (!days.length) { render(); notify('Escolha primeiro os dias de estudo em Meu cronograma, no Plano de estudo.'); return; }
    if (planIds().includes(id)) { render(); notify('Este assunto já está no seu plano. Não adicionei uma cópia.'); return; }
    const day = days.includes(UI.day[id]) ? UI.day[id] : days[0];
    if (!S.plano) S.plano = { semana: weekStart(), dias: ORDER.filter((value) => S.pc.dias.includes(value)).map((value) => ({ d: value, its: [] })) };
    let target = S.plano.dias.find((entry) => entry.d === day);
    if (!target) {
      target = { d: day, its: [] };
      S.plano.dias.push(target);
      S.plano.dias.sort((a, b) => ORDER.indexOf(a.d) - ORDER.indexOf(b.d));
    }
    target.its.push(id);
    const stored = !locked[KS] && raw[KS] !== null ? { ...JSON.parse(raw[KS]), plano: S.plano } : S;
    const saved = write(KS, stored);
    if (saved) S = normalizePlan(stored);
    render();
    notify(saved ? 'Assunto adicionado à ' + DAYS[day].toLowerCase() + '. Veja em Meu cronograma, no Plano de estudo.' : 'Assunto adicionado só nesta sessão. O plano não foi salvo; confira o aviso.');
  }

  function matches() {
    const words = clean(UI.q.trim()).split(/\s+/).filter(Boolean);
    const inPlan = new Set(planIds());
    return ITEMS.filter((item) => {
      const status = UI.status === 'all' || (UI.status === 'pending' && !studied(item.id)) || (UI.status === 'done' && studied(item.id)) || (UI.status === 'review' && review(item.id)) || (UI.status === 'plan' && inPlan.has(item.id));
      return (UI.area === 'all' || item.area.k === UI.area) && (!UI.discipline || item.discipline === UI.discipline) && words.every((word) => item.search.includes(word)) && status;
    });
  }

  function options(values, current) {
    return values.map((value) => '<option value="' + esc(value[0]) + '"' + (value[0] === current ? ' selected' : '') + '>' + esc(value[1]) + '</option>').join('');
  }

  function snapshotExpansion() {
    root.querySelectorAll('details[data-area-key]').forEach((element) => {
      if (element.dataset.autoExpanded === 'true') return;
      if (element.open) UI.openedAreas.add(element.dataset.areaKey);
      else UI.openedAreas.delete(element.dataset.areaKey);
    });
    root.querySelectorAll('details[data-topic-key]').forEach((element) => {
      if (element.dataset.autoExpanded === 'true') return;
      if (element.open) UI.openedTopics.add(element.dataset.topicKey);
      else UI.openedTopics.delete(element.dataset.topicKey);
    });
    root.querySelectorAll('[data-actions-subject]').forEach((element) => {
      if (!element.hidden) UI.openedActions.add(element.dataset.actionsSubject);
      else UI.openedActions.delete(element.dataset.actionsSubject);
    });
  }

  function activeFilters() {
    return UI.area !== 'all' || UI.status !== 'all' || !!UI.discipline || !!UI.q.trim();
  }

  const ACTION_ICONS = {"flag": "<path d=\"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z\"/><path d=\"M4 22v-7\"/>", "ia": "<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\"/><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/>", "nota": "<path d=\"M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z\"/><path d=\"M15 3v4a2 2 0 0 0 2 2h4\"/>", "balao": "<path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\"/>", "livro": "<path d=\"M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z\"/><path d=\"M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z\"/>", "foto": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21\"/>"};
  function actionIcon(key) { return '<svg class="eda-action-icon" viewBox="0 0 24 24" aria-hidden="true">' + ACTION_ICONS[key] + '</svg>'; }

  function subjectRow(item, inPlan, days) {
    const id = item.id;
    const isDone = studied(id);
    const isReview = review(id);
    const planned = inPlan.has(id);
    const open = UI.openedActions.has(id);
    const day = days.includes(UI.day[id]) ? UI.day[id] : days[0];
    const badges = (isDone ? '<span class="eda-badge eda-badge-done">Estudado</span>' : '') + (isReview ? '<span class="eda-badge eda-badge-review">Revisar</span>' : '') + (planned ? '<span class="eda-badge eda-badge-plan">No plano</span>' : '');
    const dayOptions = days.length ? days.map((value) => [String(value), DAYS[value]]) : [['', 'Configure os dias no cronograma']];
    return '<li id="eda-item-' + esc(id) + '" class="eda-subject-row' + (isDone ? ' is-done' : '') + '" data-subject="' + esc(id) + '" style="--area:' + item.area.cor + '">' +
      '<div class="eda-subject-main"><label class="eda-subject-check" for="eda-done-' + esc(id) + '"><input type="checkbox" id="eda-done-' + esc(id) + '" data-change="done" value="' + esc(id) + '"' + (isDone ? ' checked' : '') + '><span class="eda-checkmark" aria-hidden="true">✓</span><span class="eda-subject-text">' + esc(item.txt) + '</span></label>' +
      (badges ? '<span class="eda-badges">' + badges + '</span>' : '') + '</div><button type="button" class="eda-more" id="eda-more-' + esc(id) + '" data-action="toggle-actions" data-value="' + esc(id) + '" aria-controls="eda-actions-' + esc(id) + '" aria-expanded="' + (open ? 'true' : 'false') + '" aria-label="Mais ações para ' + esc(item.txt) + '">⋯</button>' +
      '<div id="eda-actions-' + esc(id) + '" class="eda-actions" data-actions-subject="' + esc(id) + '"' + (open ? '' : ' hidden') + '><div class="eda-actions-buttons"><button type="button" class="eda-action-button' + (isReview ? ' is-active' : '') + '" id="eda-review-' + esc(id) + '" data-action="review" data-value="' + esc(id) + '" aria-pressed="' + (isReview ? 'true' : 'false') + '">' + actionIcon('flag') + 'Revisar depois</button><button type="button" class="eda-action-button" id="eda-ai-' + esc(id) + '" data-action="ai" data-value="' + esc(id) + '">' + actionIcon('ia') + 'Estudar com IA</button><button type="button" class="eda-action-button" id="eda-postit-' + esc(id) + '" data-action="postit" data-value="' + esc(id) + '">' + actionIcon('nota') + 'Card</button>' + (resumoOf(item) ? '<button type="button" class="eda-action-button eda-action-resumo" id="eda-resumo-' + esc(id) + '" data-action="resumo" data-value="' + esc(id) + '">' + actionIcon('foto') + 'Post-it Resumo</button>' : '') + '<button type="button" class="eda-action-button" id="eda-explain-' + esc(id) + '" data-action="explain" data-value="' + esc(id) + '">' + actionIcon('livro') + 'Explicação Curta</button></div><div class="eda-plan-line"><label class="eda-label" for="eda-day-' + esc(id) + '">Dia da minha semana</label><select id="eda-day-' + esc(id) + '" data-change="day" data-subject="' + esc(id) + '"' + (!days.length ? ' disabled' : '') + '>' + options(dayOptions, day == null ? '' : String(day)) + '</select><button type="button" id="eda-add-' + esc(id) + '" class="eda-btn eda-btn-blue" data-action="add" data-value="' + esc(id) + '"' + (planned ? ' disabled' : '') + '>' + (planned ? 'Já está no meu plano' : 'Adicionar à semana') + '</button></div>' + (planned ? '<a class="eda-plan-link" href="' + esc(PLAN) + '">Ver meu cronograma</a>' : '') + '</div></li>';
  }

  function groupResult(result) {
    const byTopic = Object.create(null);
    result.forEach((item) => {
      const group = topicMap[item.topicKey];
      if (!byTopic[item.topicKey]) byTopic[item.topicKey] = { ...group, items: [] };
      byTopic[item.topicKey].items.push(item);
    });
    const areaGroups = Object.create(null);
    AREAS.forEach((area) => { areaGroups[area.k] = []; });
    Object.keys(byTopic).forEach((key) => {
      const group = byTopic[key];
      areaGroups[group.area.k].push(group);
    });
    return areaGroups;
  }

  function renderResults() {
    if (UI.skipSnapshot) UI.skipSnapshot = false; else snapshotExpansion();
    const active = document.activeElement;
    const focused = active && root.contains(active) ? active.id : '';
    const result = matches();
    const inPlan = new Set(planIds());
    const days = daysAvailable();
    const areaGroups = groupResult(result);
    const auto = activeFilters();
    let html = '';

    AREAS.forEach((area) => {
      const groups = areaGroups[area.k];
      if (!groups.length) return;
      const total = ITEMS.filter((item) => item.area.k === area.k).length;
      const done = ITEMS.filter((item) => item.area.k === area.k && studied(item.id)).length;
      const percent = total ? Math.round(done * 100 / total) : 0;
      const areaOpen = auto || UI.openedAreas.has(area.k);
      html += '<details id="eda-area-' + area.k + '" class="eda-area-details" data-area-key="' + area.k + '" data-auto-expanded="' + auto + '"' + (areaOpen ? ' open' : '') + '><summary class="eda-area-summary" style="--area:' + area.cor + ';--area-ink:' + area.ink + '"><span class="eda-area-title">' + esc(area.titulo) + '</span><span class="eda-area-progress">' + done + '/' + total + ' · ' + percent + '%</span><span class="eda-area-arrow" aria-hidden="true"></span></summary><div class="eda-area-body"><div class="eda-area-tools"><span>' + groups.length + ' agrupamento' + (groups.length === 1 ? '' : 's') + ' nesta área</span><button type="button" class="eda-btn eda-btn-small" data-action="print-area" data-print-area="' + area.k + '">Imprimir área</button></div>';
      groups.forEach((group) => {
        const canonicalItems = topicMap[group.key].items;
        const groupTotal = canonicalItems.length;
        const groupDone = canonicalItems.filter((item) => studied(item.id)).length;
        const groupPercent = groupTotal ? Math.round(groupDone * 100 / groupTotal) : 0;
        const topicOpen = auto || UI.openedTopics.has(group.key);
        html += '<details id="eda-topic-' + esc(group.key) + '" class="eda-topic-details" data-topic-key="' + esc(group.key) + '" data-auto-expanded="' + auto + '"' + (topicOpen ? ' open' : '') + '><summary class="eda-topic-summary"><span class="eda-topic-copy"><strong>' + esc(group.topic) + '</strong>' + (group.discipline ? '<em>' + esc(group.discipline) + '</em>' : '') + '</span><span class="eda-topic-count">' + groupDone + '/' + groupTotal + '</span><span class="eda-mini-bar" aria-label="' + groupPercent + '% estudado"><i style="width:' + groupPercent + '%"></i></span><span class="eda-topic-arrow" aria-hidden="true"></span></summary><ul class="eda-subject-list">' + group.items.map((item) => subjectRow(item, inPlan, days)).join('') + '</ul></details>';
      });
      html += '</div></details>';
    });

    if (!result.length) html = '<div class="eda-empty"><h3>Nenhum assunto por aqui, ainda.</h3><p>Experimente outro termo ou ajuste os filtros. Suas marcações não foram apagadas.</p><button type="button" class="eda-btn eda-btn-yellow" data-action="reset">Limpar os filtros</button></div>';
    const results = root.querySelector('#eda-results');
    results.innerHTML = html;
    const label = UI.q.trim() ? ' para “' + UI.q.trim() + '”' : '';
    root.querySelector('#eda-result-count').textContent = result.length + ' assunto' + (result.length === 1 ? '' : 's') + label;
    root.querySelector('#eda-results-title').textContent = UI.area === 'all' ? 'Todos os assuntos' : (AREAS.find((area) => area.k === UI.area) || AREAS[0]).nome;
    if (focused) {
      const next = root.querySelector('#' + focused);
      if (next) next.focus({ preventScroll: true });
      else if (active && !active.isConnected) root.querySelector('#eda-results-title').focus({ preventScroll: true });
    }
    if (UI.hashTarget) {
      const target = UI.hashTarget;
      requestAnimationFrame(() => {
        const element = root.querySelector('#eda-item-' + target);
        if (element) element.scrollIntoView({ block: 'center', behavior: 'smooth' });
        UI.hashTarget = '';
      });
    }
  }

  function render() {
    const done = ITEMS.filter((item) => studied(item.id)).length;
    const todayDone = ITEMS.filter((item) => C.done[item.id] === today()).length;
    const total = ITEMS.length;
    const percent = total ? Math.round(done * 100 / total) : 0;
    root.querySelector('#eda-percent').textContent = percent + '%';
    root.querySelector('#eda-done-total').textContent = done;
    root.querySelector('#eda-total').textContent = total;
    root.querySelector('#eda-today-total').textContent = todayDone;
    root.querySelector('#eda-progress').value = done;
    root.querySelector('#eda-progress').max = total;
    const inPlan = new Set(planIds());
    root.querySelector('#eda-plan-total').textContent = inPlan.size;
    root.querySelectorAll('[data-filter-area]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.filterArea === UI.area)));
    root.querySelectorAll('[data-filter-status]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.filterStatus === UI.status)));
    const disciplineField = root.querySelector('#eda-discipline-field');
    disciplineField.hidden = UI.area !== 'all' && UI.area !== 'natureza';
    root.querySelector('#eda-discipline').value = UI.discipline;
    AREAS.forEach((area) => {
      const areaItems = ITEMS.filter((item) => item.area.k === area.k);
      const areaDone = areaItems.filter((item) => studied(item.id)).length;
      const areaPercent = areaItems.length ? Math.round(areaDone * 100 / areaItems.length) : 0;
      const chip = root.querySelector('[data-area-chip="' + area.k + '"]');
      if (chip) {
        chip.querySelector('.eda-chip-percent').textContent = areaPercent + '%';
        chip.querySelector('.eda-chip-count').textContent = areaDone + '/' + areaItems.length;
      }
    });
    const warning = root.querySelector('#eda-warning');
    if (Object.keys(issues).length) {
      warning.hidden = false;
      warning.querySelector('p').textContent = [...new Set(Object.values(issues))].join(' ') + ' Os dados com problema não serão sobrescritos. Nessa parte, você está em modo temporário. Não limpe os dados do navegador antes de conferir este aviso; isso pode apagar seu progresso. Depois, recarregue a página para retomar o salvamento; alterações temporárias serão perdidas.';
    } else warning.hidden = true;
    renderResults();
    roulette.render();
  }

  function reset() {
    UI.area = 'all'; UI.q = ''; UI.discipline = ''; UI.status = 'all';
    root.querySelector('#eda-search').value = '';
    root.querySelector('#eda-discipline').value = '';
    render();
  }

  function mediaItem(item) {
    return {
      id: item.id,
      area: { k: item.area.k, l: item.area.l, nome: item.area.nome, titulo: item.area.titulo, cor: item.area.cor, ink: item.area.ink },
      discipline: item.discipline,
      topic: item.topic,
      txt: item.txt,
      explanation: item.explanation,
      number: item.number,
      topicCount: item.topicCount,
      index: item.index,
      resumo: resumoOf(item)
    };
  }

  function openMedia(kind, item) {
    const copy = 'Card de estudo — ' + item.txt + '\n\n' + item.explanation;
    root.dispatchEvent(new CustomEvent('eda-media-open', {
      detail: { kind, item: mediaItem(item), copy: (text) => copyMediaText(text || copy), notify }
    }));
    notify(kind === 'resumo' ? 'Abrindo o resumo deste assunto.' : 'Abrindo o módulo de mídia para este assunto.');
  }

  function visibleModals() {
    return Array.from(root.querySelectorAll('.eda-modal:not([hidden])'));
  }

  function showModal(id, returnFocus) {
    const modal = root.querySelector('#' + id);
    if (!modal) return;
    if (!modal._returnFocus || !modal.contains(document.activeElement)) {
      const trigger = returnFocus || document.activeElement;
      modal._returnFocus = { node: trigger, id: trigger && trigger.id };
    }
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    const focusable = modal.querySelector('textarea,button:not([disabled]),select:not([disabled]),[href]');
    if (focusable) requestAnimationFrame(() => { if (!modal.hidden) focusable.focus(); });
  }

  function closeModals(target) {
    const modals = visibleModals();
    const modal = target || modals[modals.length - 1];
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    const previous = modal._returnFocus;
    modal._returnFocus = null;
    let trigger = previous && previous.node;
    if ((!trigger || !trigger.isConnected) && previous && previous.id) trigger = document.getElementById(previous.id);
    if (!trigger || !trigger.isConnected) trigger = root.querySelector('#eda-results-title');
    if (trigger) trigger.focus({ preventScroll: true });
  }

  async function copyMediaText(text) {
    if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard indisponível');
    await navigator.clipboard.writeText(text);
    notify('Pedido copiado. Cole na IA de sua escolha; nada foi enviado automaticamente.');
  }

  function openExplanation(id, returnFocus) {
    const item = byId[id];
    if (!item) return;
    const modal = root.querySelector('#eda-explain-modal');
    modal.querySelector('[data-explain-title]').textContent = item.txt;
    modal.querySelector('[data-explain-topic]').textContent = item.area.nome + (item.discipline ? ' · ' + item.discipline : '') + ' · ' + item.topic;
    modal.querySelector('[data-explain-text]').textContent = item.explanation;
    modal.querySelector('[data-modal-subject]').value = id;
    const days = daysAvailable();
    const select = modal.querySelector('#eda-explain-day');
    select.innerHTML = options(days.length ? days.map((day) => [String(day), DAYS[day]]) : [['', 'Configure os dias no cronograma']], days.length ? String(days.includes(UI.day[id]) ? UI.day[id] : days[0]) : '');
    select.disabled = !days.length;
    const add = modal.querySelector('#eda-explain-add');
    add.disabled = planIds().includes(id);
    add.textContent = add.disabled ? 'Já está no meu plano' : 'Adicionar à semana';
    modal.dataset.subject = id;
    modal.hidden = false; modal.setAttribute('aria-hidden', 'false');
    showModal('eda-explain-modal', returnFocus || document.activeElement);
  }

  function aiPrompt(item) {
    return 'Você é um professor de cursinho especialista no Enem. Me ensine o assunto abaixo do jeito que ele costuma cair no Enem.\n\n' +
      'Área: ' + item.area.titulo + (item.discipline ? ' · ' + item.discipline : '') + '\nTópico: ' + item.topic + '\nAssunto: ' + item.txt + '\n\n' +
      'Responda com estes títulos:\n1. O essencial: até 5 tópicos curtos.\n2. Como o Enem cobra: o tipo de texto, gráfico ou situação do cotidiano em que o assunto aparece.\n3. Exemplo resolvido: passo a passo.\n4. Pegadinhas comuns: os erros que mais derrubam os candidatos.\n5. Treino: uma questão inédita no estilo Enem, com 5 alternativas, deixando claro que ela não é uma questão oficial. Não mostre o gabarito: espere minha resposta e depois corrija.\n\n' +
      'Fale de forma direta, simpática e fácil de ler no celular. Não invente dados, leis, datas ou autores; se não tiver certeza, diga. Termine lembrando que a explicação foi gerada por IA e pode conter erros.';
  }

  function openPrompt(item, returnFocus) {
    const modal = root.querySelector('#eda-prompt-modal');
    modal.querySelector('[data-prompt-title]').textContent = 'Prompt para estudar: ' + item.txt;
    modal.querySelector('#eda-prompt-text').value = aiPrompt(item);
    modal.dataset.subject = item.id;
    modal.hidden = false; modal.setAttribute('aria-hidden', 'false');
    showModal('eda-prompt-modal', returnFocus || document.activeElement);
    const textarea = modal.querySelector('#eda-prompt-text');
    textarea.focus(); textarea.select();
  }

  async function copyWithFallback(text, label) {
    const modal = root.querySelector('#eda-prompt-modal');
    const textarea = modal.querySelector('#eda-prompt-text');
    modal.querySelector('[data-prompt-title]').textContent = label || 'Texto para copiar';
    textarea.value = text;
    modal.hidden = false; modal.setAttribute('aria-hidden', 'false');
    showModal('eda-prompt-modal', document.activeElement);
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard indisponível');
      await navigator.clipboard.writeText(text);
      notify('Texto copiado.');
    } catch (error) {
      textarea.focus(); textarea.select();
      notify('A cópia automática falhou. O texto está visível e selecionado para copiar manualmente.');
    }
  }

  function printArea(areaKey) {
    const area = AREAS.find((candidate) => candidate.k === areaKey);
    if (!area) return;
    const items = ITEMS.filter((item) => item.area.k === areaKey);
    const groups = topicsByArea[areaKey] || [];
    const body = groups.map((group) => {
      const rows = group.items.map((item) => '<li><span class="box">' + (studied(item.id) ? '☑' : '□') + '</span><span>' + esc(item.txt) + (review(item.id) ? ' — revisar' : '') + '</span></li>').join('');
      return '<section><h2>' + esc(group.topic) + (group.discipline ? ' — ' + esc(group.discipline) : '') + '</h2><ul>' + rows + '</ul></section>';
    }).join('');
    const doc = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>' + esc(area.titulo) + '</title><style>@page{size:A4;margin:14mm}*{box-sizing:border-box}body{font:10.5pt Arial,sans-serif;color:#0D1B36;margin:0}h1{font-size:23pt;margin:0 0 4mm;border-bottom:4px solid ' + area.cor + ';padding-bottom:3mm}p{margin:0 0 7mm;color:#4b5870;font-size:9pt}section{break-inside:avoid;margin:0 0 6mm}h2{font-size:12pt;margin:0 0 2mm;color:' + area.ink + ';background:' + area.cor + ';padding:2.5mm 3mm;border:1px solid #0D1B36;border-radius:5px}ul{margin:0;padding:0 0 0 5mm;list-style:none}li{display:flex;gap:2mm;line-height:1.35;margin:1.5mm 0}.box{font-size:12pt}footer{margin-top:8mm;font-size:8pt;color:#667}</style></head><body><h1>' + esc(area.titulo) + '</h1><p>Checklist completo · ' + items.length + ' assuntos · gerado em ' + esc(new Date().toLocaleDateString('pt-BR')) + '</p>' + body + '<footer>Assuntos do Enem · seu progresso não é alterado pela impressão.</footer></body></html>';
    if (printFrame) printFrame.remove();
    clearTimeout(printTimer);
    printFrame = document.createElement('iframe');
    printFrame.setAttribute('title', 'Impressão de ' + area.nome);
    printFrame.className = 'eda-print-frame';
    printFrame.srcdoc = doc;
    root.appendChild(printFrame);
    const cleanup = () => { if (printFrame) { printFrame.remove(); printFrame = null; } clearTimeout(printTimer); };
    printFrame.addEventListener('load', () => {
      try {
        printFrame.contentWindow.addEventListener('afterprint', cleanup, { once: true });
        printFrame.contentWindow.focus(); printFrame.contentWindow.print();
      } catch (error) { notify('Não foi possível abrir a impressão nesta janela.'); }
      printTimer = setTimeout(cleanup, 60000);
    }, { once: true });
  }

  function clearProgress() {
    if (!window.confirm('Apagar todo o progresso de estudado e revisão? Isso removerá apenas done e flag; seu plano, histórico e outros dados serão preservados.')) return;
    if (!locked[KC]) C = normalizeChecklist(read(KC));
    C.done = {};
    C.flag = {};
    const saved = write(KC, C);
    render();
    notify(saved ? 'Progresso de estudado e revisão apagado. Plano e demais dados foram preservados.' : 'Só nesta sessão: o progresso não foi salvo; confira o aviso.');
  }

  function applyHash() {
    let hash;
    try { hash = decodeURIComponent(location.hash.replace(/^#/, '')); } catch (error) { return; }
    UI.skipSnapshot = true;
    UI.hashTarget = '';
    if (hash === 'revisar') {
      UI.status = 'review';
      return;
    }
    const area = AREAS.find((candidate) => 'area-' + candidate.k === hash);
    if (area) {
      UI.area = area.k;
      UI.openedAreas.add(area.k);
      return;
    }
    const item = byId[hash];
    if (item) {
      UI.area = 'all'; UI.q = ''; UI.status = 'all'; UI.discipline = '';
      root.querySelector('#eda-search').value = '';
      UI.openedAreas.add(item.area.k);
      UI.openedTopics.add(item.topicKey);
      UI.openedActions.add(item.id);
      UI.hashTarget = item.id;
    }
  }

  const masc = root.dataset.mascote;
  root.innerHTML = '<div class="eda-wrap"><header class="eda-header"><div class="eda-header-copy"><span class="eda-kicker">UM ASSUNTO POR VEZ</span><h1>Assuntos do <span>Enem</span></h1><p class="eda-lead">Encontre um tema, entenda o essencial e encaixe na sua semana. Se precisar de uma sugestão, a roleta está no final da lista.</p><div class="eda-header-actions"><a class="eda-btn eda-btn-yellow" href="' + esc(PLAN) + '">Meu cronograma</a><a class="eda-btn" href="/plano-de-estudo/">Aquecimento diário</a><a class="eda-btn" href="#roleta">Roleta de assuntos</a></div></div>' + (masc ? '<img class="eda-masc" src="' + esc(masc) + '" alt="Dínamo, a mascote do Enem Dinâmico" width="145" height="181">' : '') + '</header><div class="eda-stripe" aria-hidden="true">' + AREAS.map((area) => '<i style="background:' + area.cor + '"></i>').join('') + '</div><section class="eda-stats" aria-label="Resumo do progresso"><div class="eda-overall"><div class="eda-overall-top"><strong id="eda-percent">0%</strong><span><b id="eda-done-total">0</b> de <b id="eda-total">' + ITEMS.length + '</b> assuntos estudados</span></div><progress id="eda-progress" max="' + ITEMS.length + '" value="0" aria-label="Progresso geral"></progress><p><b id="eda-today-total">0</b> estudados hoje · <b id="eda-plan-total">0</b> no seu plano</p></div><div class="eda-area-chips" aria-label="Progresso por área">' + AREAS.map((area) => '<button type="button" class="eda-area-chip" data-filter-area="' + area.k + '" data-area-chip="' + area.k + '" aria-pressed="false" style="--area:' + area.cor + ';--area-ink:' + area.ink + '"><span class="eda-chip-dot"></span><span class="eda-chip-name">' + area.nome + '</span><strong class="eda-chip-percent">0%</strong><small class="eda-chip-count">0/0</small></button>').join('') + '</div></section><div id="eda-warning" class="eda-warning" role="alert" hidden><p></p></div><section class="eda-panel" aria-labelledby="eda-filter-title"><div class="eda-panel-heading"><h2 id="eda-filter-title">O que vamos estudar?</h2><button type="button" class="eda-link-button" data-action="clear-progress">Apagar progresso</button></div><div class="eda-search-row"><div class="eda-search-field"><label for="eda-search" class="eda-label">Buscar assunto ou palavra-chave</label><input id="eda-search" type="search" maxlength="200" autocomplete="off" placeholder="Ex.: porcentagem, ecologia, interpretação…"></div><button class="eda-btn" id="eda-reset" type="button" data-action="reset">Limpar filtros</button></div><div class="eda-filter-line"><div id="eda-status-filters" class="eda-status-filters" role="group" aria-label="Filtrar por situação"><button type="button" data-filter-status="all" aria-pressed="true">Todos</button><button type="button" data-filter-status="pending" aria-pressed="false">A estudar</button><button type="button" data-filter-status="done" aria-pressed="false">Estudados</button><button type="button" data-filter-status="review" aria-pressed="false">Revisar</button><button type="button" data-filter-status="plan" aria-pressed="false">No plano</button></div><div id="eda-discipline-field"><label class="eda-label" for="eda-discipline">Disciplina de Natureza</label><select id="eda-discipline" data-change="discipline">' + options([['', 'Todas as disciplinas'], ['Física', 'Física'], ['Química', 'Química'], ['Biologia', 'Biologia']], '') + '</select></div></div></section><p class="eda-ai-note"><strong>Explicações originais com apoio de IA:</strong> podem conter imprecisões. Confira com seu material; elas não substituem uma aula ou uma leitura aprofundada.</p><div class="eda-results-head"><h2 id="eda-results-title" tabindex="-1">Todos os assuntos</h2><span id="eda-result-count" class="eda-count" role="status" aria-live="polite"></span></div><div id="eda-results"></div><div id="eda-roleta-mount" lang="pt-BR"></div><footer class="eda-footer"><p>Suas marcações e seu plano são compartilhados entre estas páginas no mesmo navegador e endereço do site. Não há conta nem sincronização entre aparelhos.</p></footer><div id="eda-status" class="eda-status" role="status" aria-live="polite" aria-atomic="true" hidden></div><div id="eda-explain-modal" class="eda-modal" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="eda-explain-heading" hidden><div class="eda-modal-card"><button type="button" class="eda-modal-close" data-modal-close aria-label="Fechar explicação">×</button><span class="eda-modal-kicker" data-explain-topic></span><h2 id="eda-explain-heading" data-explain-title></h2><p class="eda-explanation-text" data-explain-text></p><p class="eda-disclaimer"><strong>Nota:</strong> esta explicação foi produzida com apoio de IA e pode conter imprecisões. Use seu material didático como referência.</p><div class="eda-modal-actions"><button type="button" class="eda-btn eda-btn-yellow" data-modal-action="media-card">Gerar card</button></div><div class="eda-modal-plan"><label class="eda-label" for="eda-explain-day">Dia da minha semana</label><select id="eda-explain-day"></select><button type="button" id="eda-explain-add" class="eda-btn eda-btn-blue" data-modal-action="add-explanation">Adicionar à semana</button></div><input type="hidden" data-modal-subject value=""></div></div><div id="eda-prompt-modal" class="eda-modal" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="eda-prompt-heading" hidden><div class="eda-modal-card"><button type="button" class="eda-modal-close" data-modal-close aria-label="Fechar prompt">×</button><span class="eda-modal-kicker">CÓPIA MANUAL</span><h2 id="eda-prompt-heading" data-prompt-title>Prompt de estudo</h2><p class="eda-modal-help">O prompt não é enviado por esta página. Copie manualmente para a ferramenta de sua escolha.</p><textarea id="eda-prompt-text" readonly spellcheck="false"></textarea><button type="button" class="eda-btn eda-btn-yellow" data-modal-action="copy-prompt">Copiar prompt</button></div></div></div>';


  function createRoulette(H, outerRoot) {
    const root = document.getElementById('eda-roleta-mount');
    const keys = KEYS, INK = '#0D1B36', DIAS = DAYS;
    const ITENS = ITEMS.map(it => ({id:it.id,a:it.area,t:{g:it.discipline,t:it.topic},txt:it.txt}));
    const byId = Object.create(null);
    ITENS.forEach(it => { byId[it.id] = it; });
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const random = list => list[Math.floor(Math.random()*list.length)];
    let message = '', addDay = 1;
    function fresh() {
      H.reload();
      if (locked[KS] || locked[KC]) { H.render(); H.feedback('Há dados inválidos ou armazenamento bloqueado. O sorteio não vai sobrescrevê-los; confira o aviso.'); return false; }
      return true;
    }
    function save() { const ok = write(KS,S); if (!ok) H.render(); return ok; }
    const done = id => !!C.done[id];
    const availableDays = daysAvailable;
    function pool(cfg, history) {
      return ITENS.filter(it => cfg.areas.includes(it.a.k) && (!cfg.disc || it.a.k !== 'natureza' || it.t.g === cfg.disc) && (!cfg.pular || !done(it.id)) && (!cfg.rev || !!C.flag[it.id]) && (!history || !S.hist.includes(it.id)));
    }
    function select(id, addHistory) {
      if (!byId[id] || !fresh()) return false;
      S.cur=id; S.aba='sortear';
      if (addHistory && !S.hist.includes(id)) S.hist.unshift(id);
      if (!wheel.spinning) alignWheel(byId[id].a.k);
      return save();
    }
    function notify(text) { message=text; render(); H.feedback(text); }
    function focusSection(id) {
      const el=root.querySelector('#'+id); if (!el) return;
      el.focus({preventScroll:true}); el.scrollIntoView({behavior:reduced?'auto':'smooth',block:'nearest'});
    }
const wheel = {angle:0,segs:[],signature:'',spinning:false,raf:0,token:0};
const spinActions = new Set(['sortear','retomar','historico','adicionar','feito','explicar']);
const TAU = Math.PI * 2;
function wheelEffect(name, ...args) {
  const effects = root._edpRoletaFx;
  try { if (effects && effects[name]) effects[name](...args); } catch (error) { /* Efeitos opcionais não impedem o sorteio. */ }
}
function cancelSpin() {
  cancelAnimationFrame(wheel.raf); wheel.raf=0; wheel.token++; wheel.spinning=false;
}
function spinSubject() {
  if (wheel.spinning || !fresh()) return;
  const available = pool(S.cfg,true);
  if (!available.length) { notify('Nenhum assunto disponível. Ajuste os filtros ou reinicie apenas o histórico de sorteios.'); return; }
  // Mesmo sorteio equilibrado do Plano: cada área elegível tem a mesma chance, independentemente da quantidade de assuntos.
  const area = random(keys.filter(k => available.some(it => it.a.k === k)));
  const it = random(available.filter(x => x.a.k === area));
  syncWheelSegments();
  const step=TAU/wheel.segs.length, targets=[];
  wheel.segs.forEach((k,i)=>{if(k===area)targets.push(i);});
  const index=random(targets), jitter=(Math.random()-.5)*step*.6;
  const desired=-index*step+jitter, initial=wheel.angle;
  const delta=((desired-initial)%TAU+TAU)%TAU+TAU*(8+Math.floor(Math.random()*2));
  const token=++wheel.token, started=performance.now(), duration=6000;
  let lastSlice=Math.floor((initial+step/2)/step);
  wheel.spinning=true;
  wheelEffect('unlock',S.cfg.som); // Gesto do usuário, nunca áudio automático ao carregar.
  message='A roleta está girando… Seu assunto aparece ao final do giro.';
  render();
  const reveal=()=>{
    if(token!==wheel.token)return;
    wheel.raf=0; wheel.angle=(initial+delta)%TAU;
    // Selecionar ainda com spinning=true mantém a posição exata da faixa sorteada.
    const saved = select(it.id,true); wheel.spinning=false;
    if (!saved) { notify('O sorteio não foi salvo. Confira o aviso de armazenamento.'); return; }
    message='Assunto escolhido: '+it.a.nome+' — '+it.txt+'.';
    const writingFocus=outerRoot.querySelector('.eda-modal:not([hidden])');
    render(); wheelEffect('win',S.cfg.som);
    wheelEffect('confetti',[it.a.cor,'#FFD000','#F26A1B',INK]);
    if(!writingFocus)focusSection('edp-assunto');
  };
  if(reduced){reveal();return;}
  function frame(now) {
    if(token!==wheel.token)return;
    if(!root.isConnected){cancelSpin();wheelEffect('cleanup');return;}
    if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches){reveal();return;}
    const p=Math.min(1,(now-started)/duration), easing=1-Math.pow(1-p,4);
    wheel.angle=initial+delta*easing; paintWheel();
    const slice=Math.floor((wheel.angle+step/2)/step);
    if(slice!==lastSlice){lastSlice=slice;wheelEffect('tick',S.cfg.som);}
    if(p<1)wheel.raf=requestAnimationFrame(frame);else reveal();
  }
  wheel.raf=requestAnimationFrame(frame);
}
function syncWheelSegments() {
  if(wheel.spinning)return;
  const areas=AREAS.filter(a=>S.cfg.areas.includes(a.k)), signature=areas.map(a=>a.k).join('|');
  if(signature===wheel.signature && wheel.segs.length)return;
  wheel.signature=signature; wheel.segs=[];
  if(!areas.length){wheel.angle=0;return;}
  const repeats=12/areas.length;
  for(let r=0;r<repeats;r++)areas.forEach(a=>wheel.segs.push(a.k));
  const chosen=byId[S.cur], i=chosen?wheel.segs.indexOf(chosen.a.k):0;
  wheel.angle=i>=0?-i*TAU/wheel.segs.length:0;
}
function alignWheel(area) {
  syncWheelSegments();
  const i=wheel.segs.indexOf(area);
  if(i>=0)wheel.angle=-i*TAU/wheel.segs.length;
}
function paintWheel() {
  const canvas=root.querySelector('.edp-wheel canvas');if(!canvas)return;
  syncWheelSegments();
  const dpr=Math.min(2,window.devicePixelRatio||1), size=canvas.clientWidth||380;
  const width=Math.round(size*dpr);
  if(canvas.width!==width){canvas.width=width;canvas.height=width;}
  const ctx=canvas.getContext('2d');if(!ctx)return;
  const W=canvas.width,R=W/2,n=wheel.segs.length;
  canvas.dataset.faixas=String(n);
  const step=n?TAU/n:0;
  const pointer=n?((Math.round(-wheel.angle/step)%n+n)%n):0;
  canvas.dataset.areaPonteiro=n?wheel.segs[pointer]:'';
  const names=AREAS.filter(a=>S.cfg.areas.includes(a.k)).map(a=>a.nome).join(', ');
  canvas.setAttribute('aria-label',n?'Roleta com '+n+' faixas: '+names+'. Raio no centro.':'Roleta sem áreas selecionadas. Escolha uma área nos filtros.');
  ctx.clearRect(0,0,W,W);ctx.save();ctx.translate(R,R);
  ctx.beginPath();ctx.arc(0,0,R-2*dpr,0,TAU);ctx.fillStyle=INK;ctx.fill();
  if(n){
    ctx.save();ctx.rotate(wheel.angle);
    wheel.segs.forEach((key,i)=>{
      const a=AREAS.find(a=>a.k===key),start=-Math.PI/2+i*step-step/2;
      ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,R-10*dpr,start,start+step);ctx.closePath();
      ctx.fillStyle=a.cor;ctx.fill();ctx.lineWidth=3*dpr;ctx.strokeStyle=INK;ctx.stroke();
      ctx.save();ctx.rotate(start+step/2);ctx.translate(R*.6,0);
      ctx.fillStyle=a.ink;ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.font='400 '+Math.round(Math.min(R*.11,R*1.6/n+6*dpr))+'px Anton, Impact, sans-serif';
      ctx.fillText(a.nome.toUpperCase(),0,0,R*.72);ctx.restore();
    });
    ctx.restore();
  }else{
    ctx.beginPath();ctx.arc(0,0,R-10*dpr,0,TAU);ctx.fillStyle='#e7eaf0';ctx.fill();
  }
  // Mesmo vetor do Sorteador original. O raio não gira com as faixas.
  ctx.beginPath();ctx.arc(0,0,R*.15,0,TAU);ctx.fillStyle='#FFD000';ctx.fill();ctx.lineWidth=4*dpr;ctx.strokeStyle=INK;ctx.stroke();
  const scale=R*.15/26;ctx.scale(scale,scale);ctx.translate(-16,-25);
  ctx.beginPath();ctx.moveTo(20,0);ctx.lineTo(2,28);ctx.lineTo(14,28);ctx.lineTo(10,50);ctx.lineTo(30,18);ctx.lineTo(18,18);ctx.closePath();ctx.fillStyle=INK;ctx.fill();ctx.restore();
}
  function chips(selected, kind) {
    return '<div class="edp-chips">'+AREAS.map(a => '<label class="edp-chip" style="--chip:'+a.cor+';--chip-ink:'+a.ink+'"><input id="edp-'+kind+'-'+a.k+'" type="checkbox" data-roleta-change="'+kind+'" value="'+a.k+'"'+(selected.includes(a.k)?' checked':'')+'>'+a.nome+'</label>').join('')+'</div>';
  }
  function check(id, action, value, label) {
    return '<label class="edp-check"><input id="'+id+'" type="checkbox" data-roleta-change="'+action+'"'+(value?' checked':'')+'>'+label+'</label>';
  }
  function btn(action,label,cls,id,value) {
    return '<button type="button"'+(id?' id="'+id+'"':'')+' class="edp-btn '+(cls||'')+'" data-roleta-action="'+action+'"'+(value!==undefined?' data-value="'+esc(value)+'"':'')+'>'+label+'</button>';
  }
  function selectOptions(values, current) {
    return values.map(v => '<option value="'+esc(v[0])+'"'+(v[0]===current?' selected':'')+'>'+esc(v[1])+'</option>').join('');
  }
  function choosePanel() {
    const available=pool(S.cfg,true), it=byId[S.cur], days=availableDays();
    if (!days.includes(addDay)) addDay=days.length?days[0]:1;
    let html='<section id="roleta" class="edp-panel" tabindex="-1" aria-labelledby="edp-choose-title">'+
      '<div class="edp-section-title"><h2 id="edp-choose-title">Roleta de assuntos do Enem</h2></div>'+
      '<p class="edp-intro">Não sabe por onde começar? Gire a roleta para receber uma sugestão da mesma lista acima. Você decide se estuda agora ou encaixa na semana.</p>'+
      '<details id="edp-filters"><summary>Ajustar o sorteio</summary><div class="edp-detail-body">'+
      '<fieldset><legend>Áreas incluídas no sorteio</legend>'+chips(S.cfg.areas,'area')+'</fieldset>'+
      '<div class="edp-fields"><div'+(!S.cfg.areas.includes('natureza')?' hidden':'')+'><label class="edp-label" for="edp-disc">Dentro de Natureza</label><select id="edp-disc" data-roleta-change="disc">'+selectOptions([['','Todas as disciplinas'],['Física','Física'],['Química','Química'],['Biologia','Biologia']],S.cfg.disc)+'</select></div></div>'+
      '<div class="edp-checks">'+check('edp-skip','pular',S.cfg.pular,'Pular o que já estudei')+check('edp-review','rev',S.cfg.rev,'Só os marcados para revisar')+check('edp-sound','som',S.cfg.som,'Ativar som')+'</div>'+
      '<p class="edp-note">Marque “Revisar depois” no assunto escolhido. Para incluir assuntos já estudados na revisão, desative “Pular o que já estudei”.</p></div></details>'+
      '<div class="edp-picker" aria-busy="'+wheel.spinning+'"><div class="edp-wheel"><div class="edp-wheel-figure"><canvas width="760" height="760" role="img" aria-label="Roleta das áreas de conhecimento"></canvas><span class="edp-arrow" aria-hidden="true"></span></div>'+
      btn('sortear',wheel.spinning?'Girando…':it?'Escolher outro assunto':'Girar a roleta','edp-btn-primary','edp-draw')+
      '<p class="edp-note">'+available.length+' assuntos disponíveis nos filtros.<br>Áreas com opções têm a mesma chance.<br>Sem repetir os já sorteados.</p>'+
      (!available.length?'<p class="edp-note"><strong>Nenhuma opção agora.</strong> Ajuste os filtros'+(S.hist.length?' ou reinicie o histórico abaixo.':'.')+'</p>':'')+
      '</div><div class="edp-result">';
    if (it) {
      html+='<article class="edp-subject" style="--subject:'+it.a.cor+';--subject-ink:'+it.a.ink+'"><span class="edp-subject-tag">'+esc(it.a.nome+(it.t.g?' · '+it.t.g:''))+'</span><h3 id="edp-assunto" tabindex="-1">'+esc(it.txt)+'</h3><p class="edp-topic">'+esc(it.t.t)+'</p>'+(done(it.id)?'<p class="edp-topic" style="margin-top:12px">Você já marcou este assunto como estudado.</p>':'')+'</article>'+
        '<div class="edp-add"><div><label class="edp-label" for="edp-add-day">Encaixar em qual dia?</label><select id="edp-add-day" data-roleta-change="add-day"'+(!days.length?' disabled':'')+'>'+selectOptions(days.map(d=>[d,DIAS[d]]),addDay)+'</select></div>'+btn('adicionar',planIds().includes(it.id)?'Já está na semana':'Adicionar à semana','edp-btn-blue','edp-add')+'</div>'+
        '<div class="edp-actions">'+btn('explicar','Explicação Curta','', 'edp-explain')+'<a class="edp-btn" href="#'+esc(it.id)+'">Ver na lista</a>'+btn('feito',done(it.id)?'Desmarcar estudado':'Marcar como estudado','', 'edp-mark')+'</div><div class="edp-checks">'+check('edp-flag','flag',!!C.flag[it.id],'Revisar depois')+'<a class="edp-plan-link" href="'+esc(PLAN)+'">Abrir meu cronograma</a></div>';
    } else {
      html+='<article class="edp-subject edp-subject-empty"><h3 id="edp-assunto" tabindex="-1">Uma escolha pequena.<br>Um passo de cada vez.</h3><p class="edp-topic">Seu assunto aparece aqui. Depois, estude agora ou encaixe na semana.</p></article>';
    }
    html+='</div></div>';
    if (S.hist.length) html+='<details id="edp-history"><summary>Assuntos já sorteados ('+S.hist.length+')</summary><div class="edp-detail-body"><ul class="edp-list">'+S.hist.slice(0,40).map(id=>'<li>'+btn('retomar',esc(byId[id].a.nome+' · '+byId[id].txt),'edp-history-btn','edp-hist-'+id,id)+'</li>').join('')+'</ul><p class="edp-note">Mostrando até 40 assuntos. Reiniciar o histórico não apaga seu plano nem o progresso.</p><div class="edp-actions">'+btn('historico','Reiniciar só o histórico','edp-btn-small','edp-clear-history')+'</div></div></details>';
    return html+'</section>';
  }

    function render() {
      const focused=root.contains(document.activeElement)?document.activeElement.id:'';
      const opened=[...root.querySelectorAll('details[open][id]')].map(el=>el.id);
      // O canvas de efeitos é um filho separado: atualize só o conteúdo da ferramenta.
      let body=root.querySelector('.edp-roleta-body');
      if (!body) { body=document.createElement('div'); body.className='edp-roleta-body'; root.appendChild(body); }
      body.innerHTML=choosePanel();
      const panel=body.querySelector('#roleta');
      const status=document.createElement('p'); status.className='edp-status'; status.id='edp-status';
      status.setAttribute('role','status');status.setAttribute('aria-live','polite');status.hidden=!message;status.textContent=message;panel.appendChild(status);
      opened.forEach(id=>{const el=root.querySelector('#'+id);if(el)el.open=true;});
      if (wheel.spinning) {
        root.querySelectorAll('[data-roleta-action]').forEach(el=>{if(spinActions.has(el.dataset.roletaAction))el.disabled=true;});
        root.querySelectorAll('[data-roleta-change]').forEach(el=>{if(el.dataset.roletaChange!=='som')el.disabled=true;});
      }
      if (locked[KS] || locked[KC]) root.querySelector('#edp-draw').disabled=true;
      const add=root.querySelector('button#edp-add');
      if(add)add.disabled=wheel.spinning||!daysAvailable().length||planIds().includes(S.cur)||locked[KS];
      if (focused) { const el=root.querySelector('#'+focused);if(el)el.focus({preventScroll:true}); }
      paintWheel();
    }
    function toggle(values,value,checked) { return checked?[...new Set([...values,value])]:values.filter(v=>v!==value); }
    root.addEventListener('change',event=>{
      const el=event.target,a=el.dataset.roletaChange;
      if(!a || (wheel.spinning && a!=='som'))return;
      if(a==='add-day'){addDay=Number(el.value);return;}
      if(!fresh())return;
      if(a==='flag'){H.mark(S.cur,'flag',el.checked);return;}
      if(a==='area')S.cfg.areas=toggle(S.cfg.areas,el.value,el.checked);
      else if(a==='disc')S.cfg.disc=el.value;
      else if(['pular','rev','som'].includes(a))S.cfg[a]=el.checked;
      else return;
      if(a==='som' && el.checked)wheelEffect('unlock',true);
      if(!save()){notify('Não foi possível salvar o ajuste; confira o aviso.');return;}
      if(a==='som' && wheel.spinning)return;
      message='';render();
    });
    root.addEventListener('click',event=>{
      const el=event.target.closest('[data-roleta-action]');if(!el||!root.contains(el)||el.disabled)return;
      const a=el.dataset.roletaAction,id=el.dataset.value;
      if(wheel.spinning && spinActions.has(a))return;
      if(a==='sortear'){spinSubject();return;}
      if(a==='explicar'){H.explain(S.cur,el);return;}
      if(!fresh())return;
      if(a==='feito' && S.cur){H.mark(S.cur,'done',!done(S.cur));return;}
      if(a==='adicionar' && S.cur){UI.day[S.cur]=addDay;H.add(S.cur);return;}
      if(a==='retomar'){if(select(id,false)){message='Assunto retomado.';render();focusSection('edp-assunto');}return;}
      if(a==='historico'){
        if(!window.confirm('Reiniciar só o histórico de sorteios? Seu cronograma e o progresso de estudado serão mantidos.'))return;
        if(!fresh())return;S.hist=[];
        if(save())notify('Histórico reiniciado. O assunto atual, o cronograma e o progresso foram mantidos.');
      }
    });
    let resizeFrame=0;
    window.addEventListener('resize',()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>{if(root.isConnected)paintWheel();});});
    window.addEventListener('pagehide',()=>{cancelSpin();cancelAnimationFrame(resizeFrame);wheelEffect('cleanup');if(root.isConnected){message='';render();}});
    if(document.fonts)document.fonts.ready.then(paintWheel);
    return {render,cancel:()=>{cancelSpin();message='';wheelEffect('cleanup');}};
  }

  const roulette = createRoulette({
    mark, add:addToPlan, explain:openExplanation, feedback:notify, render,
    reload:()=>{if(!locked[KS])S=normalizePlan(read(KS));if(!locked[KC])C=normalizeChecklist(read(KC));}
  }, root);

  const footer = root.querySelector('.eda-footer');
  if (root.dataset.matriz) footer.insertAdjacentHTML('afterbegin', '<p>Fonte: Matriz de Referência do Enem, do Inep (<a href="' + esc(root.dataset.matriz) + '" target="_blank" rel="noopener">baixar o PDF</a>).</p>');
  footer.insertAdjacentHTML('beforeend', '<p>Limpar os dados do navegador pode apagar seu progresso.</p>');
  const clearButton = root.querySelector('[data-action="clear-progress"]');
  if (clearButton) footer.appendChild(clearButton);

  root.addEventListener('input', (event) => {
    if (event.target.id !== 'eda-search') return;
    UI.q = event.target.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(renderResults, 120);
  });

  root.addEventListener('change', (event) => {
    const element = event.target;
    const kind = element.dataset.change;
    if (!kind) return;
    if (kind === 'done') { mark(element.value, 'done', element.checked); return; }
    if (kind === 'day') { UI.day[element.dataset.subject] = Number(element.value); return; }
    if (kind === 'discipline') {
      UI.discipline = element.value;
      if (UI.discipline) UI.area = 'natureza';
      render();
    }
  });

  root.addEventListener('click', (event) => {
    const areaButton = event.target.closest('[data-filter-area]');
    if (areaButton && root.contains(areaButton)) {
      UI.area = areaButton.dataset.filterArea;
      if (UI.area !== 'all' && UI.area !== 'natureza') { UI.discipline = ''; root.querySelector('#eda-discipline').value = ''; }
      render();
      return;
    }
    const statusButton = event.target.closest('[data-filter-status]');
    if (statusButton && root.contains(statusButton)) { UI.status = statusButton.dataset.filterStatus; render(); return; }
    const actionButton = event.target.closest('[data-action]');
    if (actionButton && root.contains(actionButton)) {
      const action = actionButton.dataset.action;
      const id = actionButton.dataset.value;
      const item = byId[id];
      if (action === 'toggle-actions') {
        const menu = root.querySelector('#eda-actions-' + id);
        const open = menu && menu.hidden;
        if (open) UI.openedActions.add(id); else UI.openedActions.delete(id);
        if (menu) menu.hidden = !open;
        actionButton.setAttribute('aria-expanded', String(!!open));
        return;
      }
      if (action === 'reset') { reset(); return; }
      if (action === 'more') return;
      if (action === 'clear-progress') { clearProgress(); return; }
      if (action === 'print-area') { event.preventDefault(); printArea(actionButton.dataset.printArea); return; }
      if (!item) return;
      if (action === 'review') { mark(id, 'flag', !review(id)); return; }
      if (action === 'add') { addToPlan(id); return; }
      if (action === 'ai') { openPrompt(item, actionButton); return; }
      if (action === 'postit' || action === 'resumo') { openMedia(action, item); return; }
      if (action === 'explain') { openExplanation(id, actionButton); return; }
    }
    const modalAction = event.target.closest('[data-modal-action]');
    if (modalAction && root.contains(modalAction)) {
      const modal = modalAction.closest('.eda-modal');
      if (modalAction.dataset.modalAction === 'copy-prompt') {
        copyWithFallback(root.querySelector('#eda-prompt-text').value, 'Copiar prompt');
        return;
      }
      const id = modal.dataset.subject || modal.querySelector('[data-modal-subject]')?.value;
      const item = byId[id];
      if (!item) return;
      if (modalAction.dataset.modalAction === 'media-card') {
        root.dispatchEvent(new CustomEvent('eda-media-open', { detail: { kind: 'card', item: mediaItem(item), copy: (text) => copyMediaText(text || item.explanation), notify } }));
        notify('Abrindo o gerador de card.');
        return;
      }
      if (modalAction.dataset.modalAction === 'add-explanation') {
        UI.day[id] = Number(root.querySelector('#eda-explain-day').value);
        addToPlan(id);
        modalAction.disabled = planIds().includes(id);
        modalAction.textContent = modalAction.disabled ? 'Já está no meu plano' : 'Adicionar à semana';
        return;
      }
    }
    if (event.target.closest('[data-modal-close]')) closeModals(event.target.closest('.eda-modal'));
    else if (event.target.classList.contains('eda-modal')) closeModals(event.target);
  });

  root.addEventListener('toggle', (event) => {
    const element = event.target;
    if (!element.dataset) return;
    if (element.dataset.areaKey) {
      if (element.dataset.autoExpanded === 'true') return;
      if (element.open) UI.openedAreas.add(element.dataset.areaKey); else UI.openedAreas.delete(element.dataset.areaKey);
    }
    if (element.dataset.topicKey) {
      if (element.dataset.autoExpanded === 'true') return;
      if (element.open) UI.openedTopics.add(element.dataset.topicKey); else UI.openedTopics.delete(element.dataset.topicKey);
    }
  }, true);

  document.addEventListener('keydown', (event) => {
    if (root.querySelector('.eam-modal')) return;
    const modals = visibleModals();
    const modal = modals[modals.length - 1];
    if (!modal) return;
    if (event.key === 'Escape') { event.preventDefault(); closeModals(modal); return; }
    if (event.key !== 'Tab') return;
    const focusable = Array.from(modal.querySelectorAll('button:not([disabled]),[href],input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea,[tabindex]:not([tabindex="-1"])')).filter((node) => node.getClientRects().length);
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (!first) { event.preventDefault(); return; }
    if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
  });
  window.addEventListener('storage', (event) => {
    if (event.key === KS || event.key === KC || event.key === null) {
      roulette.cancel();
      if ((event.key === KS || event.key === null) && !locked[KS]) S = normalizePlan(read(KS));
      if ((event.key === KC || event.key === null) && !locked[KC]) C = normalizeChecklist(read(KC));
      render(); notify('Seu plano e progresso foram atualizados a partir de outra aba.');
    }
  });
  window.addEventListener('pageshow', (event) => { if (event.persisted) { roulette.cancel(); if (!locked[KS]) S = normalizePlan(read(KS)); if (!locked[KC]) C = normalizeChecklist(read(KC)); render(); } });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      roulette.cancel();
      if (!locked[KS]) S = normalizePlan(read(KS));
      if (!locked[KC]) C = normalizeChecklist(read(KC));
      render();
    }
  });
  window.addEventListener('hashchange', () => { applyHash(); render(); });

  applyHash();
  render();
})();

(function (window, document) {
  'use strict';

  var root = document.getElementById('eda-roleta-mount');
  if (!root) return;

  var audioContext = null;
  var activeCanvas = null;
  var activeContext = null;
  var rafId = null;
  var disposed = false;
  var observer = null;

  function resumeAudio(ac) {
    if (!ac || ac.state !== 'suspended' || typeof ac.resume !== 'function') return;
    try {
      var resumed = ac.resume();
      if (resumed && typeof resumed.catch === 'function') resumed.catch(function () {});
    } catch (e) {}
  }

  function getAudioContext() {
    if (audioContext) {
      if (audioContext.state === 'closed') return null;
      resumeAudio(audioContext);
      return audioContext;
    }

    var AudioContextCtor = window.AudioContext || window.webkitAudioContext;
    if (typeof AudioContextCtor !== 'function') return null;

    try {
      audioContext = new AudioContextCtor();
    } catch (e) {
      audioContext = null;
      return null;
    }

    resumeAudio(audioContext);
    return audioContext;
  }

  function bip(f, d, tipo, vol, quando) {
    var ac = getAudioContext();
    if (!ac) return;

    try {
      var t = ac.currentTime + (quando || 0);
      var oscillator = ac.createOscillator();
      var gain = ac.createGain();
      oscillator.type = tipo || 'square';
      oscillator.frequency.value = f;
      gain.gain.setValueAtTime(vol || 0.05, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + d);
      oscillator.connect(gain);
      gain.connect(ac.destination);
      oscillator.start(t);
      oscillator.stop(t + d + 0.02);
    } catch (e) {}
  }

  function tick(enabled) {
    if (disposed || !enabled) return;
    bip(1400, 0.03, 'square', 0.03);
  }

  function win(enabled) {
    if (disposed || !enabled) return;
    [523, 659, 784, 1047].forEach(function (f, i) {
      bip(f, 0.22, 'triangle', 0.08, i * 0.09);
    });
  }

  function unlock(enabled) {
    if (disposed || !enabled) return;
    getAudioContext();
  }

  function now() {
    if (window.performance && typeof window.performance.now === 'function') {
      return window.performance.now();
    }
    return Date.now();
  }

  function requestFrame(callback) {
    if (typeof window.requestAnimationFrame === 'function') {
      return window.requestAnimationFrame(callback);
    }
    return window.setTimeout(function () { callback(now()); }, 1000 / 60);
  }

  function cancelFrame(id) {
    if (typeof window.cancelAnimationFrame === 'function') {
      window.cancelAnimationFrame(id);
    } else {
      window.clearTimeout(id);
    }
  }

  function removeCanvas() {
    if (!activeCanvas) return;
    try {
      if (activeCanvas.parentNode) activeCanvas.parentNode.removeChild(activeCanvas);
    } catch (e) {}
    activeCanvas = null;
    activeContext = null;
  }

  function cleanup() {
    if (rafId !== null) {
      cancelFrame(rafId);
      rafId = null;
    }
    removeCanvas();
  }

  function isRootConnected() {
    if (typeof root.isConnected === 'boolean') return root.isConnected;
    if (document.documentElement && typeof document.documentElement.contains === 'function') {
      return document.documentElement.contains(root);
    }
    return !!root.parentNode;
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    cleanup();
    if (observer) {
      try { observer.disconnect(); } catch (e) {}
      observer = null;
    }
    if (typeof window.removeEventListener === 'function') {
      window.removeEventListener('pagehide', onPageHide, false);
    }
  }

  function onPageHide() {
    cleanup(); // Retorno pelo cache de navegação mantém a API disponível.
  }

  function reducedMotion() {
    try {
      return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch (e) {
      return false;
    }
  }

  function pick(colors) {
    return colors.length ? colors[Math.floor(Math.random() * colors.length)] : undefined;
  }

  function confetti(colors) {
    cleanup();
    if (disposed || reducedMotion()) return;

    var canvas;
    try {
      canvas = document.createElement('canvas');
      canvas.className = 'edp-confete';
      canvas.setAttribute('aria-hidden', 'true');
      root.appendChild(canvas);
    } catch (e) {
      return;
    }

    activeCanvas = canvas;

    var width = canvas.width = window.innerWidth;
    var height = canvas.height = window.innerHeight;
    var context;
    try {
      context = canvas.getContext('2d');
    } catch (e) {
      context = null;
    }

    if (!context) {
      cleanup();
      return;
    }
    activeContext = context;

    var palette = colors && typeof colors.length === 'number' ? colors : [];
    var particles = [];
    for (var i = 0; i < 120; i++) {
      particles.push({
        x: width / 2 + (Math.random() - 0.5) * width * 0.3,
        y: height * 0.35,
        vx: (Math.random() - 0.5) * 14,
        vy: -Math.random() * 14 - 4,
        r: Math.random() * 6 + 4,
        c: pick(palette),
        a: Math.random() * 6,
        va: (Math.random() - 0.5) * 0.4
      });
    }

    var canvasStart = now();
    function frame(timestamp) {
      if (disposed || canvas !== activeCanvas || context !== activeContext) return;
      if (!isRootConnected()) {
        dispose();
        return;
      }

      context.clearRect(0, 0, width, height);
      particles.forEach(function (particle) {
        particle.vy += 0.45;
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.a += particle.va;
        context.save();
        context.translate(particle.x, particle.y);
        context.rotate(particle.a);
        context.fillStyle = particle.c;
        context.fillRect(-particle.r, -particle.r / 2, particle.r * 2, particle.r);
        context.restore();
      });

      if (timestamp - canvasStart < 1800) {
        rafId = requestFrame(frame);
      } else {
        cleanup();
      }
    }

    frame(canvasStart);
  }

  if (typeof window.addEventListener === 'function') {
    window.addEventListener('pagehide', onPageHide, false);
  }

  if (typeof window.MutationObserver === 'function') {
    try {
      observer = new window.MutationObserver(function () {
        if (!isRootConnected()) dispose();
      });
      observer.observe(document, { childList: true, subtree: true });
    } catch (e) {
      observer = null;
    }
  }

  root._edpRoletaFx = {
    unlock: unlock,
    tick: tick,
    win: win,
    confetti: confetti,
    cleanup: cleanup
  };
}(window, document));

;
/* Assuntos do Enem — mídias locais: Card, Post-it Resumo e Explicação Curta. */
(function () {
  'use strict';

  var root = document.getElementById('ed-assuntos-v1');
  if (!root || root.getAttribute('data-opcoes-initialized') === 'true') return;
  root.setAttribute('data-opcoes-initialized', 'true');

  var INK = '#0D1B36';
  var CREME = '#FFF8EC';
  var TOTAL = 379;
  var BASE = 'https://enemdinamico.com.br/wp-content/uploads/2026/11/';
  var AREA_DEFAULTS = {
    l: { k: 'linguagens', l: 'l', nome: 'Linguagens', titulo: 'LINGUAGENS, CÓDIGOS', cor: '#00B5DB', ink: INK },
    h: { k: 'humanas', l: 'h', nome: 'Humanas', titulo: 'CIÊNCIAS HUMANAS', cor: '#FFD000', ink: INK },
    n: { k: 'natureza', l: 'n', nome: 'Natureza', titulo: 'CIÊNCIAS DA NATUREZA', cor: '#08783D', ink: '#FFFFFF' },
    m: { k: 'matematica', l: 'm', nome: 'Matemática', titulo: 'MATEMÁTICA', cor: '#D41E37', ink: '#FFFFFF' }
  };
  var AREA_BY_KEY = {
    linguagens: AREA_DEFAULTS.l,
    humanas: AREA_DEFAULTS.h,
    natureza: AREA_DEFAULTS.n,
    matematica: AREA_DEFAULTS.m
  };
  var cardFormats = Object.create(null);
  var active = null;

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function areaOf(item) {
    var old = item && (item.area || item.a) || {};
    var code = old.l || (old.k && AREA_BY_KEY[old.k] ? old.k.charAt(0) : '') || '';
    if (old.k && AREA_BY_KEY[old.k]) code = AREA_BY_KEY[old.k].l;
    if (!AREA_DEFAULTS[code]) code = 'l';
    var base = AREA_DEFAULTS[code];
    var out = {
      k: old.k || base.k,
      l: old.l || base.l,
      nome: old.nome || base.nome,
      titulo: old.titulo || base.titulo,
      cor: old.cor || base.cor,
      ink: old.ink || base.ink
    };
    return out;
  }

  function numberValue(value, fallback) {
    var n = Number(value);
    return isFinite(n) && n > 0 ? Math.round(n) : fallback;
  }

  function indexValue(value, fallback) {
    var n = Number(value);
    return isFinite(n) && n >= 0 ? Math.floor(n) : fallback;
  }

  function normalizeItem(raw) {
    var item = raw || {};
    var oldTopic = item.t || {};
    var a = areaOf(item);
    var id = String(item.id || item.c || '');
    var idParts = id.split('-'), legacyIndex = idParts.length > 1 ? indexValue(idParts[idParts.length - 1], 0) : 0;
    var number = numberValue(item.number !== undefined ? item.number : item.n, numberValue(oldTopic.n, 1));
    var index = indexValue(item.index, legacyIndex);
    var topicCount = numberValue(item.topicCount, 0);
    if (!topicCount && oldTopic.s && oldTopic.s.length) topicCount = oldTopic.s.length;
    if (!topicCount) topicCount = 1;
    if (item.index === undefined && item.ti !== undefined) index = indexValue(item.si, 0);
    var oldSubject = oldTopic.s && oldTopic.s.length ? oldTopic.s[index] : '';
    return {
      id: id,
      area: a,
      discipline: String(item.discipline !== undefined ? item.discipline : (item.g !== undefined ? item.g : (oldTopic.g || ''))),
      topic: String(item.topic !== undefined ? item.topic : (oldTopic.t || '')),
      txt: String(item.txt !== undefined ? item.txt : (item.subject !== undefined ? item.subject : oldSubject)),
      explanation: String(item.explanation !== undefined ? item.explanation : (item.e || oldTopic.e || '')),
      number: number,
      topicCount: topicCount,
      index: index,
      raw: item
    };
  }

  function notify(state, message) {
    if (!state) return;
    if (typeof state.detail.notify === 'function') {
      try { state.detail.notify(String(message)); return; } catch (ignore) {}
    }
    var target = root.querySelector('#eda-status');
    if (target) {
      target.textContent = String(message);
      target.hidden = false;
      clearTimeout(state.notifyTimer);
      state.notifyTimer = setTimeout(function () { target.hidden = true; }, 5000);
    }
  }

  function waitFonts(fonts) {
    if (!document.fonts || typeof document.fonts.load !== 'function') return Promise.resolve();
    return Promise.all(fonts.map(function (font) {
      try { return document.fonts.load(font); } catch (ignore) { return Promise.resolve(); }
    })).catch(function () {});
  }

  function canvasBlob(canvas) {
    return new Promise(function (resolve, reject) {
      try {
        canvas.toBlob(function (blob) {
          if (blob) resolve(blob); else reject(new Error('Não foi possível criar o PNG.'));
        }, 'image/png');
      } catch (error) { reject(error); }
    });
  }

  function rounded(c, x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function wrap(c, text, max) {
    var output = [];
    String(text === undefined || text === null ? '' : text).split('\n').forEach(function (paragraph) {
      var words = paragraph.split(/\s+/).filter(Boolean);
      if (!words.length) { output.push(''); return; }
      var pieces = [];
      words.forEach(function (word) {
        if (c.measureText(word).width <= max) { pieces.push(word); return; }
        var part = '';
        for (var i = 0; i < word.length; i += 1) {
          var candidate = part + word.charAt(i);
          if (part && c.measureText(candidate).width > max) { pieces.push(part); part = word.charAt(i); }
          else part = candidate;
        }
        if (part) pieces.push(part);
      });
      var current = '';
      pieces.forEach(function (piece) {
        var candidate = current ? current + ' ' + piece : piece;
        if (current && c.measureText(candidate).width > max) { output.push(current); current = piece; }
        else current = candidate;
      });
      if (current) output.push(current);
    });
    return output.length ? output : [''];
  }

  function fit(c, text, weight, initial, minimum, maxWidth, height, lineHeight, family) {
    family = family || 'Montserrat, sans-serif';
    for (var size = initial; size >= minimum; size -= 2) {
      c.font = weight + ' ' + size + 'px ' + family;
      var lines = wrap(c, text, maxWidth);
      if (!height || lines.length * size * lineHeight <= height) return { size: size, lines: lines };
    }
    c.font = weight + ' ' + minimum + 'px ' + family;
    return { size: minimum, lines: wrap(c, text, maxWidth) };
  }

  function fitOne(c, text, weight, initial, minimum, maxWidth, family) {
    family = family || 'Montserrat, sans-serif';
    for (var size = initial; size >= minimum; size -= 2) {
      c.font = weight + ' ' + size + 'px ' + family;
      if (c.measureText(text).width <= maxWidth) return size;
    }
    c.font = weight + ' ' + minimum + 'px ' + family;
    return minimum;
  }

  function writeLines(c, result, x, y, lineHeight) {
    result.lines.forEach(function (line, i) { c.fillText(line, x, y + i * result.size * lineHeight); });
    return y + result.lines.length * result.size * lineHeight;
  }

  function centerLines(c, result, cx, cy, lineHeight) {
    var height = result.lines.length * result.size * lineHeight;
    var first = cy - height / 2 + result.size * lineHeight / 2;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    result.lines.forEach(function (line, i) { c.fillText(line, cx, first + i * result.size * lineHeight); });
  }

  function pill(c, text, x, y, right) {
    c.font = '800 30px Montserrat, sans-serif';
    var width = c.measureText(text).width + 56;
    var height = 64;
    var px = right ? x - width : x;
    rounded(c, px, y, width, height, 32);
    c.fillStyle = '#FFFFFF'; c.fill();
    c.lineWidth = 6; c.strokeStyle = INK; c.stroke();
    c.fillStyle = INK; c.textBaseline = 'middle'; c.textAlign = 'left';
    c.fillText(text, px + 28, y + height / 2 + 1);
    return height;
  }

  function drawPostit(item) {
    var W = 1080, H = 1350, a = item.area;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d');
    c.fillStyle = CREME; c.fillRect(0, 0, W, H);
    var x = 56, y = 56, w = W - 136, h = H - 136, pad = 72;
    rounded(c, x + 24, y + 24, w, h, 64); c.fillStyle = INK; c.fill();
    rounded(c, x, y, w, h, 64); c.fillStyle = a.cor; c.fill(); c.lineWidth = 10; c.strokeStyle = INK; c.stroke();
    var X = x + pad, maxWidth = w - 2 * pad, Y = y + pad;
    var ph = pill(c, (a.nome + (item.discipline ? ' · ' + item.discipline : '')).toUpperCase(), X, Y, false);
    var reference = String(item.number) + '/' + String(TOTAL);
    pill(c, reference, x + w - pad, Y, true);
    c.textBaseline = 'top'; c.textAlign = 'left'; c.fillStyle = a.ink;
    Y += ph + 46;
    Y = writeLines(c, fit(c, a.titulo.toUpperCase(), '400', 96, 46, maxWidth, 220, 1.06, 'Anton, Impact, sans-serif'), X, Y, 1.06);
    Y += 30;
    Y = writeLines(c, fit(c, item.topic, '700', 40, 24, maxWidth, 220, 1.3, 'Montserrat, sans-serif'), X, Y, 1.3);
    Y += 40;
    c.globalAlpha = 0.35; c.fillRect(X, Y - 22, 120, 6); c.globalAlpha = 1;
    Y += 14;
    var fy = y + h - pad - 52;
    writeLines(c, fit(c, item.txt, '500', 64, 16, maxWidth, fy - 40 - Y, 1.36, 'Montserrat, sans-serif'), X, Y, 1.36);
    c.globalAlpha = 0.4; c.fillRect(X, fy, maxWidth, 3); c.globalAlpha = 1;
    c.textBaseline = 'middle'; c.font = '700 30px Montserrat, sans-serif'; c.fillStyle = a.ink; c.textAlign = 'left';
    c.fillText('enemdinamico.com.br', X, fy + 46);
    c.save(); c.translate(X + maxWidth - 30, fy + 22);
    c.beginPath(); c.moveTo(20, 0); c.lineTo(2, 28); c.lineTo(14, 28); c.lineTo(10, 50); c.lineTo(30, 18); c.lineTo(18, 18); c.closePath(); c.fill(); c.restore();
    return cv;
  }






  function drawCard(item, format) {
    var story = format === 'story', W = 1080, H = story ? 1920 : 1680;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d'), T = INK, a = item.area, P = 66;
    c.fillStyle = a.cor;
    if (story) c.fillRect(0, 0, W, H); else { rounded(c, 0, 0, W, H, 64); c.fill(); }
    c.textBaseline = 'alphabetic'; c.textAlign = 'center';
    var yTitle = story ? 230 : 190, titleSize = fitOne(c, a.titulo, '800', 66, 36, W - 2 * 90, 'Montserrat, sans-serif');
    c.font = '800 ' + titleSize + 'px Montserrat, sans-serif'; c.fillStyle = item.area.l === 'h' ? T : '#FFFFFF'; c.fillText(a.titulo, W / 2, yTitle);
    c.textAlign = 'left';
    var boxMax = W - 2 * 130, subject = fit(c, item.txt, '800', 46, 20, boxMax - 56, 3 * 46 * 1.2, 1.2, 'Montserrat, sans-serif');
    c.font = '800 ' + subject.size + 'px Montserrat, sans-serif';
    var subjectWidth = 0;
    subject.lines.forEach(function (line) { subjectWidth = Math.max(subjectWidth, c.measureText(line).width); });
    var boxWidth = Math.min(boxMax, subjectWidth + 56), boxHeight = subject.lines.length * subject.size * 1.2 + 36;
    var boxX = (W - boxWidth) / 2, boxY = yTitle + 34;
    c.fillStyle = '#FFFFFF'; rounded(c, boxX, boxY, boxWidth, boxHeight, 22); c.fill();
    c.fillStyle = T; var yy = boxY + 18;
    subject.lines.forEach(function (line) { c.fillText(line, boxX + 28, yy + subject.size * 0.92); yy += subject.size * 1.2; });
    c.font = '400 34px Anton, Impact, sans-serif'; var reference = item.number + '/' + TOTAL, refWidth = c.measureText(reference).width + 36, refHeight = 52;
    var refX = W - P - refWidth, refY = boxY + boxHeight + 26;
    c.fillStyle = '#FFFFFF'; rounded(c, refX, refY, refWidth, refHeight, 14); c.fill();
    c.fillStyle = '#5A6478'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(reference, refX + refWidth / 2, refY + refHeight / 2 + 2);
    c.textBaseline = 'alphabetic'; c.textAlign = 'left';
    var panelY = refY + refHeight + 22, panelBottom = H - (story ? 230 : 170), panelHeight = panelBottom - panelY, panelPad = 56;
    c.fillStyle = '#FFFFFF'; rounded(c, P, panelY, W - 2 * P, panelHeight, 34); c.fill();
    var textWidth = W - 2 * P - 2 * panelPad;
    var explanation = fit(c, item.explanation, '600', story ? 50 : 46, 14, textWidth, panelHeight - 2 * panelPad - 70, 1.42, 'Montserrat, sans-serif');
    var blockHeight = explanation.lines.length * explanation.size * 1.42 + 70;
    var textY = panelY + panelPad + Math.max(0, (panelHeight - 2 * panelPad - blockHeight) / 2);
    c.fillStyle = '#1F2A44'; c.font = '600 ' + explanation.size + 'px Montserrat, sans-serif';
    explanation.lines.forEach(function (line) { c.fillText(line, P + panelPad, textY + explanation.size * 0.95); textY += explanation.size * 1.42; });
    c.fillStyle = '#5A6478'; c.font = 'italic 600 30px Montserrat, sans-serif'; c.fillText('— Gerado por IA', P + panelPad, textY + 50);
    c.fillStyle = item.area.l === 'h' ? T : '#FFFFFF'; c.font = '800 64px Montserrat, sans-serif';
    var site = 'Enem Dinâmico', siteWidth = c.measureText(site).width;
    c.font = '700 30px Montserrat, sans-serif'; var suffix = '.com.br', suffixWidth = c.measureText(suffix).width, footX = (W - siteWidth - suffixWidth - 4) / 2, footY = H - (story ? 120 : 62);
    c.font = '800 64px Montserrat, sans-serif'; c.fillText(site, footX, footY);
    c.font = '700 30px Montserrat, sans-serif'; c.fillText(suffix, footX + siteWidth + 4, footY - 6);
    return cv;
  }

  function captureInvoker(detail, item, event) {
    var candidate = detail && (detail.invoker || detail.button || detail.trigger);
    if (!candidate && event && event.target && event.target !== root && root.contains(event.target)) candidate = event.target;
    if (!candidate && document.activeElement && root.contains(document.activeElement)) candidate = document.activeElement;
    var id = candidate && candidate.id ? candidate.id : '';
    return { node: candidate && candidate.nodeType === 1 ? candidate : null, id: id, itemId: item.id };
  }

  function findFocusable(container) {
    var nodes = container.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
    return Array.prototype.filter.call(nodes, function (node) {
      return !!(node.offsetWidth || node.offsetHeight || node.getClientRects().length);
    });
  }

  function focusFirst(state) {
    if (!state || active !== state) return;
    var first = state.box.querySelector('.eam-x') || findFocusable(state.box)[0];
    if (first && first.focus) setTimeout(function () { if (active === state) first.focus({ preventScroll: true }); }, 0);
  }

  function findInvoker(state) {
    if (state.invoker && state.invoker.isConnected && root.contains(state.invoker)) return state.invoker;
    if (state.invokerId) {
      var byId = document.getElementById(state.invokerId);
      if (byId && root.contains(byId)) return byId;
    }
    var buttons = root.querySelectorAll('[data-media-postit],[data-media-quadrinho],[data-media-card],[data-action=postit],[data-action=quadrinho]');
    for (var i = 0; i < buttons.length; i += 1) {
      var button = buttons[i], key = button.getAttribute('data-media-id') || button.getAttribute('data-item') || button.getAttribute('data-subject') || button.getAttribute('data-value');
      if (key === state.item.id || key === state.item.raw.c) return button;
    }
    return root.querySelector('#eda-results-title') || root.querySelector('button, input, select, textarea, a');
  }

  function focusReturn(state) {
    var target = findInvoker(state);
    if (target && target.focus) setTimeout(function () { try { target.focus({ preventScroll: true }); } catch (ignore) { target.focus(); } }, 0);
  }

  function trapKey(event) {
    if (!active) return;
    if (event.key === 'Escape') { event.preventDefault(); closeActive(); return; }
    if (event.key !== 'Tab') return;
    var focusable = findFocusable(active.box);
    if (!focusable.length) { event.preventDefault(); return; }
    var first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || !active.box.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || !active.box.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
  }

  function beginModal(detail, item, event, cls, label) {
    closeActive();
    var modal = el('div', 'eam-modal ' + cls);
    modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.setAttribute('aria-label', label);
    var box = el('div', 'eam-box');
    var state = {
      detail: detail || {}, item: item, modal: modal, box: box, invoker: captureInvoker(detail || {}, item, event),
      invokerId: captureInvoker(detail || {}, item, event).id, closed: false, serial: 0, notifyTimer: null
    };
    state.invoker = state.invoker.node;
    modal.appendChild(box); root.appendChild(modal); active = state;
    modal.addEventListener('click', function (click) { if (click.target === modal) closeState(state); });
    document.addEventListener('keydown', trapKey);
    return state;
  }

  function closeState(state) {
    if (!state || state.closed) return;
    state.closed = true; state.serial += 1;
    if (state.timer) clearTimeout(state.timer);
    if (state.url) { try { URL.revokeObjectURL(state.url); } catch (ignore) {} state.url = null; }
    if (typeof state.cleanup === 'function') state.cleanup();
    if (state.modal && state.modal.parentNode) state.modal.parentNode.removeChild(state.modal);
    if (active === state) { active = null; document.removeEventListener('keydown', trapKey); focusReturn(state); }
  }

  function closeActive() { if (active) closeState(active); }

  function setImageError(state, message) {
    if (state.loading) state.loading.hidden = true;
    if (state.preview) state.preview.hidden = true;
    if (state.error) { state.error.textContent = message; state.error.hidden = false; }
    setReady(state, false);
  }

  function setReady(state, ready) {
    state.ready = !!ready;
    [state.download, state.share].forEach(function (button) { if (button) button.disabled = !ready; });
  }

  function setBusy(state, busy) {
    state.busy = !!busy;
    if (busy) setReady(state, false);
    else if (state.blob && !state.error) setReady(state, true);
  }

  function clearError(state) { if (state.error) state.error.hidden = true; }

  function revokeBlob(state) {
    if (state.url) { try { URL.revokeObjectURL(state.url); } catch (ignore) {} state.url = null; }
    state.blob = null;
  }

  function makeFile(blob, name) {
    try { return new File([blob], name, { type: 'image/png' }); } catch (ignore) { return null; }
  }

  function canShareFile(file) {
    if (!file || typeof navigator === 'undefined' || typeof navigator.canShare !== 'function' || typeof navigator.share !== 'function') return false;
    try { return navigator.canShare({ files: [file] }) === true; } catch (ignore) { return false; }
  }

  function shareFile(state, file, title) {
    if (!canShareFile(file)) return Promise.resolve(false);
    try {
      return Promise.resolve(navigator.share({ files: [file], title: title })).then(function () { return true; }).catch(function (error) {
        if (!error || error.name !== 'AbortError') notify(state, 'Não foi possível compartilhar agora. Você pode baixar a imagem.');
        return false;
      });
    } catch (error) {
      notify(state, 'Não foi possível compartilhar agora. Você pode baixar a imagem.');
      return Promise.resolve(false);
    }
  }

  function downloadBlob(state, name) {
    if (!state.blob || !state.url) { notify(state, 'A imagem ainda está sendo preparada. Aguarde um instante.'); return; }
    var link = document.createElement('a'); link.href = state.url; link.download = name; root.appendChild(link); link.click(); link.remove();
  }

  function fallbackCopy(state, text) {
    var old = state.modal.querySelector('.eam-copy-fallback');
    if (old) old.remove();
    var wrapNode = el('div', 'eam-copy-fallback');
    var label = el('label', '', 'Se a cópia não funcionar, selecione o pedido abaixo:');
    var area = el('textarea', 'eam-copy-text'); area.value = text; area.rows = 7; area.readOnly = true;
    wrapNode.appendChild(label); wrapNode.appendChild(area);
    state.box.insertBefore(wrapNode, state.box.querySelector('.eam-actions') || null);
    area.focus(); area.select();
    notify(state, 'Selecione e copie o pedido de feedback manualmente.');
  }

  function copyText(state, text) {
    var callback = state.detail && state.detail.copy;
    if (typeof callback !== 'function') { fallbackCopy(state, text); return; }
    try {
      var result = callback(text);
      if (result && typeof result.then === 'function') result.catch(function () { fallbackCopy(state, text); });
    } catch (error) { fallbackCopy(state, text); }
  }

  function caption(item) {
    return item.area.nome + ' · ' + item.txt + (item.topic ? ' · Tema: ' + item.topic : '');
  }

  function postitName(item) {
    return 'card-' + String(item.number) + '-' + String(TOTAL) + '.png';
  }
  function cardName(state) { return 'explicacao-curta-' + state.item.number + '-' + state.item.id + (state.format === 'story' ? '-story' : '') + '.png'; }

  function buildTop(state, title) {
    var top = el('div', 'eam-top');
    var heading = el('h2', 'eam-title', title);
    var close = el('button', 'eam-x', '✕'); close.type = 'button'; close.setAttribute('aria-label', 'Fechar'); close.setAttribute('data-media-close', 'true'); close.addEventListener('click', function () { closeState(state); });
    top.appendChild(heading); top.appendChild(close); state.close = close;
    return top;
  }

  function buildPostit(detail, item, event) {
    var state = beginModal(detail, item, event, 'eam-postit-modal', 'Card gerado');
    var top = buildTop(state, 'Card do assunto');
    var loading = el('p', 'eam-loading', 'Gerando a prévia…');
    var preview = el('img', 'eam-postit-preview'); preview.hidden = true; preview.alt = 'Card de ' + caption(item); state.preview = preview; state.loading = loading;
    var cap = el('p', 'eam-caption', caption(item));
    var error = el('p', 'eam-error'); error.hidden = true; state.error = error;
    var actions = el('div', 'eam-actions');
    var download = el('button', 'eam-btn eam-primary', 'Baixar imagem'); download.type = 'button'; download.setAttribute('data-media-download', 'postit'); state.download = download;
    download.addEventListener('click', function () { downloadBlob(state, postitName(item)); }); actions.appendChild(download);
    var probe = makeFile(new Blob(['probe'], { type: 'image/png' }), 'probe.png');
    if (canShareFile(probe)) {
      var share = el('button', 'eam-btn', 'Compartilhar'); share.type = 'button'; share.setAttribute('data-media-share', 'postit'); state.share = share;
      share.addEventListener('click', function () {
        var file = makeFile(state.blob, postitName(item));
        if (!canShareFile(file)) { downloadBlob(state, postitName(item)); return; }
        shareFile(state, file, 'Card do Enem').then(function (ok) { if (!ok && !state.closed) notify(state, 'Você também pode baixar a imagem.'); });
      }); actions.appendChild(share);
    }
    state.box.appendChild(top); state.box.appendChild(loading); state.box.appendChild(preview); state.box.appendChild(cap); state.box.appendChild(error); state.box.appendChild(actions);
    setReady(state, false);
    focusFirst(state);
    state.serial += 1;
    var token = state.serial;
    waitFonts(['400 96px Anton', '500 64px Montserrat', '700 40px Montserrat', '800 30px Montserrat']).then(function () {
      if (state.closed || active !== state || token !== state.serial) return;
      var canvas;
      try { canvas = drawPostit(item); } catch (errorDraw) { setImageError(state, 'Não foi possível desenhar o card.'); notify(state, 'Não foi possível gerar a imagem.'); return; }
      return canvasBlob(canvas).then(function (blob) {
        if (state.closed || active !== state || token !== state.serial) return;
        state.blob = blob; state.url = URL.createObjectURL(blob); preview.src = state.url; preview.hidden = false; loading.hidden = true; clearError(state); setReady(state, true);
      }).catch(function () { if (!state.closed && active === state) { setImageError(state, 'Não foi possível criar o PNG do card.'); notify(state, 'Não foi possível gerar a imagem.'); } });
    });
  }







  function buildCard(detail, item, event) {
    var state = beginModal(detail, item, event, 'eam-card-modal', 'Explicação Curta');
    state.format = cardFormats[item.id] || 'card';
    var top = buildTop(state, 'Explicação Curta do assunto');
    var formats = el('div', 'eam-formats'); formats.setAttribute('role', 'group'); formats.setAttribute('aria-label', 'Formato do card');
    [['card', 'Card'], ['story', 'Story 9:16']].forEach(function (option) {
      var button = el('button', 'eam-btn eam-format', option[1]); button.type = 'button'; button.setAttribute('data-media-format', option[0]); button.setAttribute('aria-pressed', String(state.format === option[0]));
      button.addEventListener('click', function () { state.format = option[0]; cardFormats[item.id] = state.format; formats.querySelectorAll('[data-media-format]').forEach(function (other) { other.setAttribute('aria-pressed', String(other === button)); }); renderCard(state); });
      formats.appendChild(button);
    });
    var loading = el('p', 'eam-loading', 'Gerando a prévia…'); state.loading = loading;
    var preview = el('img', 'eam-card-preview'); preview.alt = 'Card de apoio sobre ' + caption(item); preview.hidden = true; state.preview = preview;
    var cap = el('p', 'eam-caption', caption(item));
    var error = el('p', 'eam-error'); error.hidden = true; state.error = error;
    var actions = el('div', 'eam-actions');
    var download = el('button', 'eam-btn eam-primary', 'Baixar card de apoio'); download.type = 'button'; download.setAttribute('data-media-download', 'card'); state.download = download; download.addEventListener('click', function () { downloadBlob(state, cardName(state)); }); actions.appendChild(download);
    var probe = makeFile(new Blob(['probe'], { type: 'image/png' }), 'probe.png');
    if (canShareFile(probe)) {
      var share = el('button', 'eam-btn', 'Compartilhar'); share.type = 'button'; share.setAttribute('data-media-share', 'card'); state.share = share;
      share.addEventListener('click', function () { var file = makeFile(state.blob, cardName(state)); if (canShareFile(file)) shareFile(state, file, item.txt); }); actions.appendChild(share);
    }
    var help = el('p', 'eam-help', 'Este é um card de apoio para estudo. Baixe ou compartilhe a imagem quando estiver pronta.');
    state.box.appendChild(top); state.box.appendChild(formats); state.box.appendChild(loading); state.box.appendChild(preview); state.box.appendChild(cap); state.box.appendChild(error); state.box.appendChild(actions); state.box.appendChild(help);
    focusFirst(state); renderCard(state);
  }

  function renderCard(state) {
    if (state.closed) return;
    var token = ++state.serial; setBusy(state, true); clearError(state); state.preview.hidden = true; state.loading.hidden = false;
    waitFonts(['400 64px Anton', '800 52px Montserrat', '600 38px Montserrat', 'italic 600 28px Montserrat']).then(function () {
      if (state.closed || active !== state || token !== state.serial) return;
      var canvas;
      try { canvas = drawCard(state.item, state.format); } catch (errorDraw) { throw errorDraw; }
      return canvasBlob(canvas);
    }).then(function (blob) {
      if (!blob || state.closed || active !== state || token !== state.serial) return;
      state.blob = blob; if (state.url) URL.revokeObjectURL(state.url); state.url = URL.createObjectURL(blob);
      state.preview.src = state.url; state.preview.style.aspectRatio = state.format === 'story' ? '9/16' : '9/14'; state.preview.hidden = false; state.loading.hidden = true; clearError(state); setReady(state, true);
    }).catch(function () { if (!state.closed && active === state) { setImageError(state, 'Não foi possível criar o PNG do card de apoio.'); notify(state, 'Não foi possível gerar o card.'); } });
  }

  function resumoName(item) {
    var src = String(item.raw && item.raw.resumo || '');
    var ext = (src.split('?')[0].match(/\.(png|jpe?g|webp)$/i) || ['', 'png'])[1].toLowerCase();
    return 'post-it-resumo-' + item.area.k + '-' + item.number + '.' + ext;
  }

  function buildResumo(detail, item, event) {
    var src = String(item.raw && item.raw.resumo || '');
    var state = beginModal(detail, item, event, 'eam-resumo-modal', 'Post-it Resumo');
    var top = buildTop(state, 'Post-it Resumo');
    var loading = el('p', 'eam-loading', 'Carregando o resumo…'); state.loading = loading;
    var preview = el('img', 'eam-resumo-preview'); preview.alt = 'Post-it Resumo: ' + caption(item); preview.hidden = true; preview.decoding = 'async'; state.preview = preview;
    var cap = el('p', 'eam-caption', caption(item));
    var error = el('p', 'eam-error'); error.hidden = true; state.error = error;
    var actions = el('div', 'eam-actions');
    var download = el('button', 'eam-btn eam-primary', 'Baixar imagem'); download.type = 'button'; download.setAttribute('data-media-download', 'resumo'); state.download = download;
    download.addEventListener('click', function () {
      if (state.blob && state.url) { downloadBlob(state, resumoName(item)); return; }
      var link = document.createElement('a'); link.href = src; link.download = resumoName(item); link.target = '_blank'; link.rel = 'noopener'; root.appendChild(link); link.click(); link.remove();
    });
    actions.appendChild(download);
    var probe = makeFile(new Blob(['probe'], { type: 'image/png' }), 'probe.png');
    if (canShareFile(probe)) {
      var share = el('button', 'eam-btn', 'Compartilhar'); share.type = 'button'; share.setAttribute('data-media-share', 'resumo'); state.share = share;
      share.addEventListener('click', function () {
        if (!state.blob) { notify(state, 'A imagem ainda está sendo preparada. Aguarde um instante.'); return; }
        var file = makeFile(state.blob, resumoName(item));
        if (canShareFile(file)) shareFile(state, file, item.txt);
        else notify(state, 'Este aparelho não permite compartilhar a imagem. Use Baixar imagem.');
      });
      actions.appendChild(share);
    }
    var open = el('a', 'eam-btn', 'Abrir em tamanho real'); open.href = src; open.target = '_blank'; open.rel = 'noopener'; actions.appendChild(open);
    var help = el('p', 'eam-help', 'Resumo produzido com apoio de IA para revisão. Confira com seu material; ele não substitui a explicação completa do assunto.');
    var promptText = 'Crie uma questão estilo Enem sobre "' + item.txt + '". Espere a minha resposta antes de corrigir.';
    var promptActions = el('div', 'eam-prompt-actions');
    var promptCopy = el('button', 'eam-btn eam-prompt-copy', 'Copiar prompt'); promptCopy.type = 'button'; promptCopy.setAttribute('data-media-copy-prompt', 'resumo');
    promptActions.appendChild(promptCopy);
    var promptCard = el('div', 'eam-prompt');
    var promptBody = el('p', 'eam-prompt-text', promptText); promptBody.id = 'eam-prompt-text-' + item.number;
    promptCard.appendChild(promptBody);
    promptCopy.setAttribute('aria-describedby', promptBody.id);
    promptCopy.addEventListener('click', function () {
      var done = function () {
        if (state.closed) return;
        promptCopy.textContent = 'Prompt copiado';
        notify(state, 'Prompt copiado. Cole na IA de sua escolha; nada foi enviado automaticamente.');
        setTimeout(function () { if (!state.closed) promptCopy.textContent = 'Copiar prompt'; }, 2500);
      };
      var callback = state.detail && state.detail.copy;
      if (typeof callback !== 'function') { fallbackCopy(state, promptText); return; }
      try {
        var result = callback(promptText);
        if (result && typeof result.then === 'function') result.then(done, function () { fallbackCopy(state, promptText); });
        else done();
      } catch (error) { fallbackCopy(state, promptText); }
    });
    state.box.appendChild(top); state.box.appendChild(loading); state.box.appendChild(preview); state.box.appendChild(promptActions); state.box.appendChild(promptCard); state.box.appendChild(cap); state.box.appendChild(error); state.box.appendChild(actions); state.box.appendChild(help);
    setReady(state, false);
    preview.addEventListener('load', function () {
      if (state.closed) return;
      loading.hidden = true; preview.hidden = false; download.disabled = false;
      if (typeof fetch === 'function') {
        fetch(src).then(function (response) { if (!response.ok) throw new Error('resumo'); return response.blob(); }).then(function (blob) {
          if (state.closed) return;
          state.blob = blob; state.url = URL.createObjectURL(blob); setReady(state, true);
        }).catch(function () { if (!state.closed) download.disabled = false; });
      }
    });
    preview.addEventListener('error', function () { if (!state.closed) setImageError(state, 'Não foi possível carregar o resumo agora. Tente de novo em instantes.'); });
    if (!src) setImageError(state, 'Este resumo ainda não está disponível.');
    else preview.src = src;
    focusFirst(state);
  }

  function openMedia(event) {
    var detail = event && event.detail || {};
    if (!detail || !detail.item || ['postit', 'resumo', 'card'].indexOf(detail.kind) === -1) return;
    var item = normalizeItem(detail.item);
    if (detail.kind === 'postit') buildPostit(detail, item, event);
    else if (detail.kind === 'resumo') buildResumo(detail, item, event);
    else buildCard(detail, item, event);
  }

  root.addEventListener('eda-media-open', openMedia);
})();

