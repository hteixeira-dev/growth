"use client";

import Image from "next/image";

export default function Diferenciais() {
  return (
    <section className="bg-[#121212] text-white w-full py-12 xl:py-20">
      <div className="w-full px-4 xl:px-56">
        {/* MOBILE TITLE */}
        <h2 className="font-extrabold uppercase leading-tight text-[26px] max-w-[330px] xl:hidden">
          <span className="block">
            Os <span className="text-[#d11919]">3 diferenciais</span>
          </span>
          <span className="block">que fazem o whey</span>
          <span className="block">da growth disparar</span>
          <span className="block">na frente</span>
        </h2>

        {/* DESKTOP TITLE */}
        <h2 className="hidden xl:block font-extrabold uppercase leading-tight text-[38px] max-w-[1000px]">
          <span className="block">
            Os <span className="text-[#d11919]">3 diferenciais</span> que fazem o whey
          </span>
          <span className="block">da Growth disparar na frente</span>
        </h2>

        {/* MOBILE SUBTITLE */}
        <p className="mt-4 text-[15px] leading-relaxed max-w-[400px] xl:hidden">
          Saiba os 3 diferenciais que tornam o Whey da Growth uma escolha
          imbatível: pureza comprovada, custo-benefício superior e uma fórmula
          rica em aminoácidos para acelerar seus resultados.
        </p>

        {/* DESKTOP SUBTITLE */}
        <p className="hidden xl:block mt-6 text-lg leading-relaxed max-w-[900px] opacity-90">
          Saiba os 3 diferenciais que tornam o Whey da Growth uma escolha
          imbatível: pureza comprovada, custo-benefício superior e uma fórmula
          rica em aminoácidos para acelerar seus resultados.
        </p>

        {/* GRID */}
        <div className="mt-10 xl:mt-16 grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* CARD 1 */}
          <div className="bg-[#1b1b1b] rounded-[22px] overflow-hidden shadow-xl relative w-full max-w-[360px] mx-auto xl:max-w-none">
            <div className="relative w-full h-[240px] xl:h-[360px]">
              <Image
                src="/Diferenciais/1.png"
                alt="Diferencial 1"
                fill
                className="object-cover"
              />
            </div>

            <div className="absolute bottom-5 left-5">
              <h3 className="text-white font-extrabold uppercase leading-tight text-[14px] xl:text-[18px]">
                <span className="block">Transparência</span>
                <span className="block">e qualidade</span>
                <span className="block">comprovada</span>
              </h3>

              <span className="block text-white font-extrabold mt-2 text-[26px] xl:text-[34px]">
                01
              </span>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="bg-[#1b1b1b] rounded-[22px] overflow-hidden shadow-xl relative w-full max-w-[360px] mx-auto xl:max-w-none">
            <div className="relative w-full h-[240px] xl:h-[360px]">
              <Image
                src="/Diferenciais/2.png"
                alt="Diferencial 2"
                fill
                className="object-cover"
              />
            </div>

            <div className="absolute bottom-5 left-5">
              <h3 className="text-white font-extrabold uppercase leading-tight text-[14px] xl:text-[18px]">
                <span className="block">Custo-benefício</span>
                <span className="block">muito competitivo</span>
              </h3>

              <span className="block text-white font-extrabold mt-2 text-[26px] xl:text-[34px]">
                02
              </span>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="bg-[#1b1b1b] rounded-[22px] overflow-hidden shadow-xl relative w-full max-w-[360px] mx-auto xl:max-w-none">
            <div className="relative w-full h-[240px] xl:h-[360px]">
              <Image
                src="/Diferenciais/3.png"
                alt="Diferencial 3"
                fill
                className="object-cover"
              />
            </div>

            <div className="absolute bottom-5 left-5">
              <h3 className="text-white font-extrabold uppercase leading-tight text-[14px] xl:text-[18px]">
                <span className="block">Alta concentração</span>
                <span className="block">de aminoácidos</span>
                <span className="block">essenciais (BCAA)</span>
              </h3>

              <span className="block text-white font-extrabold mt-2 text-[26px] xl:text-[34px]">
                03
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
