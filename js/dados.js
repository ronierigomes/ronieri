/**
 * ============================================================================
 * DADOS DO PORTFÓLIO — RONIERI GOMES
 * ============================================================================
 * Para editar textos, contatos ou adicionar novos projetos no futuro,
 * basta alterar este arquivo e salvar. Não é necessário mexer no HTML ou CSS.
 */

window.PORTFOLIO_DATA = {
  perfil: {
    nome: "ronieri",
    nomeCompleto: "Ronieri Gomes",
    tituloHero:
      "Comunicação visual estratégica e advocacy — traduzindo dados técnicos e pautas políticas em narrativas visuais mobilizadoras.",
    etiquetaTopo: "Rio de Janeiro · Visual Advocacy",
    subtituloSite:
      "Portfólio de Design — Visual Advocacy, Identidade Visual e Design Editorial",
    foto: "assets/ronieri.png",
    fotoAlt: "Retrato de Ronieri Gomes",
    bio: [
      "Mestre em Design pela EBA/UFRJ. Conecta pesquisa acadêmica, técnica visual e advocacy, focando no design como ferramenta de transformação social e política.",
      "Na ACT Promoção da Saúde, desenvolve a criação visual de campanhas de mobilização de alto impacto e participa ativamente, por meio da comunicação visual estratégica, de vitórias importantes para a saúde pública. Traduz dados técnicos e pautas políticas em narrativas visuais acessíveis e mobilizadoras."
    ],
    localizacao: "Rio de Janeiro, RJ",
    destaques: [
      { label: "Formação", valor: "Mestre em Design — EBA/UFRJ" },
      {
        label: "Atuação",
        valor: "Comunicação Visual & Advocacy — ACT Promoção da Saúde"
      },
      {
        label: "Especialidades",
        valor: "Visual Advocacy, Identidade Visual e Mobilização"
      },
      { label: "Base", valor: "Rio de Janeiro, RJ" }
    ],
    email: "ronierigomes@gmail.com",
    redes: [
      {
        nome: "LinkedIn",
        url: "https://br.linkedin.com/in/ronieri",
        usuario: "linkedin.com/in/ronieri"
      }
      // Para adicionar outras redes no futuro, basta remover as barras "//" abaixo:
      // ,{ nome: "Instagram", url: "https://instagram.com/seuusuario", usuario: "@seuusuario" }
      // ,{ nome: "Behance", url: "https://www.behance.net/seuusuario", usuario: "behance.net/seuusuario" }
    ]
  },

  config: {
    // O filtro por categorias na página inicial aparece automaticamente
    // quando houver pelo menos essa quantidade de projetos cadastrados.
    mostrarFiltroAPartirDe: 5
  },

  projetos: [
    {
      id: "loja-da-inconveniencia",
      corDestaque: "#C82829",
      titulo: "Loja de Inconveniência",
      subtitulo:
        "Instalação educativa e dialógica da ACT Promoção da Saúde que subverte a linguagem publicitária para provocar reflexão sobre tabaco, álcool e ultraprocessados.",
      resumo:
        "Direção de arte, design gráfico e design de embalagens para instalação física da ACT Promoção da Saúde que subverte códigos do varejo e das grandes marcas para revelar o impacto de tabaco, álcool e ultraprocessados.",
      capa: "assets/projetos/loja-da-inconveniencia/01.jpg",
      capaHover: "assets/projetos/loja-da-inconveniencia/02.jpg",
      capaAlt:
        "Letreiro Loja de Inconveniência com embalagens satíricas em primeiro plano",
      meta: {
        ano: "2025",
        categoria: "Visual Advocacy & Embalagens",
        papel:
          "Direção de Arte, Design Gráfico e Design de Embalagens (Mockups e Peças de Instalação)",
        realizacao: "ACT Promoção da Saúde"
      },
      secoes: [
        {
          titulo: "O Desafio",
          texto: [
            "Como traduzir dados complexos sobre Doenças Crônicas Não Transmissíveis (DCNTs) e estratégias da indústria em uma experiência física que gere impacto imediato, sem culpar o consumidor? A proposta foi criar uma instalação educativa e dialógica capaz de provocar reflexão sobre o consumo de tabaco, álcool e ultraprocessados."
          ]
        },
        {
          titulo: "Estratégia Visual",
          texto: [
            "O projeto parte da subversão direta da linguagem publicitária. Em vez de criar uma comunicação institucional tradicional, apropriei-me dos códigos visuais sedutores do varejo e das grandes marcas: tipografias, cores, rótulos e peças de ponto de venda para devolver a realidade que o marketing costuma esconder. O objetivo foi tirar o público do piloto automático, pois quando o rótulo diz a verdade, o estranhamento abre espaço para o diálogo."
          ]
        },
        {
          titulo: "Principais Entregas (Os 3 Setores)",
          texto: [
            "Fake Food: Criação da identidade visual da tenda para o projeto da alimentação.",
            "Setor de Tabaco e Fumígenos: Redesenho de embalagens de cigarros e dispositivos eletrônicos substituindo marcas conhecidas por paródias diretas de seus efeitos reais: Malcheiro, Malgosto, Winfarto e Pod.dar.Câncer.",
            "Espaço do Álcool: Design do cardápio \"Dose de Realidade\", estruturado como um menu tradicional de drinques que revela os \"ingredientes\" omitidos nas propagandas — como violência doméstica, violência sexual, acidentes de trânsito e dependência — reforçando que não existe dose segura."
          ]
        },
        {
          titulo: "Impacto e Replicabilidade",
          texto: [
            "Além da montagem em eventos, o projeto foi desenhado para ser escalável e aberto: os mockups e modelos de embalagens foram disponibilizados no site da ACT para que outras instituições e educadores possam imprimir e reproduzir a instalação em diferentes territórios."
          ]
        }
      ],
      fichaTecnica: [
        {
          label: "Atuação",
          valor:
            "Direção de Arte, Design Gráfico e Design de Embalagens (Mockups e Peças de Instalação)"
        },
        { label: "Realização", valor: "ACT Promoção da Saúde" }
      ],
      galeria: [
        {
          src: "assets/projetos/loja-da-inconveniencia/01.jpg",
          alt: "Letreiro Loja de Inconveniência com embalagens satíricas em primeiro plano",
          legenda:
            "Ambientação e identidade visual do estande Loja de Inconveniência."
        },
        {
          src: "assets/projetos/loja-da-inconveniencia/02.jpg",
          alt: "Detalhe das embalagens satíricas Malcheiro Especial, Winfarto e Malgosto sobre o balcão",
          legenda:
            "Embalagens satíricas criadas para tensionar o marketing da indústria do tabaco."
        },
        {
          src: "assets/projetos/loja-da-inconveniencia/03.jpg",
          alt: "Vista frontal completa dos três balcões: Fake Food Store, Open Bar da ACT e Smoke Shop",
          legenda:
            "Estande completo articulando Fake Food Store, Open Bar da ACT e Smoke Shop."
        },
        {
          src: "assets/projetos/loja-da-inconveniencia/04.jpg",
          alt: "Ronieri apresentando o cardápio Quer uma dose de realidade? diante das taças no balcão",
          legenda:
            "Apresentação do cardápio interativo sobre os impactos do consumo de álcool."
        },
        {
          src: "assets/projetos/loja-da-inconveniencia/05.jpg",
          alt: "Visitantes fotografando e interagindo com as peças da Loja de Inconveniência",
          legenda:
            "Interação do público com os materiais gráficos no balcão Smoke Shop."
        },
        {
          src: "assets/projetos/loja-da-inconveniencia/06.jpg",
          alt: "Equipe no estande Open Bar da ACT com o painel Quer uma dose de realidade? e latas temáticas",
          legenda:
            "Ativação Open Bar da ACT com latas temáticas e painéis de dados sobre tributação."
        },
        {
          src: "assets/projetos/loja-da-inconveniencia/07.jpg",
          alt: "Atendimento ao público no estande com o inflável Refri e balcão informativo ao fundo",
          legenda:
            "Mediação e conversa com visitantes sobre políticas públicas de saúde."
        },
        {
          src: "assets/projetos/loja-da-inconveniencia/08.jpg",
          alt: "Cardápio A4 Quer uma dose de realidade? com drinques e dados sobre danos do álcool",
          legenda:
            "Peça gráfica do cardápio A4 desenvolvido para a ativação Open Bar da ACT."
        },
        {
          src: "assets/projetos/loja-da-inconveniencia/09.jpg",
          alt: "Linha completa dos mockups satíricos: Winfarto, Malcheiro Especial, Malgosto, Pod Acabar com seu Pulmão, Unicórnio Venenoso, Pod.dar.Câncer e Palheiros Pneumonia",
          legenda:
            "Família completa de embalagens e dispositivos satíricos do setor de tabaco e fumígenos."
        },
        {
          src: "assets/projetos/loja-da-inconveniencia/10.jpg",
          alt: "Detalhe dos maços satíricos Winfarto, Malgosto e Malcheiro Especial sobre bancada de madeira",
          legenda:
            "Paródias diretas de marcas conhecidas evidenciando os efeitos reais do tabagismo."
        },
        {
          src: "assets/projetos/loja-da-inconveniencia/11.jpg",
          alt: "Processo manual de prototipagem e montagem dos mockups com base de corte, estilete e tesoura",
          legenda:
            "Etapa de corte, dobra e montagem dos protótipos físicos para a instalação."
        }
      ]
    },
    {
      id: "uma-pandemia-plastica",
      corDestaque: "#D64527",
      titulo: "Uma Pandemia Plástica?",
      subtitulo:
        "Exposição e expografia no corredor da Câmara dos Deputados sobre o duplo impacto das indústrias nocivas à saúde e ao meio ambiente.",
      resumo:
        "Co-curadoria e design gráfico de exposição na Câmara dos Deputados, em Brasília, traduzindo o conceito de Duplo Impacto em uma narrativa visual imersiva para pautar decisores políticos.",
      capa: "assets/projetos/pandemia-plastica/01.jpg",
      capaHover: "assets/projetos/pandemia-plastica/02.jpg",
      capaAlt:
        "Equipe e visitantes reunidos diante do painel expositivo de Uma Pandemia Plástica? na Câmara dos Deputados",
      meta: {
        ano: "2023",
        categoria: "Expografia & Curadoria",
        papel: "Design Gráfico e Co-curadoria",
        realizacao: "ACT Promoção da Saúde",
        local: "Câmara dos Deputados — Brasília, DF"
      },
      secoes: [
        {
          titulo: "Contexto",
          texto: [
            "Realizada em agosto de 2023 no Centro Cultural da Câmara dos Deputados, em Brasília, a exposição \"Uma Pandemia Plástica?\" foi concebida pela ACT Promoção da Saúde para traduzir visualmente o conceito de Duplo Impacto: evidenciar que as mesmas indústrias que promovem produtos nocivos à saúde humana — tabaco, álcool e ultraprocessados — deixam um rastro devastador de poluição ambiental."
          ]
        },
        {
          titulo: "Estratégia Visual",
          texto: [
            "O desafio de design foi criar um ambiente imersivo em um espaço de trânsito político intenso, convidando deputados, assessores e decisores que passavam pelo corredor a confrontar essa realidade.",
            "Por meio da expografia e de uma identidade visual incisiva, o projeto articulou textos curatoriais, dados e fotografias de impacto do concurso \"Bituca é plástico\", do movimento Voz dos Oceanos e do fotógrafo Alex Fisberg em uma narrativa política clara e urgente."
          ]
        },
        {
          titulo: "Impacto",
          texto: [
            "Levar essa discussão para dentro do Congresso Nacional reforça o papel do design como instrumento de debate público: mais do que informar, a comunicação visual estratégica posiciona a saúde pública e a justiça ambiental no centro das decisões legislativas."
          ]
        }
      ],
      fichaTecnica: [
        { label: "Exposição", valor: "Uma Pandemia Plástica? (Agosto/2023)" },
        { label: "Local", valor: "Centro Cultural da Câmara dos Deputados" },
        { label: "Realização", valor: "ACT Promoção da Saúde" },
        {
          label: "Fotografias",
          valor: "Alex Fisberg, Voz dos Oceanos e concurso \"Bituca é plástico\""
        },
        { label: "Design Gráfico", valor: "Ronieri Gomes" },
        {
          label: "Curadoria",
          valor: "Matheus Furtado, Laura Cury, Mariana Pinho e Ronieri Gomes"
        },
        { label: "Expografia e Montagem", valor: "Filigrana — Museologia" }
      ],
      linkExterno: {
        texto: "Acessar exposição digital",
        url: "http://actbr.org.br/umapandemiaplastica"
      },
      galeria: [
        {
          src: "assets/projetos/pandemia-plastica/01.jpg",
          alt: "Equipe e convidados diante do painel da exposição na Câmara dos Deputados",
          legenda:
            "Abertura da exposição no corredor da Câmara dos Deputados, em Brasília."
        },
        {
          src: "assets/projetos/pandemia-plastica/02.jpg",
          alt: "Ronieri Gomes e integrantes da curadoria ao lado da ficha técnica impressa na parede",
          legenda:
            "Ficha técnica e equipe de curadoria e design na montagem da mostra."
        },
        {
          src: "assets/projetos/pandemia-plastica/03.jpg",
          alt: "Detalhe dos painéis expográficos com fotografias e textos curatoriais",
          legenda:
            "Articulação entre fotografia documental, dados e tipografia expográfica."
        },
        {
          src: "assets/projetos/pandemia-plastica/04.jpg",
          alt: "Vista lateral da montagem com quadros e iluminação no Centro Cultural",
          legenda:
            "Leitura espacial pensada para o fluxo contínuo de parlamentares e visitantes."
        },
        {
          src: "assets/projetos/pandemia-plastica/05.jpg",
          alt: "Visitantes observando as obras e textos da exposição",
          legenda:
            "Interação do público com as séries fotográficas sobre resíduos plásticos e saúde."
        }
      ]
    },
    {
      id: "cerveja-tambem-e-alcool",
      corDestaque: "#1C4FD6",
      titulo: "#CervejaTambémÉÁlcool",
      subtitulo:
        "Identidade visual de mobilização no Desafio da Ponte Rio–Niterói para tensionar o patrocínio da indústria do álcool no esporte.",
      resumo:
        "Criação de identidade visual direta e irônica para a ação na linha de chegada do Desafio da Ponte, evidenciando a contradição entre publicidade de cerveja, esporte e saúde pública.",
      capa: "assets/projetos/cerveja-tambem-e-alcool/01.jpg",
      capaHover: "assets/projetos/cerveja-tambem-e-alcool/02.jpg",
      capaAlt:
        "Equipe de mobilização com faixas da campanha Corra da Enganação no pódio do Desafio da Ponte",
      meta: {
        ano: "2025",
        categoria: "Visual Advocacy",
        papel: "Criação e Identidade Visual",
        realizacao: "ACT Promoção da Saúde e LaVA UERJ",
        local: "Desafio da Ponte — Rio de Janeiro / Niterói"
      },
      secoes: [
        {
          titulo: "Contexto",
          texto: [
            "O \"Desafio da Ponte\" voltou a conectar o Rio de Janeiro a Niterói em uma edição histórica, mas trouxe consigo um problema recorrente: o patrocínio massivo da indústria do álcool em um evento de saúde e bem-estar.",
            "Na ACT Promoção da Saúde, o desafio foi dar corpo visual ao conceito de mobilização desenvolvido junto com Viviane Tavares para a ação #CervejaTambémÉÁlcool, que marcou presença na linha de chegada."
          ]
        },
        {
          titulo: "Estratégia Visual",
          texto: [
            "O objetivo de design era criar uma identidade capaz de se destacar em meio a um mar de branding oficial do patrocinador — uma marca de cerveja. A partir da estratégia traçada, a resposta visual precisava ser direta, urgente e irônica.",
            "As peças e faixas subvertem os códigos visuais e a retórica das corridas de rua para evidenciar uma contradição que a publicidade tenta normalizar: a associação entre consumo de álcool e performance atlética."
          ]
        },
        {
          titulo: "Impacto",
          texto: [
            "As peças serviram de suporte para que a equipe de mobilização da ACT, profissionais de saúde e pesquisadores do LaVA UERJ amplificassem um dado urgente: a Lei 9.294/96 ainda isenta a cerveja de restrições publicitárias severas, expondo crianças e jovens ao marketing — inclusive nas medalhas levadas para casa.",
            "Ver a identidade visual empunhada por atletas olímpicos e paralímpicos para questionar o status quo mostra que o design não serve apenas para vender produtos, mas para defender ideias que protegem a vida."
          ]
        }
      ],
      fichaTecnica: [
        { label: "Campanha", valor: "#CervejaTambémÉÁlcool — Corra da Enganação" },
        { label: "Realização", valor: "ACT Promoção da Saúde" },
        { label: "Conceito de Mobilização", valor: "Viviane Tavares e Ronieri Gomes" },
        { label: "Design Gráfico", valor: "Ronieri Gomes" },
        { label: "Parceria", valor: "LaVA UERJ e atletas mobilizadores" }
      ],
      linkExterno: {
        texto: "Ler sobre a mobilização no blog da ACT",
        url: "https://lnkd.in/dthjpgBt"
      },
      galeria: [
        {
          src: "assets/projetos/cerveja-tambem-e-alcool/01.jpg",
          alt: "Mobilizadores com faixas da campanha Corra da Enganação no pódio do evento",
          legenda:
            "Ação na linha de chegada com faixas que tensionam o patrocínio da indústria do álcool."
        },
        {
          src: "assets/projetos/cerveja-tambem-e-alcool/02.jpg",
          alt: "Participante segurando faixa azul com os dizeres Corra da enganação da indústria do álcool",
          legenda:
            "Peça \"Corra da enganação da indústria do álcool\" em destaque durante a mobilização."
        },
        {
          src: "assets/projetos/cerveja-tambem-e-alcool/03.jpg",
          alt: "Registro da campanha #CervejaTambémÉÁlcool com atletas e pesquisadores",
          legenda:
            "Articulação visual entre equipe da ACT, pesquisadores do LaVA UERJ e atletas."
        },
        {
          src: "assets/projetos/cerveja-tambem-e-alcool/04.jpg",
          alt: "Detalhe das faixas tipográficas na dispersão da corrida",
          legenda:
            "Contraste tipográfico pensado para leitura imediata em ambiente externo."
        },
        {
          src: "assets/projetos/cerveja-tambem-e-alcool/05.jpg",
          alt: "Atletas segurando materiais gráficos da campanha após a prova",
          legenda:
            "Apropriação das peças por atletas olímpicos e paralímpicos na chegada."
        },
        {
          src: "assets/projetos/cerveja-tambem-e-alcool/06.jpg",
          alt: "Composição visual das peças gráficas em uso no espaço do evento",
          legenda:
            "Série de mensagens diretas que questionam a relação entre álcool e performance."
        },
        {
          src: "assets/projetos/cerveja-tambem-e-alcool/07.jpg",
          alt: "Registro coletivo da mobilização #CervejaTambémÉÁlcool na orla",
          legenda:
            "Presença visual em meio à sinalização oficial do evento esportivo."
        }
      ]
    },
    {
      id: "menos-plastico-mais-vida",
      corDestaque: "#0077CC",
      titulo: "Menos Plástico, Mais Vida",
      subtitulo:
        "Identidade visual para mobilização ambiental e de saúde pública nas areias de Copacabana evidenciando o Duplo Impacto.",
      resumo:
        "Criação da identidade visual e ilustrações da campanha \"Menos Plástico, Mais Vida\", denunciando na Praia de Copacabana a relação entre indústrias poluentes e doenças crônicas.",
      capa: "assets/projetos/menos-plastico-mais-vida/01.jpg",
      capaHover: "assets/projetos/menos-plastico-mais-vida/02.jpg",
      capaAlt:
        "Voluntários em Copacabana ao redor da instalação Prato Feito cheia de tampinhas e resíduos plásticos",
      meta: {
        ano: "2025",
        categoria: "Identidade Visual",
        papel: "Identidade Visual e Ilustração",
        realizacao: "ACT Promoção da Saúde",
        local: "Praia de Copacabana — Rio de Janeiro, RJ"
      },
      secoes: [
        {
          titulo: "Contexto",
          texto: [
            "Realizada em Copacabana pela ACT Promoção da Saúde em parceria com a Equipe 15 de natação e diversos coletivos ambientais, a mobilização \"Menos Plástico, Mais Vida\" levou às areias uma mensagem urgente: o lixo que polui as praias tem marca, tem origem e tem impacto direto na saúde.",
            "A proposta partia do conceito de Duplo Impacto: as indústrias do tabaco, do álcool e dos ultraprocessados não apenas adoecem as pessoas com doenças crônicas não transmissíveis (DCNTs), como também estão entre as grandes responsáveis pela poluição plástica global."
          ]
        },
        {
          titulo: "Estratégia Visual",
          texto: [
            "A missão visual foi traduzir essa conexão sistêmica em peças que dialogassem com quem estava na praia, combinando força gráfica para o espaço público e clareza na denúncia sobre responsabilidade corporativa.",
            "A identidade desenvolvida para camisetas, bonés e materiais de campo uniu tipografia expressiva e ilustração da fauna marinha em contraste de alto impacto, reforçando o protagonismo coletivo durante o mutirão."
          ]
        },
        {
          titulo: "Impacto",
          texto: [
            "Em apenas meia hora de ação, voluntários recolheram uma caçamba cheia de embalagens e resíduos dessas indústrias. O projeto visual atuou como fio condutor e pano de fundo para a exposição fotográfica de Gisela Gleizer e para a instalação \"Prato Feito\", do artista Mundano — criando uma narrativa única de protesto e conscientização."
          ]
        }
      ],
      fichaTecnica: [
        { label: "Mobilização", valor: "Menos Plástico, Mais Vida" },
        { label: "Realização", valor: "ACT Promoção da Saúde" },
        {
          label: "Parceiros",
          valor: "Equipe 15 de natação, coletivos ambientais, Gisela Gleizer e Mundano"
        },
        { label: "Design e Ilustração", valor: "Ronieri Gomes" }
      ],
      linkExterno: {
        texto: "Conferir detalhes da ação no blog da ACT",
        url: "https://lnkd.in/dVn6ByT3"
      },
      galeria: [
        {
          src: "assets/projetos/menos-plastico-mais-vida/02.jpg",
          alt: "Camiseta oficial azul da campanha Menos Plástico, Mais Vida frente e costas",
          legenda:
            "Aplicação da identidade visual e ilustração marinha no uniforme da mobilização."
        },
        {
          src: "assets/projetos/menos-plastico-mais-vida/01.jpg",
          alt: "Voluntários em Copacabana ao redor da instalação Prato Feito cheia de tampinhas e resíduos plásticos",
          legenda:
            "Equipe vestindo a identidade da campanha junto à instalação \"Prato Feito\", de Mundano."
        },
        {
          src: "assets/projetos/menos-plastico-mais-vida/03.jpg",
          alt: "Registro das ações de mobilização e coleta de resíduos na Praia de Copacabana",
          legenda:
            "Diálogo visual entre peças gráficas, fotografia documental e ativismo ambiental."
        }
      ]
    },
    {
      id: "quer-uma-dose-de-realidade",
      corDestaque: "#DF2E76",
      titulo: "#QuerUmaDoseDeRealidade",
      subtitulo:
        "Série de adesivos com estética pop para intervenção urbana em bares da Lapa e da Zona Sul do Rio sobre a tributação do álcool.",
      resumo:
        "Adesivaço urbano da campanha #QuerUmaDoseDeRealidade na Lapa e na Zona Sul do Rio, usando estética pop e colorida para contrapor o marketing do álcool e defender maior tributação.",
      capa: "assets/projetos/dose-de-realidade/06.jpg",
      capaHover: "assets/projetos/dose-de-realidade/01.jpg",
      capaAlt:
        "Adesivo com mensagem direta sobre tributação e álcool aplicado em poste urbano",
      meta: {
        ano: "2024",
        categoria: "Intervenção Urbana",
        papel: "Direção de Arte e Ilustração",
        realizacao: "ACT Promoção da Saúde",
        local: "Lapa e Zona Sul — Rio de Janeiro, RJ"
      },
      secoes: [
        {
          titulo: "Contexto",
          texto: [
            "Como parte da estratégia de mobilização e impacto social da ACT Promoção da Saúde, o adesivaço #QuerUmaDoseDeRealidade ocupou bares da Lapa e da Zona Sul do Rio de Janeiro com a missão de levar informação crítica para o horário do happy hour.",
            "Enquanto a publicidade tradicional associa o consumo de álcool exclusivamente à alegria e à celebração, a campanha propôs colocar em debate os custos sociais e sanitários normalizados no cotidiano."
          ]
        },
        {
          titulo: "Estratégia Visual",
          texto: [
            "A estratégia visual apostou em uma estética pop, colorida, irreverente e altamente atrativa — inspirada na linguagem de stickers urbanos — para entregar mensagens duras e diretas como \"Não existe dose segura\", \"Mais impostos = menos ressaca\" e \"Quanto vale um abuso? Mais taxação, menos violência.\""
          ]
        },
        {
          titulo: "Impacto",
          texto: [
            "O objetivo não era ditar escolhas individuais, mas pautar uma discussão necessária sobre políticas públicas: defender que a Reforma Tributária garanta impostos mais altos sobre o álcool para desestimular o consumo nocivo e custear os danos à saúde e à violência.",
            "Ver a identidade visual ocupando a cidade e gerando conversa espontânea na mesa dos bares evidencia a força do design ativista no espaço urbano."
          ]
        }
      ],
      fichaTecnica: [
        { label: "Campanha", valor: "#QuerUmaDoseDeRealidade" },
        { label: "Realização", valor: "ACT Promoção da Saúde" },
        { label: "Criação, Ilustração e Design", valor: "Ronieri Gomes" },
        { label: "Pauta", valor: "Reforma Tributária e Imposto Seletivo sobre o álcool" }
      ],
      linkExterno: {
        texto: "Assistir ao vídeo da ação no Instagram",
        url: "https://www.instagram.com/insta.act/reel/C_1OkKxBkTW/"
      },
      galeria: [
        {
          src: "assets/projetos/dose-de-realidade/01.jpg",
          alt: "Composição com a série completa de adesivos da campanha #QuerUmaDoseDeRealidade",
          legenda:
            "Série de adesivos com estética pop criada para intervenção nos polos boêmios do Rio."
        },
        {
          src: "assets/projetos/dose-de-realidade/02.jpg",
          alt: "Aplicação de adesivo da campanha em poste urbano na noite carioca",
          legenda:
            "Intervenção direta no mobiliário urbano da Lapa e Zona Sul durante a ação noturna."
        },
        {
          src: "assets/projetos/dose-de-realidade/03.jpg",
          alt: "Adesivos colados em superfícies externas durante o adesivaço",
          legenda:
            "Contraste entre cores vibrantes e mensagens sobre saúde pública e violência."
        },
        {
          src: "assets/projetos/dose-de-realidade/04.jpg",
          alt: "Detalhe gráfico dos stickers aplicados na rua",
          legenda:
            "Linguagem visual próxima da cultura de stickers para dialogar com o público jovem."
        },
        {
          src: "assets/projetos/dose-de-realidade/05.jpg",
          alt: "Registro da equipe colando materiais nos arredores de bares",
          legenda:
            "Ocupação de pontos de grande circulação noturna no Rio de Janeiro."
        },
        {
          src: "assets/projetos/dose-de-realidade/06.jpg",
          alt: "Adesivo com mensagem direta sobre tributação e álcool aplicado em poste",
          legenda:
            "Debate sobre o Imposto Seletivo na Reforma Tributária traduzido em frases curtas."
        },
        {
          src: "assets/projetos/dose-de-realidade/07.jpg",
          alt: "Detalhe de arte gráfica da série #QuerUmaDoseDeRealidade",
          legenda:
            "Variações cromáticas e tipográficas desenvolvidas para diferentes formatos de adesivo."
        },
        {
          src: "assets/projetos/dose-de-realidade/08.jpg",
          alt: "Intervenção visual visível à noite em área de bares",
          legenda:
            "Presença da campanha no cotidiano do happy hour carioca."
        },
        {
          src: "assets/projetos/dose-de-realidade/09.jpg",
          alt: "Registro final da série de adesivos aplicados na cidade",
          legenda:
            "Design ativista como gatilho de conversa sobre políticas públicas de saúde."
        }
      ]
    },
    {
      id: "publicacoes",
      corDestaque: "#1A1A1A",
      titulo: "Publicações",
      subtitulo:
        "Design editorial e criação de capas para relatórios, estudos, cartilhas e notas técnicas de saúde pública e advocacy.",
      resumo:
        "Design editorial e criação de capas para relatórios, estudos, cartilhas e notas técnicas de saúde pública e advocacy.",
      capa: "assets/projetos/publicacoes/06-tabaco-aquecido.jpg",
      capaHover: "assets/projetos/publicacoes/05-blackwashing.jpg",
      capaAlt: "Capa da nota técnica Tabaco aquecido: o que sabemos?",
      meta: {
        ano: "2023–2026",
        categoria: "Design Editorial",
        papel: "Design Editorial e Criação de Capas",
        realizacao: "ACT Promoção da Saúde"
      },
      secoes: [
        {
          titulo: "",
          texto: [
            "No meu trabalho com design editorial para saúde pública e advocacy, o desafio central é dar forma visual a pesquisas densas, dados epidemiológicos e pautas políticas sem perder o rigor técnico nem a força de mobilização.",
            "Nos últimos anos, foram mais de 158 publicações diagramadas. Na criação de capas para relatórios, estudos, factsheets, cartilhas e folders, atuo traduzindo temas complexos em sínteses visuais diretas — equilibrando hierarquia tipográfica, simbolismo e clareza para chamar a atenção de tomadores de decisão, imprensa e sociedade civil."
          ]
        }
      ],
      publicacoesTitulo: "Alguns destaques",
      publicacoes: [
        {
          titulo: "20 anos de luta pela saúde pública no Brasil",
          resumo:
            "Relatório institucional que celebra duas décadas da ACT Promoção da Saúde e reúne marcos na prevenção de doenças crônicas, como a defesa da lei antifumo e do imposto seletivo na reforma tributária.",
          capa: "assets/projetos/publicacoes/01-20-anos.jpg",
          alt: "Mockup de capa do relatório institucional 20 anos de luta pela saúde pública no Brasil",
          url: "https://actbr.org.br/biblioteca/20-anos-de-luta-pela-saude-publica-no-brasil/"
        },
        {
          titulo:
            "Álcool e violência: Registros policiais e notificações de violência na saúde no estado de São Paulo",
          resumo:
            "Relatório do Instituto Sou da Paz (com apoio da ACT, Vital Strategies e Programa Reset Álcool) que cruza dados estaduais de segurança e saúde (2023–2024) para evidenciar os danos sociais ligados ao consumo de álcool.",
          capa: "assets/projetos/publicacoes/02-alcool-e-violencia.jpg",
          alt: "Mockup de capa do relatório Álcool e violência: Registros policiais e notificações de violência na saúde no estado de São Paulo",
          url: "https://actbr.org.br/biblioteca/alcool-e-violencia-registros-policiais-e-notificacoes-de-violencia-na-saude-no-estado-de-sao-paulo/"
        },
        {
          titulo: "Agenda Brasil Mais Saudável",
          resumo:
            "Publicação com estratégias de prevenção 360º às DCNTs elaborada por especialistas reunidos pela ACT, convocando candidaturas às eleições de 2026 a assumirem compromissos por políticas públicas equitativas e pelo fortalecimento do SUS.",
          capa: "assets/projetos/publicacoes/03-agenda-brasil-mais-saudavel.jpg",
          alt: "Mockup de capa da publicação Agenda Brasil Mais Saudável 2026",
          url: "https://actbr.org.br/biblioteca/agenda-brasil-mais-saudavel/"
        },
        {
          titulo:
            "Aditivos Alimentares: tecnologia, saúde e políticas públicas",
          resumo:
            "Cartilha técnica e acessível que detalha a definição, a classificação e as funções tecnológicas dos aditivos naturais e artificiais, além de seus potenciais impactos sobre a saúde da população.",
          capa: "assets/projetos/publicacoes/04-aditivos-alimentares.jpg",
          alt: "Mockup de capa da cartilha Aditivos Alimentares: tecnologia, saúde e políticas públicas",
          url: "https://actbr.org.br/biblioteca/aditivos-alimentares-tecnologia-saude-e-politicas-publicas/"
        },
        {
          titulo:
            "Blackwashing 2.0: As corporações são, de fato, engajadas na pauta racial?",
          resumo:
            "Relatório que analisa como grandes empresas instrumentalizam a causa antirracista na publicidade enquanto perpetuam desigualdades e direcionam ultraprocessados, álcool e tabaco à população negra.",
          capa: "assets/projetos/publicacoes/05-blackwashing.jpg",
          alt: "Mockup de capa do relatório Blackwashing 2.0: As corporações são, de fato, engajadas na pauta racial?",
          url: "https://actbr.org.br/biblioteca/blackwashing-2-0/"
        },
        {
          titulo: "Tabaco aquecido: o que sabemos?",
          resumo:
            "Nota técnica que compila evidências científicas sobre os produtos de tabaco aquecido (PTAs), abordando seus modelos, mecanismos de funcionamento e riscos clínicos semelhantes aos dos cigarros convencionais.",
          capa: "assets/projetos/publicacoes/06-tabaco-aquecido.jpg",
          alt: "Mockup de capa da nota técnica Tabaco aquecido: o que sabemos?",
          url: "https://actbr.org.br/biblioteca/tabaco-aquecido-o-que-sabemos/"
        }
      ]
    }
  ]
};
