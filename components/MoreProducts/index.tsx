"use client";

import React from "react";
import Image from "next/image";

type Product = {
  id: number;
  name: string;
  description: string;
  price: string;
};

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "WHEY PROTEIN 90%",
    description: "Alimento suplementar em pó",
    price: "R$224,90",
  },
  {
    id: 2,
    name: "Whey Protein Hidrolisado",
    description: "Máximo desempenho com rápida absorção",
    price: "R$269,90",
  },
  {
    id: 3,
    name: "Creatina Monohidratada 250g",
    description: "Mais auxílio para seu crescimento muscular",
    price: "R$64,90",
  },
  {
    id: 4,
    name: "Multivitamínico (120 caps)",
    description: "Dose diária de micronutrientes",
    price: "R$47,90",
  },
];

const IMG_TUNE: Record<number, { mobileScale: number; desktopScale: number; offsetY: number }> = {
  1: { mobileScale: 1.34, desktopScale: 1.74, offsetY: -78 },
  2: { mobileScale: 1.28, desktopScale: 1.68, offsetY: -76 },
  3: { mobileScale: 1.2, desktopScale: 1.68, offsetY: -68 },
  4: { mobileScale: 1.36, desktopScale: 1.78, offsetY: -78 },
};

export default function MoreProducts() {
  return (
    <section className="bg-[#121212] text-white pb-24 xl:pb-32 select-none overflow-hidden">
      <div className="px-4 xl:px-56 pt-4 xl:pt-10">
        <div>
          <h2 className="block xl:hidden text-[22px] font-extrabold uppercase leading-tight">
            <span className="block">Conheça mais dos</span>
            <span className="block">nossos produtos:</span>
          </h2>

          <h2 className="hidden xl:block text-2xl font-extrabold uppercase">
            Conheça mais dos nossos produtos:
          </h2>

          <div className="mt-4 flex items-center">
            <div className="relative flex-1 h-[2px] bg-[#666]">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-[#666]" />
            </div>
          </div>
        </div>

        {/* MOBILE / TABLET (até 1279px) */}
        <div className="mt-28 xl:hidden">
          <div className="mb-4 flex items-center justify-center gap-2 text-white/90 text-sm uppercase font-semibold">
            <span>Mais produtos</span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/40">›</span>
          </div>
          <div className="grid grid-cols-2 gap-6 justify-items-center">
            {PRODUCTS.map((p) => (
              <article
                key={p.id}
                className="bg-[#f3f3f3] rounded-[26px] w-full max-w-[230px] min-h-[320px] px-4 pt-4 pb-3 text-black flex flex-col overflow-visible shadow-[0_18px_32px_rgba(0,0,0,0.65)] transition will-change-transform hover:-translate-y-[6px] hover:shadow-[0_26px_48px_rgba(0,0,0,0.55)]"
              >
                <div className="flex flex-col h-full">
                  <div
                    className="relative z-10 min-h-[220px] pointer-events-none drop-shadow-[0_16px_36px_rgba(0,0,0,0.55)]"
                    style={{
                      transform: `scale(${IMG_TUNE[p.id].mobileScale}) translateY(${IMG_TUNE[p.id].offsetY}px)`,
                      transformOrigin: "top center",
                    }}
                  >
                    <Image
                      src={`/MoreProducts/${p.id}.png`}
                      alt={p.name}
                      fill
                      sizes="(max-width: 1279px) 230px, 230px"
                      className="object-contain object-top"
                      priority={p.id === 1}
                    />
                  </div>

                  <div className="min-h-[44px] pb-0 text-center">
                    <h3 className="text-[13px] font-extrabold uppercase leading-tight">
                      {p.name}
                    </h3>
                    <p className="mt-1 text-[11px] text-[#666] leading-snug">
                      {p.description}
                    </p>
                  </div>

                  <div className="mt-0.5 flex items-center justify-between">
                    <span className="text-[18px] font-black leading-none">{p.price}</span>
                    <button className="h-9 w-9 rounded-full bg-black flex items-center justify-center hover:bg-neutral-900 transition" aria-label="Ver produto">
                      <span className="text-white text-sm">↘</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-center">
            <button type="button" className="px-4 h-9 rounded-md border border-white/30 text-white/90 text-xs uppercase tracking-wide">Ver mais produtos ›</button>
          </div>
        </div>

      {/* DESKTOP (1280px+) */}
      <div className="hidden xl:grid mt-40 gap-20 grid-cols-4 justify-items-center">
        {PRODUCTS.map((p) => (
            <article
              key={p.id}
              className="bg-[#f3f3f3] rounded-[32px] w-full max-w-[260px] px-6 pt-6 pb-6 text-black flex flex-col overflow-visible shadow-[0_22px_40px_rgba(0,0,0,0.7)] min-h-[360px] transition will-change-transform hover:-translate-y-[8px] hover:shadow-[0_30px_56px_rgba(0,0,0,0.6)] active:scale-[0.98] cursor-pointer"
            >
              <div className="flex flex-col h-full">
                <div
                  className="relative z-10 min-h-[200px] pointer-events-none drop-shadow-[0_18px_40px_rgba(0,0,0,0.6)]"
                  style={{
                    transform: `scale(${IMG_TUNE[p.id].desktopScale}) translateY(${IMG_TUNE[p.id].offsetY}px)`,
                    transformOrigin: "top center",
                  }}
                >
                  <Image
                    src={`/MoreProducts/${p.id}.png`}
                    alt={p.name}
                    fill
                    sizes="(min-width: 1280px) 260px, 260px"
                    className="object-contain object-top"
                  />
                </div>

                <div className="min-h-[60px] pb-0">
                  <h3 className="text-sm font-extrabold uppercase leading-tight">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-[14px] text-[#666] leading-snug">
                    {p.description}
                  </p>
                </div>

                <div className="mt-0.5 flex items-center justify-between">
                  <span className="text-[20px] font-black leading-none">{p.price}</span>
                  <button className="h-9 w-9 rounded-full bg-black flex items-center justify-center hover:bg-neutral-900 transition">
                    <span className="text-white text-sm">↘</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
