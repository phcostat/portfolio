import Link from 'next/link'
import Image from 'next/image'

const stats = [
  { label: 'Nome completo', value: 'Pedro H. C. Teixeira', detail: '18 anos • MG' },
  { label: 'Formação', value: 'Téc. Desenvolvimento de Sistemas', detail: 'CEFET-MG • Campus Timóteo' },
  { label: 'Stacks dominadas', value: '8+', detail: 'HTML, CSS, JS, Java, PHP, MySQL, TS...' },
]

const highlightCards = [
  {
    title: 'Sobre mim',
    description: 'Minha trajetória, pilares e visão de carreira narrados com profundidade.',
    href: '/sobre',
    cta: 'Ler manifesto',
    icon: '🧾',
  },
  {
    title: 'Laboratório de projetos',
    description: 'Repositórios comentados, experimentos com jogos e sistemas completos.',
    href: '/projetos',
    cta: 'Explorar agora',
    icon: '🧪',
  },
  {
    title: 'Mentorias e convites',
    description: 'Parcerias para squads híbridos, freelas estratégicos e talks.',
    href: '/#contato',
    cta: 'Vamos conversar',
    icon: '🤝',
  },
]

const principles = [
  {
    title: 'Algoritmos com propósito',
    text: 'Uso lógica para destravar gargalos reais — de fluxos administrativos a experiências interativas.',
    icon: '🧠',
  },
  {
    title: 'Estética funcional',
    text: 'Interfaces bonitas só fazem sentido quando ampliam compreensão e acessibilidade.',
    icon: '🎨',
  },
  {
    title: 'Integração cotidiana',
    text: 'Tecnologia conversa com a rotina: dashboards enxutos, automações e produtos que respiram o usuário.',
    icon: '🔌',
  },
]

const contactCards = [
  {
    title: 'E-mail',
    description: 'Retorno em até 24h com próximos passos claros.',
    href: 'mailto:peh.costa11@gmail.com',
    cta: 'Enviar mensagem',
    icon: '✉️',
  },
  {
    title: 'LinkedIn',
    description: 'Conteúdo sobre carreira e tecnologia com foco no Vale do Aço.',
    href: 'https://www.linkedin.com/in/pedro-teixeira-12852a2b9',
    cta: 'Conectar',
    icon: '🔗',
  },
  {
    title: 'GitHub',
    description: 'Projetos abertos, protótipos de jogos e APIs didáticas.',
    href: 'https://github.com/phcostat',
    cta: '@phcostat',
    icon: '💾',
  },
]

const holoReadings = [
  { label: 'Status', value: 'Online • 2026' },
  { label: 'Função', value: 'Dev. de Sistemas' },
  { label: 'Apelido', value: 'PH' },
]

const heroBadges = [
  { icon: '📍', text: 'Vale do Aço • MG' },
  { icon: '🎓', text: 'CEFET-MG • Campus Timóteo' },
  { icon: '🕹️', text: 'Game dev & web full-stack' },
]

