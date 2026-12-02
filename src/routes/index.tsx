import { createFileRoute } from "@tanstack/react-router";

const WHATSAPP = "https://wa.me/5500000000000";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Advogado Previdenciário | Moura & Valente Advocacia" },
      { name: "description", content: "Aposentadoria, BPC/LOAS, auxílio-doença, pensão por morte e revisão de benefícios do INSS. Fale com um advogado previdenciário." },
      { property: "og:title", content: "Advogado Previdenciário | Moura & Valente Advocacia" },
      { property: "og:description", content: "Seu benefício do INSS com quem entende do assunto. Análise do seu caso sem compromisso." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const servicos = [
  { t: "Aposentadorias", d: "Por idade, tempo de contribuição, especial e da pessoa com deficiência. Calculamos a regra mais vantajosa para você." },
  { t: "BPC / LOAS", d: "Benefício para idosos acima de 65 anos e pessoas com deficiência de baixa renda." },
  { t: "Auxílio por incapacidade", d: "Auxílio-doença e aposentadoria por invalidez, inclusive após perícia negada." },
  { t: "Pensão por morte", d: "Garantia do benefício para cônjuges, companheiros e filhos do segurado." },
  { t: "Revisão de benefícios", d: "Análise do valor que você recebe para corrigir erros de cálculo do INSS." },
  { t: "Benefício negado", d: "Recurso administrativo e ação judicial quando o INSS indefere o seu pedido." },
];

const passos = [
  { n: "01", t: "Conversa inicial", d: "Você conta sua situação pelo WhatsApp ou no escritório." },
  { n: "02", t: "Análise do CNIS", d: "Estudamos seu histórico de contribuições e documentos." },
  { n: "03", t: "Estratégia", d: "Indicamos o melhor caminho: pedido no INSS, recurso ou ação." },
  { n: "04", t: "Acompanhamento", d: "Cuidamos de tudo e mantemos você informado até a decisão." },
];

const faq = [
  { q: "Quanto custa a primeira análise?", a: "A primeira conversa e a análise inicial do caso não têm custo." },
  { q: "Meu benefício foi negado. Ainda dá para conseguir?", a: "Sim. Muitos pedidos negados são revertidos com recurso ou ação judicial bem fundamentados." },
  { q: "Atendem pessoas de outras cidades?", a: "Sim. Todo o atendimento pode ser feito online, com envio de documentos pelo WhatsApp." },
  { q: "Quais documentos preciso separar?", a: "Documento com foto, CPF, carteiras de trabalho, carnês de contribuição e, se houver, laudos médicos." },
];

function Cta({ children = "Falar no WhatsApp" }: { children?: string }) {
  return (
    <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-md bg-gold px-6 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90">
      {children}
    </a>
  );
}

function Index() {
  return (
    <div className="min-h-screen">
      <header className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
          <span className="font-display text-xl">Moura <span className="text-gold">&</span> Valente</span>
          <nav className="hidden gap-8 text-sm opacity-80 md:flex">
            <a href="#servicos">Áreas</a><a href="#como">Como funciona</a><a href="#duvidas">Dúvidas</a><a href="#contato">Contato</a>
          </nav>
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="shrink-0 rounded-md border border-gold px-4 py-2 text-sm text-gold">Agendar análise</a>
        </div>
      </header>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-24 pt-16 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold">Advocacia previdenciária</p>
            <h1 className="text-4xl leading-tight md:text-6xl">Seu direito ao INSS, conquistado com quem entende do assunto.</h1>
            <p className="mt-6 max-w-xl text-lg opacity-80">Aposentadoria, BPC/LOAS, auxílios e revisões. Analisamos seu caso e buscamos o melhor benefício para você e sua família.</p>
            <div className="mt-10 flex flex-wrap gap-4"><Cta>Quero analisar meu caso</Cta></div>
          </div>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-primary-foreground/15 bg-primary-foreground/15">
            {[["+1.200", "benefícios concedidos"], ["15 anos", "de experiência"], ["100%", "atendimento online"], ["Sem custo", "na primeira análise"]].map(([v, l]) => (
              <div key={l} className="bg-primary p-6"><dt className="font-display text-2xl text-gold">{v}</dt><dd className="mt-1 text-sm opacity-70">{l}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section id="servicos" className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="max-w-2xl text-3xl md:text-4xl">Como podemos ajudar</h2>
        <div className="mt-12 grid gap-px overflow-hidden rounded-md border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {servicos.map((s) => (
            <article key={s.t} className="bg-card p-8">
              <div className="mb-5 h-0.5 w-10 bg-gold" />
              <h3 className="text-xl">{s.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="como" className="bg-secondary">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="text-3xl md:text-4xl">Como funciona</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-4">
            {passos.map((p) => (
              <li key={p.n}><span className="font-display text-4xl text-gold">{p.n}</span><h3 className="mt-3 text-lg">{p.t}</h3><p className="mt-2 text-sm text-muted-foreground">{p.d}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section id="duvidas" className="mx-auto max-w-3xl px-6 py-24">
        <h2 className="text-3xl md:text-4xl">Dúvidas frequentes</h2>
        <div className="mt-10 divide-y border-y">
          {faq.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none justify-between gap-4 font-medium">{f.q}<span className="text-gold group-open:rotate-45 transition-transform">+</span></summary>
              <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="contato" className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-6 py-20 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl md:text-4xl">Não deixe seu benefício para depois.</h2>
            <p className="mt-3 opacity-80">Rua Exemplo, 123 — Centro · (00) 0000-0000 · contato@exemplo.com.br</p>
          </div>
          <Cta />
        </div>
        <p className="border-t border-primary-foreground/15 px-6 py-6 text-center text-xs opacity-60">© Moura & Valente Advocacia · OAB/UF 00.000</p>
      </section>
    </div>
  );
}
