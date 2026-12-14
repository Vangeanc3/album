/**
 * ============================================================================
 *  CONFIGURAÇÃO DO SITE (EDITE AQUI PARA PERSONALIZAR TUDO)
 * ============================================================================
 *  Você só precisa alterar os textos, nomes e caminhos das fotos neste arquivo.
 *  Dica: mantenha as aspas ("...") e as vírgulas no final de cada linha.
 * ============================================================================
 */

window.DADOS_SITE = {
  geral: {
    // Nome ou apelido carinhoso dela (aparece na capa e nos textos com {nomeDela})
    nomeDela: "Flavia",

    // Seu nome (aparece nos textos com {seuNome})
    seuNome: "Ismael",

    // Escolha o clima visual do site:
    // "noite" -> fundo escuro acolhedor (luz baixa, estilo cinematográfico)
    // "papel" -> fundo claro creme/papel quente (estilo revista/carta impressa)
    tema: "noite",

    // Título que aparece na aba do navegador e no preview do link
    tituloAba: "Nosso álbum",
  },

  capa: {
    etiqueta: "um capítulo bonito",
    titulo: "Oi, {nomeDela}.",
    subtitulo:
      "Um álbum do que a gente viveu, guardado com carinho. Terminou de boa e fica aqui como lembrança boa.",
    textoBotao: "Começar",
    // Foto de fundo da capa (ex: "fotos/foto-01.jpg", "fotos/foto-07.jpg" ou "" para deixar sem foto)
    imagemFundo: "fotos/foto-01.jpg",
  },

  musica: {
    // Mude para true quando quiser ativar uma música de fundo
    ativada: false,

    // Tipo: "mp3" (arquivo na pasta musica/) ou "spotify" (link de uma faixa do Spotify)
    tipo: "mp3",

    // Se usar "mp3": coloque o arquivo .mp3 dentro da pasta "musica/" e aponte o nome aqui
    arquivo: "musica/lofi.mp3",
    titulo: "Lo-fi para ouvir devagar",
    artista: "Trilha ambiente",

    // Se usar "spotify": cole aqui o link normal da música no Spotify
    // Exemplo: "https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC"
    spotifyUrl: "",

    // Se true, começa a tocar suavemente assim que ela apertar "Começar" (funciona para mp3)
    tocarAoIniciar: true,
  },

  linhaDoTempo: {
    etiqueta: "01 • Memórias",
    titulo: "Como tudo foi acontecendo",
    intro:
      "Antes de ver as fotos, quis lembrar um pouco de como foi cada fase da gente.",
    itens: [
      {
        data: "Fevereiro",
        titulo: "Quando a gente começou a se aproximar",
        descricao:
          "Tudo começou ali no Carnaval. Nos primeiros rolês que a gente deu juntos, eu já percebi de cara o quanto era fácil conversar contigo. Não tinha peso nem esforço, era só muito bom e leve estar por perto.",
      },
      {
        data: "Março",
        titulo: "O dia em que caiu a ficha",
        descricao:
          "Foi num dia tranquilo, sem nada muito planejado, só a gente conversando sem ver a hora passar. Ali no meio do papo eu olhei para você e percebi que já não era mais só interesse. Eu tinha me apaixonado de verdade.",
      },
      {
        data: "Junho",
        titulo: "A saudade e a certeza",
        descricao:
          "Quando você foi pro Rio, eu senti muito a sua falta e a saudade bateu forte. Foi nessa fase também que a gente decidiu assumir o namoro e postar no Instagram. Fiquei feliz demais nesse dia, foi uma das coisas mais bonitas que já vivi e eu senti que estava num amor de verdade.",
      },
      {
        data: "Agosto e Setembro",
        titulo: "A leveza da nossa rotina",
        descricao:
          "Depois que você voltou, o que eu mais gostava nem eram só as saídas diferentes, mas os dias normais contigo. Fosse para estudar, sair com a sua família ou não fazer nada demais, estar do seu lado deixava qualquer dia comum muito melhor.",
      },
    ],
    textoBotao: "Ver nossas fotos",
  },

  galeria: {
    etiqueta: "02 • Instantes",
    titulo: "Alguns pedaços bons do que vivemos",
    intro: "Toque em qualquer foto se quiser ver em tela cheia.",
    // Fotos importadas e otimizadas de Downloads (há também foto-07, foto-11 e foto-13 na pasta fotos/)
    fotos: [
      {
        imagem: "fotos/foto-01.jpg",
        data: "Fevereiro",
        titulo: "No aniversário do seu amigo no Balacoolbar",
        legenda:
          "Eu lembro bem do quanto você estava linda e estilosa nesse dia. Sinceramente, acho que foi uma das vezes em que te vi mais bonita.",
      },
      {
        imagem: "fotos/foto-02.jpg",
        data: "Fevereiro",
        titulo: "Parque do Utinga",
        legenda:
          "Nós dois juntos no Parque do Utinga. Foi muito legal e leve, adorei passar esse dia com você.",
      },
      {
        imagem: "fotos/foto-03.jpg",
        data: "Março",
        titulo: "Praça da República",
        legenda:
          "Quando a gente saiu para conversar, comer sushi e tomar uma água de coco na Praça da República. Foi nesse dia que eu me apaixonei por você.",
      },
      {
        imagem: "fotos/foto-04.jpg",
        data: "Junho",
        titulo: "Antes de você viajar pro RJ",
        legenda:
          "Pouco antes da sua viagem pro Rio. Eu guardo essa lembrança com muito carinho, adorava te ver assim feliz, principalmente quando eu ficava beijando a sua testa, o seu rosto e o seu nariz.",
      },
      {
        imagem: "fotos/foto-05.jpg",
        data: "Junho",
        titulo: "Descansando na sua casa",
        legenda:
          "A gente dormindo juntos na sua casa. Até nos momentos mais calmos, estar do seu lado já bastava. E eu adorava esse teu travesseiro e o teu ursinho também.",
      },
      {
        imagem: "fotos/foto-06.jpg",
        data: "Junho",
        titulo: "Na Copa do Mundo",
        legenda:
          "Nós dois estávamos muito lindos nesse dia, principalmente você. Gosto demais dessa foto nossa.",
      },
      {
        imagem: "fotos/foto-14.jpg",
        data: "Junho",
        titulo: "Encostadinha no meu ombro",
        legenda:
          "Eu adorava te ver assim, com esse sorriso tranquilo e encostada no meu ombro. Gostava demais desses momentos.",
      },
      {
        imagem: "fotos/foto-08.jpg",
        data: "Junho",
        titulo: "Quando assumimos o namoro",
        legenda:
          "O dia em que a gente assumiu nosso namoro. Essa noite eu nunca vou esquecer, você ficou perfeita nesse vestido, muito linda mesmo.",
      },
      {
        imagem: "fotos/foto-13.jpg",
        data: "Junho",
        titulo: "Comemorando o aniversário da Yasmim",
        legenda:
          "Depois a gente foi pro aniversário da Yasmim na Pulse curtir um pouquinho.",
      },
      {
        imagem: "fotos/foto-09.jpg",
        data: "Agosto",
        titulo: "Estudando na Usina",
        legenda:
          "Logo quando você voltou do RJ e a gente foi estudar juntos na Usina. Esse dia foi muito especial para mim, gostei muito de ficar contigo lá. Até dia de estudo ficava bom com você.",
      },
      {
        imagem: "fotos/foto-12.jpg",
        data: "Agosto",
        titulo: "Shopping com a sua avó",
        legenda:
          "Quando a gente saiu com a sua avó pro shopping. Além do passeio ter sido ótimo, você estava uma gata.",
      },
      {
        imagem: "fotos/foto-15.jpg",
        data: "Agosto",
        titulo: "A foto com seu sobrinho kkkkk",
        legenda:
          "Gostei muito desse dia. Esse passeio no shopping foi completo e cheio de sorrisos, deu para guardar no coração.",
      },
      {
        imagem: "fotos/foto-10.jpg",
        data: "Setembro",
        titulo: "Você sendo você",
        legenda:
          "Esse seu jeito espontâneo que sempre me arrancou um sorriso fácil.",
      },
      {
        imagem: "fotos/foto-16.jpg",
        data: "Na Usina",
        titulo: "Toda feliz com a eleição kkkkk",
        legenda:
          "Quando a gente foi na Usina e você estava toda feliz com a eleição do Lula. Essa foto sua está muito engraçada e eu adoro.",
      },
      {
        imagem: "fotos/foto-17.jpg",
        data: "Antes da pausa",
        titulo: "Do nosso jeitinho",
        legenda:
          "Alguns dias antes de a gente se separar, bem no nosso jeitinho leve e sem filtro nenhum.",
      },
      {
        imagem: "fotos/casa-01.jpg",
        data: "Aqui em casa",
        titulo: "Quando você veio aqui em casa",
        legenda:
          "Você veio aqui pra gente tentar se resolver. Não deu, mas foi bom demais ter você aqui de novo.",
      },
      {
        imagem: "fotos/casa-02.jpg",
        data: "Aqui em casa",
        titulo: "Carinho do mesmo jeito",
        legenda:
          "Mesmo sem a gente se acertar naquele dia, ficou o carinho e foi um momento leve.",
      },
      {
        imagem: "fotos/mercado-02.jpg",
        data: "Ontem",
        titulo: "Nossa última conversa, no mercado",
        legenda:
          "Ontem a gente foi no mercado e teve nossa última conversa. A gente tava brigado, se acertou e ficou tudo de boa.",
      },
      {
        imagem: "fotos/mercado-03.jpg",
        data: "Ontem",
        titulo: "Nós dois lindos como sempre",
      },
      {
        imagem: "fotos/mercado-04.jpg",
        data: "Ontem",
        titulo: "Você admirando meu bíceps",
      },
      {
        imagem: "fotos/mercado-05.jpg",
        data: "Ontem",
        titulo: "A última foto",
        legenda: "A nossa última foto juntos. Leve, tranquila e do nosso jeito.",
      },
    ],
    textoBotao: "Uma lembrança nossa",
  },

  retratos: {
    etiqueta: "03 • Só você",
    titulo: "Fotos tuas que eu gosto muito",
    intro: "Eu gosto muito dessas fotos tuas. Eu perdi as outras que eu tinha (sim, perdi KKKK), então essas foram as que eu consegui encontrar.",
    fotos: [
      { imagem: "fotos/ela-02.jpg", legenda: "Esse sorriso e esse rosto que me enfeitiçaram" },
      { imagem: "fotos/ela-03.jpg", legenda: "Muito linda nessa foto. Perfeita." },
    ],
  },

  danca: {
    etiqueta: "04 • Nossa dança",
    titulo: "Agarradinhos no chuveiro",
    intro: "Aperta o play e deixa tocar.",
    // Texto que aparece embaixo da música
    legenda:
      "Fiz essa animação da gente dançando agarradinho no banheiro, do jeito que eu lembro. Acho que era essa a música que tava tocando. Se não era essa, era uma bem parecida.",
    // Link normal da música no Spotify (aparece como player embaixo da animação)
    // Player do YouTube (toca a música inteira, desde o começo, sem precisar de conta)
    youtubeId: "AcDYTcTXtI8",
    spotifyUrl: "https://open.spotify.com/track/5n0CTysih20NYdT2S0Wpe8",
    // Segunda música, embaixo da primeira
    musicaExtra: {
      youtubeId: "5COwRYGAavg",
      spotifyUrl: "https://open.spotify.com/track/24bOiXGnWfwged0gg0LemU",
      titulo: "Onde Anda Você, Toquinho e Vinicius de Moraes",
      legenda:
        "Essa é outra que eu gosto muito. Lembro muito de você. Lembro muito da gente, na verdade.",
    },
  },

  aviso: {
    titulo: "Antes de entrar",
    texto:
      "Eu removi o monitoramento do site. Pode ver tranquila, no teu tempo, e mostrar pra tua mãe se quiser. Só não vai chorar no final, hein? KKKK",
    textoBotao: "Entrar",
  },

  fechamento: {
    texto:
      "Foi bom de verdade. Fica aqui guardado como um capítulo bonito, inteiro e bem terminado. Cada um segue o seu caminho, livre e leve. E se a vida fizer a gente se encontrar de novo um dia, a gente se encontra.",
  },

  rodape: {
    texto: "{nomeDela} e {seuNome} • um capítulo bonito",
  },
};