export default function Home() {
  return (
    <div className="relative space-y-16" id="inicio">
      <section className="hero-stage rounded-[48px] border px-8 py-12 shadow-[0_35px_70px_rgba(5,10,20,0.45)]">
        <div className="hero-grid"></div>
        <div className="hero-beam"></div>
        <div className="hero-beam"></div>
        <div className="scanline-overlay"></div>
        <div className="relative z-10 grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="flex flex-col gap-8 text-balance">
            <div className="signature-panel">
              <div className="signature-panel__name">
                <span>Pedro Henrique</span>
                <span>Costa Teixeira</span>
              </div>
              <div className="signature-panel__monogram" aria-hidden>
                PH
                <span className="signature-panel__pulse" />
              </div>
            </div>
            <p className="hero-eyebrow text-xs font-semibold uppercase tracking-[0.6em]">
              Técnico em Desenvolvimento de Sistemas · CEFET-MG · Campus Timóteo
            </p>
            <p className="hero-body text-base max-w-2xl">
              Tecnologia é meu idioma para melhorar o cotidiano. Conecto HTML, CSS, JavaScript, Java, PHP, TypeScript e MySQL para orquestrar sites, jogos e sistemas que reduzem atrito e fazem as pessoas sentirem o impacto na prática.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/sobre"
                className="hero-cta hero-cta--ghost"
              >
                Manifesto completo
              </Link>
              <Link
                href="/projetos"
                className="hero-cta hero-cta--solid"
              >
                Laboratório ativo
              </Link>
            </div>
            <ul className="hero-badges">
              {heroBadges.map((badge) => (
                <li key={badge.text} className="hero-badge">
                  <span aria-hidden className="text-base">
                    {badge.icon}
                  </span>
                  {badge.text}
                </li>
              ))}
            </ul>
            <div className="grid gap-6 sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="stat-card text-center">
                  <p className="stat-card__value">{stat.value}</p>
                  <p className="stat-card__label">{stat.label}</p>
                  <p className="stat-card__detail">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="holo-card">
              <div className="holo-card__core">
                <div className="holo-card__image">
                  <Image
                    src="https://github.com/phcostat.png"
                    alt="Retrato de Pedro Henrique Costa Teixeira"
                    width={420}
                    height={420}
                    className="h-full w-full object-cover"
                    priority
                  />
                  <span className="holo-card__tag">PH</span>
                </div>
                <div className="holo-card__readings">
                  {holoReadings.map((reading) => (
                    <div key={reading.label}>
                      <p className="holo-card__reading-label">{reading.label}</p>
                      <p className="holo-card__reading-value">{reading.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="grid gap-4">
              {principles.map((item) => (
                <div key={item.title} className="circuit-chip">
                  <p className="hero-note flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.35em]">
                    <span aria-hidden className="text-lg">
                      {item.icon}
                    </span>
                    {item.title}
                  </p>
                  <p className="hero-body text-sm leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-[var(--text-secondary)]">Explorar</span>
          <div className="h-px flex-1 bg-[var(--border)]" />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {highlightCards.map((card) => (
            <Link key={card.title} href={card.href} className="glass-panel floating-card group flex flex-col gap-4 rounded-3xl border px-6 py-6 transition-transform">
              <div className="flex items-center justify-between">
                <p className="text-xl font-semibold">{card.title}</p>
                <span aria-hidden className="text-2xl">
                  {card.icon}
                </span>
              </div>
              <p className="text-sm text-[var(--text-secondary)]">{card.description}</p>
              <span className="flex items-center gap-2 text-sm font-semibold text-[var(--accent-2)]">
                {card.cta}
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="glass-panel rounded-[32px] border px-8 py-10">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[var(--text-secondary)]">Pensamento construtivo</p>
        <p className="mt-4 text-2xl font-semibold text-balance">
          Minha formação técnica me deu domínio de algoritmos e banco de dados, mas minha curiosidade me ensinou a enxergar cada sistema como um organismo vivo. Quando desenho um site, jogo ou automação, penso em como aquela solução conecta departamentos, acelera decisões e melhora o dia de alguém.
        </p>
        <p className="mt-4 text-sm text-[var(--text-secondary)]">
          Hoje aplico esse olhar em squads multidisciplinares, prototipando rápido e validando hipóteses antes de escalar. Se a dor é complexa, eu decomponho em fluxos claros; se o contexto é caótico, traduzo em interfaces objetivas e instrumentadas.
        </p>
      </section>

      <section className="anchor-target space-y-8" id="contato">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-[var(--text-secondary)]">Contato</span>
          <div className="h-px flex-1 bg-[var(--border)]" />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {contactCards.map((card) => (
            <a
              key={card.title}
              href={card.href}
              target={card.href.startsWith('http') ? '_blank' : undefined}
              rel={card.href.startsWith('http') ? 'noreferrer' : undefined}
              className="glass-panel floating-card flex flex-col gap-4 rounded-3xl border px-6 py-6"
            >
              <span className="text-3xl" aria-hidden>
                {card.icon}
              </span>
              <div>
                <p className="text-lg font-semibold">{card.title}</p>
                <p className="text-sm text-[var(--text-secondary)]">{card.description}</p>
              </div>
              <span className="text-sm font-semibold text-[var(--accent-2)]">{card.cta}</span>
            </a>
          ))}
        </div>
        <div className="glass-panel rounded-[32px] border px-6 py-10 text-center">
          <p className="text-2xl font-semibold">Pronto para destravar o próximo capítulo?</p>
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            Traga o contexto, eu levo o caderno de algoritmos, o Figma e o deploy automatizado.
          </p>
        </div>
      </section>
    </div>
  )
}