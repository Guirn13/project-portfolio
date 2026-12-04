export type GithubProject = {
  name: string
  tagline: string
  language: string
  stack: string[]
  context: string
  decisions: string
  challenges: string
  results: string
  href?: string
  demoHref?: string
}

export const githubProjects: GithubProject[] = [
  {
    name: 'Bot Financeiro para WhatsApp + Plataforma Web',
    tagline:
      'Assistente pessoal de gastos via WhatsApp integrado a um dashboard web com cartões, faturas e limites.',
    language: 'Node.js & TypeScript',
    stack: ['Node.js', 'React', 'TypeScript', 'Supabase', 'Firebase Auth', 'Hexagonal'],
    context:
      'Registrar despesas em planilhas ou apps complexos gera atrito no dia a dia. O objetivo foi permitir lançamentos em segundos pelo WhatsApp em linguagem natural, consolidados em uma plataforma web.',
    decisions:
      'Estruturado como monorepo (npm workspaces) com Arquitetura Hexagonal no backend, isolando entidades, casos de uso e portas dos adaptadores de WhatsApp, HTTP, Firebase e Supabase.',
    challenges:
      'Interpretar mensagens em linguagem natural, dividir compras parceladas com precisão em centavos, respeitar fuso horário de São Paulo nos resumos e vincular contas WhatsApp/Web com segurança.',
    results:
      'Domínio 100% testável em memória com 106 testes automatizados passando (node:test), build web limpo e alertas automáticos de limite mensal.',
    href: 'https://github.com/Guirn13/bot-wpp-finance',
  },
  {
    name: 'StudioCam',
    tagline:
      'App desktop Windows de aprimoramento de webcam em tempo real com IA (GPU DirectML), fundo virtual e câmera virtual.',
    language: 'Python',
    stack: ['Python', 'PySide6', 'OpenCV', 'MediaPipe', 'ONNX DirectML', 'Clean Architecture'],
    context:
      'Webcams convencionais sofrem com ruído, baixa nitidez e enquadramento estático em reuniões e lives, sem exigir hardware dedicado caro.',
    decisions:
      'Separação estrita em Clean Architecture entre domínio puro (core/ sem dependência de UI) e interface Qt6 (ui/), usando Strategy para filtros e Repository para presets em JSON.',
    challenges:
      'Manter fluidez em tempo real combinando denoise, super-resolução via GPU DirectML, segmentação de fundo e auto-framing facial sem travar a thread da interface.',
    results:
      'Pipeline modular em QThread com descarte de frames atrasados, saída OBS Virtual Camera compatível com Zoom/Meet/Teams/Discord, presets persistidos e testes unitários no core.',
    href: 'https://github.com/Guirn13/StudioCam',
  },
  {
    name: 'PC Boost Studio',
    tagline:
      'Utilitário desktop Windows para otimização de desempenho, memória RAM, serviços, limpeza e jogos com backup.',
    language: 'C# / .NET 8',
    stack: ['.NET 8', 'C#', 'WPF', 'Fluent/Mica', 'MVVM', 'GitHub Actions'],
    context:
      'Ajustar registro, serviços, inicialização e planos de energia no Windows costuma ser fragmentado e arriscado sem ponto de restauração.',
    decisions:
      'Arquitetura MVVM com CommunityToolkit.Mvvm, interface Fluent/Mica com WPF-UI, serviços especializados por responsabilidade e pipeline de CI no GitHub Actions.',
    challenges:
      'Executar operações administrativas do Windows (WMI, serviços e registro) com segurança, feedback claro ao usuário e geração de executável portátil self-contained.',
    results:
      'Aplicação desktop completa com módulo de Backup e Restauração integrado, detecção automática de jogos (Game Booster) e script automatizado de publicação/assinatura.',
    href: 'https://github.com/Guirn13/pc-boost-studio',
  },
  {
    name: 'Futebol de Botão',
    tagline:
      'Jogo web de futebol de mesa com física 2D em tempo real, IA adversária, formações táticas e modo torneio.',
    language: 'TypeScript',
    stack: ['React 18', 'TypeScript', 'Matter.js', 'HTML5 Canvas', 'Vite', 'Feature-Based'],
    context:
      'Recriar a experiência clássica do futebol de botão no navegador com física realista de colisões, escolha de clubes/formações e partidas rápidas contra IA ou em torneio eliminatório.',
    decisions:
      'Arquitetura baseada em features (match, menu, tactics, tournament), separando a engine de física (Matter.js), renderização em Canvas 2D e lógica de IA dos componentes React de HUD e placar.',
    challenges:
      'Calibrar atrito, restituição e colisões dos botões com a bola no Matter.js, sincronizar o loop de jogo com o estado do React sem perda de FPS e adaptar a viewport para desktop e mobile.',
    results:
      'Jogo completo publicado na Vercel com modo torneio (chaveamento até o campeão), editor de formações táticas, tela cheia e aviso de orientação para dispositivos móveis.',
    href: 'https://github.com/Guirn13/futebol-de-mesa',
    demoHref: 'https://futebol-de-mesa-tau.vercel.app',
  },
  {
    name: 'Portfólio Técnico (guirn.com.br)',
    tagline:
      'Aplicação web pessoal com estudos de caso de projetos e artigos técnicos em Markdown.',
    language: 'TypeScript',
    stack: ['React 19', 'TypeScript', 'Vite', 'Chakra UI', 'TanStack Router'],
    context:
      'Apresentar projetos e decisões de engenharia de forma clara para recrutadores e tech leads em menos de um minuto.',
    decisions:
      'Arquitetura baseada em features (core/, features/, shared/), roteamento tipado com TanStack Router e renderização estática de artigos técnicos em Markdown.',
    challenges:
      'Manter a interface rápida, responsiva e fácil de evoluir sem acoplamento entre páginas de perfil, blog e estudos de caso.',
    results:
      'Deploy contínuo na Vercel em domínio próprio (guirn.com.br) com carregamento rápido e documentação direta da arquitetura no próprio blog.',
    href: 'https://github.com/Guirn13/project-portfolio',
    demoHref: 'https://guirn.com.br',
  },
  {
    name: 'Calculadora de IMC',
    tagline:
      'Aplicação web para cálculo e classificação do IMC com validação tipada de formulários.',
    language: 'TypeScript',
    stack: ['React', 'TypeScript', 'Vite', 'Chakra UI', 'Formik', 'Yup'],
    context:
      'Criar um fluxo simples e confiável para cálculo do Índice de Massa Corporal com prevenção de entradas inválidas.',
    decisions:
      'Uso de Formik + Yup para validação declarativa de schema e componentização separada entre formulário de entrada e exibição da classificação.',
    challenges:
      'Garantir feedback imediato de erros de digitação e classificação clara das faixas de IMC em telas mobile e desktop.',
    results:
      'Interface responsiva, código enxuto e fácil manutenção com separação clara entre regras de validação e apresentação.',
    href: 'https://github.com/Guirn13/calculadora-imc',
  },
]
