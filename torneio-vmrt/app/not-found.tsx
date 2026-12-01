import { Pill } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <section className="relative isolate flex min-h-[70dvh] flex-col items-start justify-end overflow-hidden rounded-[2.5rem] bg-ink p-8 text-white md:p-14">
        <span aria-hidden="true" className="pattern-hex hex-drift fade-up absolute inset-x-0 bottom-0 -z-10 h-2/3 opacity-50" />
        <p aria-hidden="true" className="display tabular absolute -top-6 right-6 text-[12rem] font-extrabold leading-none text-brand md:text-[20rem]">
          404
        </p>
        <h1 className="text-5xl font-extrabold leading-[0.95] md:text-7xl">O robô saiu da linha.</h1>
        <p className="mt-5 max-w-lg text-lg text-white/70">
          Esta página não existe ou mudou de endereço. Que tal recalibrar a rota
          e voltar para o início?
        </p>
        <div className="mt-8">
          <Pill href="/">Voltar ao início</Pill>
        </div>
      </section>
    </main>
  );
}
