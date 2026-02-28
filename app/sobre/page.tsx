import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Sobre • Pedro Henrique Costa Teixeira',
  description: 'Biografia, metodologia e trajetória profissional do técnico em Desenvolvimento de Sistemas Pedro Henrique Costa Teixeira.',
}

const identity = [
  {
    title: 'Raiz técnica',
    text: 'Técnico em Desenvolvimento de Sistemas pelo CEFET-MG (campus Timóteo). Aprendi a desenhar algoritmos desde o nível mais baixo até integrações web completas.',
  },
  {
    title: 'Laboratório criativo',
    text: 'Transformei exercícios acadêmicos em sites, programas e jogos que levam lógica para problemas reais — de automação escolar a experiências educacionais interativas.',
  },
  {
    title: 'Visão de organismo',
    text: 'Trato cada software como um corpo vivo: conecto dados, pessoas e rotina para otimizar o funcionamento de todo o sistema.',
  },
]

const skillPillars = [
  {
    topic: 'Web full-stack',
    stack: 'HTML, CSS, JavaScript, TypeScript, Next.js, PHP',
    detail: 'Interfaces performáticas com design system autoral e acessibilidade aplicada.',
  },
  {
    topic: 'Back-end e lógica',
    stack: 'Java, algoritmos, MySQL, modelagem de dados',
    detail: 'APIs consistentes, queries otimizadas e correção de bugs críticos com testes.',
  },
  {
    topic: 'Experimentos interativos',
    stack: 'Games 2D, microserviços, automações',
    detail: 'Protótipos que validam hipóteses com usuários reais e métricas claras.',
  },
]

const journey = [
  {
    period: '2024',
    title: 'Projetos de conclusão CEFET-MG',
    summary: 'Liderança em squads estudantis construindo plataformas educacionais, dashboards administrativos e jogos educativos.',
    outcome: 'Entrega de três soluções integradas com documentação completa.',
  },
  {
    period: '2023',
    title: 'Estágio em laboratórios de inovação',
    summary: 'Automação de rotinas internas com PHP/JavaScript, integração com MySQL e deploy orientado a métricas.',
    outcome: 'Redução de 40% do tempo em processos operacionais.',
  },
  {
    period: '2021 — 2022',
    title: 'Foco em algoritmos e jogos',
    summary: 'Criação de engines simples em Java e JavaScript para fixar estruturas de dados, física básica e arquitetura de cena.',
    outcome: 'Base sólida para raciocínio lógico e refatoração contínua.',
  },
]

const toolbelt = [
  'HTML & CSS avançados',
  'JavaScript • TypeScript',
  'Java • POO • Spring basics',
  'PHP • Laravel starter',
  'MySQL e modelagem relacional',
  'Next.js 15 e App Router',
  'Design systems responsivos',
  'Testes de lógica e correção de algoritmos',
]

const mindset = [
  {
    heading: 'Integração prática',
    body: 'Busco cenários cotidianos para validar cada linha de código. Não basta funcionar — precisa dialogar com o usuário final e com o restante do ecossistema.',
  },
  {
    heading: 'Documentação didática',
    body: 'Traduzo requisitos técnicos em roteiros e fluxos visuais para que qualquer integrante do time compreenda e evolua o projeto.',
  },
  {
    heading: 'Curadoria contínua',
    body: 'Reviso periodicamente meus próprios projetos, aplicando novas técnicas de performance, segurança e UX.',
  },
]

export default function SobrePage() {
  return (
    <div className="space-y-16">
      <section className="glass-panel rounded-[32px] border px-8 py-10">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[var(--text-secondary)]">Sobre mim</p>
        <h1 className="mt-4 text-4xl font-semibold text-balance">
          Sou Pedro Henrique Costa Teixeira, 18 anos, técnico em Desenvolvimento de Sistemas formado pelo CEFET-MG (campus Timóteo). Uso programação para otimizar o funcionamento de qualquer organismo — seja uma escola, uma empresa ou um projeto pessoal.
        </h1>
        <p className="mt-4 text-sm text-[var(--text-secondary)]">
          Minha formação uniu lógica, banco de dados, POO e desenvolvimento web. A partir dela, criei produtos que conectam tecnologia ao cotidiano: sistemas administrativos, portais de conteúdo, jogos educacionais e scripts de automação que reduzem esforço humano.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {identity.map((item) => (
          <div key={item.title} className="glass-panel floating-card rounded-3xl border px-6 py-6">
            <p className="text-sm font-semibold uppercase tracking-widest text-[var(--text-secondary)]">{item.title}</p>
            <p className="mt-3 text-sm text-[var(--text-secondary)]">{item.text}</p>
          </div>
        ))}
      </section>

      <section className="space-y-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-[var(--text-secondary)]">Habilidades aplicadas</span>
          <div className="h-px flex-1 bg-[var(--border)]" />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {skillPillars.map((pillar) => (
            <div key={pillar.topic} className="glass-panel rounded-3xl border px-6 py-6">
              <h3 className="text-xl font-semibold">{pillar.topic}</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{pillar.stack}</p>
              <p className="mt-3 text-sm text-[var(--text-secondary)]">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-[var(--text-secondary)]">Trajetória</span>
          <div className="h-px flex-1 bg-[var(--border)]" />
        </div>
        <div className="space-y-6">
          {journey.map((step) => (
            <div key={step.title} className="glass-panel floating-card rounded-3xl border px-6 py-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold uppercase tracking-[0.4em] text-[var(--text-secondary)]">{step.period}</p>
                <p className="text-sm text-[var(--text-secondary)]">{step.outcome}</p>
              </div>
              <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{step.summary}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-[var(--text-secondary)]">Ferramentas favoritas</span>
          <div className="h-px flex-1 bg-[var(--border)]" />
        </div>
        <div className="glass-panel rounded-[32px] border px-6 py-6">
          <div className="flex flex-wrap gap-3">
            {toolbelt.map((tool) => (
              <span key={tool} className="glass-panel rounded-full border px-4 py-2 text-sm text-[var(--text-secondary)]">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-[var(--text-secondary)]">Mentalidade</span>
          <div className="h-px flex-1 bg-[var(--border)]" />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {mindset.map((item) => (
            <div key={item.heading} className="glass-panel rounded-3xl border px-6 py-6">
              <p className="text-sm font-semibold uppercase tracking-widest text-[var(--text-secondary)]">{item.heading}</p>
              <p className="mt-3 text-sm text-[var(--text-secondary)]">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="glass-panel rounded-[32px] border px-8 py-10 text-center">
        <p className="text-2xl font-semibold">Quer levar esse olhar sistêmico para o seu produto?</p>
        <p className="mt-3 text-sm text-[var(--text-secondary)]">
          Estou aberto a oportunidades de estágio avançado, posições júnior e desafios freelance. Vamos construir algo que una lógica sólida e impacto humano.
        </p>
        <Link href="mailto:phcostat@gmail.com" className="mt-6 inline-flex items-center justify-center rounded-full border border-[var(--border)] px-6 py-3 text-sm font-semibold uppercase tracking-widest text-[var(--text-secondary)] transition hover:border-[var(--accent-2)] hover:text-[var(--accent-2)]">
          Enviar e-mail
        </Link>
      </section>
    </div>
  )
}
