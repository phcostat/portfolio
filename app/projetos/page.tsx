import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Projetos • Laboratório de Pedro Henrique',
  description: 'Seleção de repositórios, experimentos e estudos aplicados por Pedro Henrique Costa Teixeira.',
}

type Repo = {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  topics?: string[]
  pushed_at: string
}

const labFocus = [
  {
    title: 'Sites completos',
    text: 'Aplicações responsivas que nascem de wireframes próprios e ganham vida em HTML, CSS e TypeScript.',
  },
  {
    title: 'APIs e bancos',
    text: 'Rotas em Java/PHP integradas a MySQL, com scripts de seed e consultas otimizadas.',
  },
  {
    title: 'Jogos e lógicas',
    text: 'Motores simples para validar conceitos de física, IA básica e fluxo de estados.',
  },
]

const studyCases = [
  {
    title: 'Sistema escolar integrado',
    stack: 'Java • MySQL • JSP',
    detail: 'Automação de matrículas, diário de classe e relatórios PDF.',
  },
  {
    title: 'Portal cultural do Vale do Aço',
    stack: 'PHP • Tailwind • MySQL',
    detail: 'CMS leve para divulgar eventos e conectar artistas locais.',
  },
  {
    title: 'Game educacional de lógica',
    stack: 'JavaScript • Canvas',
    detail: 'Mini puzzles para reforçar algoritmos e matemática discreta.',
  },
]

const cefoodsContexts = ['faculdades', 'shoppings', 'rodoviárias', 'food parks', 'aeroportos']

function coverGradient(seed: number) {
  const hue = (seed * 37) % 360
  const secondHue = (hue + 35) % 360
  return `linear-gradient(135deg, hsl(${hue} 70% 55%), hsl(${secondHue} 75% 45%))`
}

async function getRepos(): Promise<Repo[]> {
  try {
    const res = await fetch('https://api.github.com/users/phcostat/repos?sort=updated', {
      next: { revalidate: 3600 },
      headers: {
        Accept: 'application/vnd.github+json',
      },
    })

    if (!res.ok) {
      console.error('Falha ao buscar repositórios', res.status)
      return []
    }

    return res.json()
  } catch (error) {
    console.error('Erro ao buscar repositórios', error)
    return []
  }
}

