import Image from "next/image";

const destaques = [
  {
    title: "Treino inteligente",
    description:
      "Estrutura moderna, acompanhamento profissional e planos pensados para evoluir com segurança.",
  },
  {
    title: "Ambiente completo",
    description:
      "Ventilação reforçada e espaços organizados para deixar sua rotina mais prática.",
  },
  {
    title: "Resultados reais",
    description:
      "Rotinas para hipertrofia, emagrecimento, condicionamento e performance no seu ritmo.",
  },
];

const modalidades = [
  {
    title: "Musculação",
    description: "Equipamentos completos para força, hipertrofia e evolução constante.",
    image: "/maxima9.jpg",
  },
  {
    title: "Dança",
    description: "Aulas dinâmicas para gastar energia e treinar com ritmo e leveza.",
    image: "/maxima2.jpg",
  },
  {
    title: "Capoeira",
    description: "Movimento, técnica e cultura em uma modalidade intensa e envolvente.",
    image: "/maxima5.jpg",
  },
  {
    title: "Funcional",
    description: "Treinos completos para condicionamento, mobilidade e performance.",
    image: "/maxima4.jpg",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#0a0a0a] text-white">
      <section className="relative isolate mx-auto w-full max-w-7xl px-4 py-6 sm:px-8 sm:py-8 lg:px-12">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(255,122,24,0.25),transparent_38%),linear-gradient(135deg,#000000_0%,#0f0f0f_45%,#171717_100%)]" />
        <div className="absolute left-0 top-24 -z-10 h-72 w-72 rounded-full bg-[#ff6a00]/20 blur-3xl" />
        <div className="absolute right-0 bottom-12 -z-10 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mb-8 overflow-hidden rounded-4xl border border-white/10 sm:mb-10">
          <Image
            src="/maxima0.jpg"
            alt="Ambiente da academia Maxima Fit"
            width={1600}
            height={900}
            priority
            className="h-40 w-full object-cover sm:h-52 lg:h-68"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/25 to-transparent" />
        </div>

        <div className="grid items-center gap-8 sm:gap-10">
          <div className="space-y-6 sm:space-y-8">
            

            <div className="space-y-4 sm:space-y-5">
              
              <h1 className="max-w-3xl text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Sua melhor versão começa aqui.
              </h1>
              <p className="max-w-2xl text-sm leading-6 text-white/75 sm:text-base sm:leading-7 lg:text-lg">
                Viva no seu Modo Máximo. Viva Maxima Fit.
Aqui acreditamos que o fitness deve ser inclusivo, motivador e focado na qualidade de vida. Nossa missão é proporcionar um ambiente acolhedor e seguro para que tanto iniciantes quanto atletas avançados se sintam de casa.

Com uma estrutura planejada para o seu conforto, oferecemos vestiários completos, excelente ventilação e acompanhamento profissional de perto para garantir que cada movimento te leve mais longe. Venha fazer uma aula experimental e descubra o que significa treinar com rendimento máximo!
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center rounded-full bg-[#ff6a00] px-5 py-2 text-sm font-bold text-black">
                Energia premium
              </span>
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm font-semibold text-white">
                Visual 100% institucional
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur sm:p-5">
                <p className="text-2xl font-black leading-tight text-[#ff8a2a] sm:text-3xl">De 6 a 21hrs</p>
                <p className="mt-2 text-sm text-white/70">Apoio e suporte para sua rotina.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur sm:p-5">
                <p className="text-2xl font-black text-[#ff8a2a] sm:text-3xl">100%</p>
                <p className="mt-2 text-sm text-white/70">Foco em performance e constância.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur sm:p-5">
                <p className="text-2xl font-black text-[#ff8a2a] sm:text-3xl">+3</p>
                <p className="mt-2 text-sm text-white/70">Áreas de treino integradas.</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      <section id="estrutura" className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="grid gap-6 md:grid-cols-3">
          {destaques.map((item) => (
            <article
              key={item.title}
              className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:-translate-y-1 hover:border-[#ff6a00]/40 hover:bg-white/10 sm:p-7"
            >
              <div className="mb-5 h-12 w-12 rounded-2xl bg-[#ff6a00]" />
              <h2 className="text-xl font-bold text-white">{item.title}</h2>
              <p className="mt-3 leading-7 text-white/70">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-12 sm:px-8 sm:pb-16 lg:px-12">
        <div className="mb-8 flex flex-col gap-3">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#ff8a2a]">
            Modalidades
          </p>
          <h2 className="text-2xl font-black text-white sm:text-4xl">
            Escolha como você quer treinar.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {modalidades.map((item) => (
            <article
              key={item.title}
              className="group overflow-hidden rounded-4xl border border-white/10 bg-white/5 backdrop-blur transition hover:-translate-y-1 hover:border-[#ff6a00]/50"
            >
              <div className="relative h-48 sm:h-56">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1280px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#ff8a2a]">
                    Aula
                  </p>
                  <h3 className="mt-2 text-xl font-black text-white sm:text-2xl">{item.title}</h3>
                </div>
              </div>
              <div className="p-4 sm:p-5">
                <p className="leading-7 text-white/70">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-8 sm:pb-12 lg:px-12">
        <div className="overflow-hidden rounded-4xl border border-white/10 bg-white/5">
          <div className="grid md:grid-cols-2">
            <div className="relative h-56 sm:h-64 md:h-full md:min-h-80">
              <Image
                src="/maxima7.jpg"
                alt="Treino Maxima Fit"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent md:bg-linear-to-r" />
            </div>
            <div className="flex flex-col justify-center gap-4 p-6 sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#ff8a2a]">
                Destaque
              </p>
              <h2 className="text-2xl font-black text-white sm:text-4xl">
                Comece nossos planos
              </h2>
              <p className="max-w-xl text-sm leading-6 text-white/75 sm:text-base">
                Fale conosco e encontre o melhor plano para seus objetivos.
              </p>
              <a
                href="https://wa.me/5535998238486?text=Oi%2C%20quero%20comecar%20um%20plano%20na%20Maxima%20Fit"
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex w-fit items-center justify-center rounded-full bg-[#ff6a00] px-6 py-3 text-sm font-bold text-black transition hover:bg-[#ff7f26]"
              >
                Fale conosco
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-8 sm:pb-14 lg:px-12">
        <div className="rounded-4xl border border-[#ff6a00]/40 bg-black/40 p-6 text-center backdrop-blur sm:p-8">
          
          <p className="mx-auto mt-3 max-w-2xl text-white/75">
            Fale com a equipe da Maxima Fit e tire suas duvidas direto no WhatsApp.
          </p>
          
        </div>
      </section>
    </main>
  );
}
