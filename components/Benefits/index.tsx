// components/Benefits/index.jsx
"use client";

const BENEFITS = [
  "As proteínas auxiliam na formação dos músculos e ossos.",
  "Alcance suas metas para consumo de proteínas de forma fácil e prática.",
  "Bem recomendado para dietas de definição.",
  "Alta quantidade de proteínas com baixo valor calórico.",
  "Pode ser usado em dietas de aumento de massa nuclear.",
];

export default function Benefits() {
  return (
    <section className="bg-[#121212] text-white w-full py-10 xl:py-14">
      <div className="w-full px-4 xl:px-56">
        {/* MOBILE TITLE */}
        <h2 className="xl:hidden text-[20px] font-extrabold uppercase leading-snug max-w-[340px]">
          <span className="block">WHEY PROTEIN CONCENTRADO DA</span>
          <span className="block">GROWTH É A FONTE DE PROTEÍNAS</span>
          <span className="block">MAIS ANABÓLICA DISPONÍVEL NO</span>
          <span className="block">MERCADO</span>
        </h2>

        {/* DESKTOP TITLE */}
        <h2 className="hidden xl:block text-[24px] font-extrabold uppercase leading-snug">
          Whey Protein Concentrado da Growth é a fonte de proteínas mais anabólica
          disponível no mercado
        </h2>

        {/* divider */}
        <div className="mt-4 flex items-center">
          <div className="relative flex-1 h-[2px] bg-[#666]">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-[#666]" />
          </div>
        </div>

        {/* MOBILE LIST */}
        <div className="mt-10 space-y-6 xl:hidden">
          {BENEFITS.map((text, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="mt-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#e02121]">
                <span className="text-sm">✓</span>
              </div>
              <p className="text-[15px] leading-relaxed text-white">{text}</p>
            </div>
          ))}
        </div>

        {/* DESKTOP LIST */}
        <div className="hidden xl:flex xl:mt-10 xl:gap-16">
          <div className="flex-1 space-y-7">
            {BENEFITS.slice(0, 3).map((text, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="mt-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#e02121]">
                  <span className="text-sm">✓</span>
                </div>
                <p className="text-[16px] leading-relaxed text-white">{text}</p>
              </div>
            ))}
          </div>

          <div className="flex-1 space-y-7">
            {BENEFITS.slice(3).map((text, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="mt-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#e02121]">
                  <span className="text-sm">✓</span>
                </div>
                <p className="text-[16px] leading-relaxed text-white">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