export default async function ProjetosPage() {
  const repos = await getRepos()
  const highlighted = repos.slice(0, 8)

  return (
    <div className="space-y-16">
      <section className="glass-panel rounded-[32px] border px-8 py-10">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[var(--text-secondary)]">Laboratório</p>
        <h1 className="mt-4 text-4xl font-semibold text-balance">
          Coleção viva de projetos que conectam meu aprendizado técnico com problemas reais do cotidiano.
        </h1>
        <p className="mt-4 text-sm text-[var(--text-secondary)]">
          Cada repositório nasce de uma pergunta: como levar lógica, estética e dados para contextos práticos? O resultado são ferramentas para escolas, experimentos de jogos, APIs de estudo e automações que organizam rotinas.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {labFocus.map((card) => (
          <div key={card.title} className="glass-panel floating-card rounded-3xl border px-6 py-6">
            <p className="text-sm font-semibold uppercase tracking-widest text-[var(--text-secondary)]">{card.title}</p>
            <p className="mt-3 text-sm text-[var(--text-secondary)]">{card.text}</p>
          </div>
        ))}
      </section>

      <section className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.4em] text-[var(--text-secondary)]">GitHub vivo</span>
            <h2 className="mt-2 text-3xl font-semibold">Repositorios recentes</h2>
          </div>
          <a
            className="text-sm font-semibold text-[var(--accent-2)] transition hover:underline"
            href="https://github.com/phcostat?tab=repositories"
            target="_blank"
            rel="noreferrer"
          >
            Ver perfil completo →
          </a>
        </div>
        {highlighted.length === 0 ? (
          <div className="glass-panel rounded-3xl border px-6 py-12 text-center">
            <p className="text-lg font-semibold">Sem dados agora</p>
            <p className="text-sm text-[var(--text-secondary)]">A API do GitHub limitou as requisições. Recarregue em alguns instantes.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {highlighted.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="repo-card glass-panel floating-card group relative flex flex-col gap-4 overflow-hidden rounded-3xl border px-6 py-6"
              >
                <div className="repo-card__base flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-semibold">{repo.name}</p>
                    <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-secondary)]">
                      {repo.language ?? 'Multi-stack'}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {repo.description ?? 'Projeto em evolução com foco em boas práticas e DX.'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(repo.topics ?? []).slice(0, 4).map((topic) => (
                      <span key={topic} className="rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--text-secondary)]">
                        {topic}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                    <p>Atualizado em {new Date(repo.pushed_at).toLocaleDateString('pt-BR')}</p>
                    <span className="font-semibold">Ver no GitHub →</span>
                  </div>
                </div>
                <div className="repo-card__hover">
                  <div className="repo-card__cover" style={{ backgroundImage: coverGradient(repo.id) }}>
                    <span>{repo.name.slice(0, 2).toUpperCase()}</span>
                  </div>
                  <div className="repo-card__details">
                    <p className="repo-card__details-title">{repo.name}</p>
                    <p className="repo-card__details-desc">
                      {repo.description ?? 'Projeto em evolução com foco em boas práticas e DX.'}
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>

      <section className="project-spotlight">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[var(--text-secondary)]">Meu principal projeto de 2025</p>
          <h2 className="mt-4 text-3xl font-semibold text-balance">ProjetoCefoods — plataforma de integração para praças de alimentação</h2>
          <p className="mt-4 text-sm text-[var(--text-secondary)]">
            Desenvolvi o ProjetoCefoods para provas reais de integração entre restaurantes, usuários e gestão logística. O produto se adapta a diferentes ambientes, garantindo cadastros rápidos, cardápios padronizados e pedidos sincronizados em múltiplos pontos de venda — foi com ele que conquistei meu estágio como Técnico em Desenvolvimento de Sistemas.
          </p>
          <ul className="project-spotlight__list">
            {cefoodsContexts.map((context) => (
              <li key={context}>
                <span>•</span> Implantação plugável em {context}
              </li>
            ))}
          </ul>
          <a
            href="https://github.com/phcostat/projetocefoods"
            target="_blank"
            rel="noreferrer"
            className="project-spotlight__cta mt-6"
          >
            Ver repositório completo →
          </a>
        </div>
        <div className="project-spotlight__media">
          <span className="project-spotlight__chip">
            <span aria-hidden>🚀</span> Integração modular
          </span>
          <p className="text-lg font-semibold text-[var(--text-primary)]">Orquestra cardápios, mesas, pedidos e dashboards.</p>
          <p className="text-sm text-[var(--text-secondary)]">
            Scripts personalizáveis permitem habilitar modos específicos para universidades, terminais rodoviários ou parques gastronômicos sem reescrever fluxos.
          </p>
          <div className="mt-auto grid gap-3 text-sm text-[var(--text-secondary)]">
            <div className="flex items-center gap-2">
              <span aria-hidden>🛠️</span>
              Stack: PHP, MySQL, Tailwind, autenticação multi-nível
            </div>
            <div className="flex items-center gap-2">
              <span aria-hidden>📦</span>
              Entregas: painéis de lojista, fila em tempo real, relatórios.
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-[var(--text-secondary)]">Estudos guiados</span>
          <div className="h-px flex-1 bg-[var(--border)]" />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {studyCases.map((item) => (
            <div key={item.title} className="glass-panel rounded-3xl border px-6 py-6">
              <p className="text-sm font-semibold uppercase tracking-widest text-[var(--text-secondary)]">{item.stack}</p>
              <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="glass-panel rounded-[32px] border px-8 py-10 text-center">
        <p className="text-2xl font-semibold">Quer um estudo de caso completo?</p>
        <p className="mt-3 text-sm text-[var(--text-secondary)]">
          Posso compartilhar repositórios privados, protótipos de jogos e detalhar arquiteturas sob NDA. Entre em contato e alinhamos como exponenciar o seu produto.
        </p>
        <a
          href="mailto:phcostat@gmail.com"
          className="mt-6 inline-flex items-center justify-center rounded-full border border-[var(--border)] px-6 py-3 text-sm font-semibold uppercase tracking-widest text-[var(--text-secondary)] transition hover:border-[var(--accent-2)] hover:text-[var(--accent-2)]"
        >
          Solicitar apresentação
        </a>
      </section>
    </div>
  )
}
