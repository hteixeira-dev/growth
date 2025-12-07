// components/GrowthTop/index.jsx
"use client";

import Image from "next/image";

export default function GrowthTop() {
  return (
    <section className="bg-[#121212] text-white w-full py-12 xl:py-20">
      <div className="w-full px-4 xl:px-56">
        {/* MOBILE */}
        <div className="xl:hidden">
          <h2 className="font-extrabold uppercase leading-tight text-[28px] max-w-[320px]">
            <span className="block">
              A <span className="text-[#d11919]">Growth</span> te
            </span>
            <span className="block">leva ao topo!</span>
          </h2>

          <div className="mt-8 flex justify-center">
            <div className="relative w-full max-w-[320px] h-[500px]">
              <div className="absolute left-[-28px] top-10 w-[78%] h-[340px] bg-[#f3f3f3] rounded-[26px] rotate-[-3deg] shadow-[0_18px_40px_rgba(0,0,0,0.7)] overflow-hidden">
                <Image
                  src="/GrowthTop/1.png"
                  alt="Atleta Growth 1"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="absolute right-[-40px] top-32 w-[78%] h-[360px] bg-[#f3f3f3] rounded-[26px] rotate-[3deg] shadow-[0_22px_46px_rgba(0,0,0,0.9)] overflow-hidden">
                <Image
                  src="/GrowthTop/2.png"
                  alt="Atleta Growth 2"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <p className="mt-6 text-[15px] leading-relaxed max-w-[420px]">
            Prova disso são nossos atletas, que conquistaram o primeiro lugar com
            dedicação, performance e a suplementação certa ao lado deles. Cada
            vitória mostra que, com qualidade, consistência e o suporte da Growth,
            chegar ao topo deixa de ser sonho e vira resultado.
          </p>

          <div className="mt-7">
            <button
              type="button"
              className="w-full h-11 rounded-full bg-[#1fb637] text-[11px] font-semibold uppercase tracking-wide hover:bg-[#1aa130] transition cursor-pointer"
            >
              Adicionar whey protein ao carrinho
            </button>
          </div>
        </div>

        {/* DESKTOP */}
        <div className="hidden xl:flex items-center justify-between gap-16">
          <div className="w-[50%] max-w-[580px]">
            <h2 className="font-extrabold uppercase leading-tight text-[40px] xl:text-[44px]">
              <span className="block">
                A <span className="text-[#d11919]">Growth</span> te
              </span>
              <span className="block">leva ao topo!</span>
            </h2>

            <p className="mt-6 text-[16px] leading-relaxed max-w-[560px]">
              Prova disso são nossos atletas, que conquistaram o primeiro lugar
              com dedicação, performance e a suplementação certa ao lado deles.
              Cada vitória mostra que, com qualidade, consistência e o suporte da
              Growth, chegar ao topo deixa de ser sonho e vira resultado.
            </p>

            <div className="mt-8">
              <button
                type="button"
                className="h-11 px-10 rounded-full bg-[#1fb637] text-[11px] font-semibold uppercase tracking-wide hover:bg-[#1aa130] transition cursor-pointer"
              >
                Adicionar whey protein ao carrinho
              </button>
            </div>
          </div>

          <div className="w-[50%] flex justify-center">
            <div className="relative w-full max-w-[520px] h-[560px]">
              <div className="absolute left-[-10px] top-0 w-[70%] h-[380px] bg-[#f3f3f3] rounded-[28px] rotate-[-2deg] shadow-[0_22px_46px_rgba(0,0,0,0.85)] overflow-hidden">
                <Image
                  src="/GrowthTop/1.png"
                  alt="Atleta Growth 1"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="absolute right-[-35px] top-40 w-[72%] h-[420px] bg-[#f3f3f3] rounded-[28px] rotate-[2deg] shadow-[0_26px_56px_rgba(0,0,0,0.95)] overflow-hidden">
                <Image
                  src="/GrowthTop/2.png"
                  alt="Atleta Growth 2"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
