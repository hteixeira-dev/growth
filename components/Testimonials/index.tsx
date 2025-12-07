// components/Testimonials/index.tsx
"use client";

import { useRef, useState } from "react";

type Review = {
  id: number;
  author: string;
  daysAgo: number;
  rating: number;
  text: string;
};

const REVIEWS: Review[] = [
  {
    id: 1,
    author: "Igor Reis",
    daysAgo: 10,
    rating: 5,
    text:
      "Excelente produto, esse whey é ótimo por conta da qualidade do material e, principalmente, do gosto que é ótimo!",
  },
  {
    id: 2,
    author: "Anita Kaisa",
    daysAgo: 1,
    rating: 5,
    text:
      "Comprei o whey para experimentar algo novo, mas vou continuar comprando. Os sabores são muito bons e a qualidade é ótima.",
  },
  {
    id: 3,
    author: "Gorgonoid",
    daysAgo: 3,
    rating: 5,
    text:
      "O Whey da Growth tem excelente custo-benefício e, a menos que você tenha intolerância à lactose, é uma ótima fonte de proteínas.",
  },
  {
    id: 4,
    author: "Cliente Verificado",
    daysAgo: 5,
    rating: 5,
    text:
      "Percebi melhor recuperação pós-treino e zero desconforto. Mistura fácil e sabor agradável.",
  },
];

export default function Testimonials() {
  const [progress, setProgress] = useState(0);
  const scrollRefDesktop = useRef<HTMLDivElement | null>(null);
  const dragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);


  const updateProgress = (el: HTMLDivElement) => {
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) {
      setProgress(0);
      return;
    }
    setProgress((el.scrollLeft / max) * 100);
  };

  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    updateProgress(e.currentTarget);
  };

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget as HTMLDivElement;
    dragging.current = true;
    startX.current = e.clientX;
    scrollStart.current = el.scrollLeft;
    el.setPointerCapture(e.pointerId);
  };

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    const el = e.currentTarget as HTMLDivElement;
    e.preventDefault();
    el.scrollLeft = scrollStart.current - (e.clientX - startX.current);
    updateProgress(el);
  };

  const onUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget as HTMLDivElement;
    dragging.current = false;
    try {
      el.releasePointerCapture(e.pointerId);
    } catch {}
  };

  const renderStars = (n: number) => {
    const total = 5;
    const stars = Array.from({ length: total }, (_, i) => (
      <span key={i} aria-hidden className={i < n ? "text-[#e11d48]" : "text-[#ddd]"}>
        ★
      </span>
    ));
    return <div className="mt-4 text-[18px] leading-none" aria-label={`${n} de 5 estrelas`}>{stars}</div>;
  };


  const handleArrow = (dir: "prev" | "next") => {
    const el = scrollRefDesktop.current;
    if (!el) return;
    const delta = dir === "next" ? el.clientWidth * 0.9 : -el.clientWidth * 0.9;
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <>
    <section className="bg-[#121212] text-white w-full pb-24 xl:pb-32 select-none">
      <div className="w-full px-4 xl:px-56 pt-4 xl:pt-10">
        <div>
          <h2 className="block lg:hidden text-[22px] font-extrabold uppercase leading-tight">
            <span className="block">O que dizem sobre</span>
            <span className="block">o whey protein da</span>
            <span className="block">Growth</span>
          </h2>

          <h2 className="hidden lg:block text-2xl font-extrabold uppercase">
            O que dizem sobre o nosso whey protein
          </h2>

          <div className="mt-4 flex items-center">
            <div className="relative flex-1 h-[2px] bg-[#666]">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-[#666]" />
            </div>
          </div>
        </div>

        {/* área do carrossel */}
        <div className="mt-12 lg:mt-14">
          {/* DESKTOP */}
          <div className="hidden lg:flex items-center justify-center gap-8 py-4 min-h-[420px]">
            <button
              type="button"
              onClick={() => handleArrow("prev")}
              className="h-12 w-12 flex items-center justify-center text-[32px] hover:text-neutral-300 transition cursor-pointer"
            >
              ‹
            </button>

            <div className="flex-1 flex justify-center">
              <div className="max-w-[1180px] w-full">
                <div
                  ref={scrollRefDesktop}
                  className="overflow-x-auto overflow-y-visible touch-pan-x cursor-grab active:cursor-grabbing"
                  style={{ scrollbarWidth: "none" }}
                  onScroll={onScroll}
                  onPointerDown={onDown}
                  onPointerMove={onMove}
                  onPointerUp={onUp}
                  onPointerCancel={onUp}
                  onPointerLeave={(e) => dragging.current && onUp(e)}
                >
                  <div className="flex gap-8 py-1">
                    {REVIEWS.map((r) => (
                      <article
                        key={r.id}
                        className="bg-white text-black rounded-[24px] flex-shrink-0 px-7 pt-6 pb-7 shadow-[0_16px_28px_rgba(0,0,0,0.5)] relative w-[370px]"
                      >
                        <p className="text-[15px] leading-relaxed text-[#121212]">{r.text}</p>
                        {renderStars(r.rating)}
                        <div className="absolute left-8 bottom-1 w-5 h-5 bg-white rotate-45" />
                        <div className="mt-5 flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-black/10 flex items-center justify-center text-xs font-bold">
                            {r.author.split(" ").map((s) => s[0]).slice(0, 2).join("")}
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm font-semibold">{r.author}</span>
                            <span className="text-xs text-[#666]">{r.daysAgo} dias atrás</span>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleArrow("next")}
              className="h-12 w-12 flex items-center justify-center text-[32px] hover:text-neutral-300 transition cursor-pointer"
            >
              ›
            </button>
          </div>

          {/* MOBILE */}
          <div className="lg:hidden py-2 min-h-[380px]">
            <div className="flex justify-center">
              <div className="w-full max-w-[440px]">
                <div
                  className="overflow-x-auto overflow-y-visible touch-pan-x cursor-grab active:cursor-grabbing"
                  style={{ scrollbarWidth: "none" }}
                  onScroll={onScroll}
                  onPointerDown={onDown}
                  onPointerMove={onMove}
                  onPointerUp={onUp}
                  onPointerCancel={onUp}
                  onPointerLeave={(e) => dragging.current && onUp(e)}
                >
                  <div className="flex gap-7 py-1">
                    {REVIEWS.map((r) => (
                      <article
                        key={r.id}
                        className="bg-white text-black rounded-[24px] flex-shrink-0 px-7 pt-6 pb-7 shadow-[0_16px_28px_rgba(0,0,0,0.5)] relative w-[88%] max-w-[390px]"
                      >
                        <p className="text-[15px] leading-relaxed text-[#121212]">{r.text}</p>
                        {renderStars(r.rating)}
                        <div className="absolute left-8 bottom-1 w-5 h-5 bg-white rotate-45" />
                        <div className="mt-5 flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-black/10 flex items-center justify-center text-xs font-bold">
                            {r.author.split(" ").map((s) => s[0]).slice(0, 2).join("")}
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm font-semibold">{r.author}</span>
                            <span className="text-xs text-[#666]">{r.daysAgo} dias atrás</span>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* barra de progresso */}
        <div className="mt-10 flex justify-center">
          <div className="w-40 h-1.5 rounded-full bg-[#555] overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </section>

    </>
  );
}

export function CustomerReviews() {
  const [customerReviews, setCustomerReviews] = useState<
    { id: number; author: string; verified: boolean; date: string; rating: number; text: string; helpfulCount: number }[]
  >([
    { id: 1, author: "Meridiana g.", verified: true, date: "27/11/2025", rating: 4, text: "É bom mas Achei muito doce.", helpfulCount: 12 },
    { id: 2, author: "CLAUDIA A.", verified: true, date: "27/11/2025", rating: 5, text: "Gostoso e não é enjoativo. Adoro misturar com banana e granola.", helpfulCount: 34 },
    { id: 3, author: "Patrícia T.", verified: true, date: "27/11/2025", rating: 5, text: "Boa qualidade e preço justo", helpfulCount: 21 },
    { id: 4, author: "João M.", verified: true, date: "27/11/2025", rating: 5, text: "Entrega rápida e produto honesto.", helpfulCount: 7 },
  ]);

  const renderStarsLocal = (n: number) => {
    const total = 5;
    const stars = Array.from({ length: total }, (_, i) => (
      <span key={i} aria-hidden className={i < n ? "text-[#e11d48]" : "text-[#ddd]"}>
        ★
      </span>
    ));
    return <div className="inline-block text-[18px] leading-none" aria-label={`${n} de 5 estrelas`}>{stars}</div>;
  };

  const handleHelpfulClick = (id: number) => {
    setCustomerReviews((prev) => prev.map((r) => (r.id === id ? { ...r, helpfulCount: r.helpfulCount + 1 } : r)));
  };

  const TOTAL_REVIEWS = 107800;
  const AVERAGE_RATING = 4.8;
  const RATING_DISTRIBUTION = [
    { label: 5, value: 80 },
    { label: 4, value: 15 },
    { label: 3, value: 4 },
    { label: 2, value: 1 },
    { label: 1, value: 0 },
  ];

  return (
    <section className="bg-[#121212] text-white w-full pb-24 pt-20 xl:pb-32 select-none">
      <div className="w-full px-4 xl:px-56">
        <div className="mt-4">
          <h2 className="text-2xl font-extrabold uppercase">Avaliações dos clientes</h2>
          <div className="mt-4 flex items-center">
            <div className="relative flex-1 h-[2px] bg-[#666]">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-[#666]" />
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div>
            <p className="text-sm text-white/70">Total de Avaliações</p>
            <p className="mt-2 text-5xl font-extrabold">{(TOTAL_REVIEWS / 1000).toFixed(1)}k</p>
          </div>
          <div>
            <p className="text-sm text-white/70">Classificação Média</p>
            <div className="mt-2 flex items-center gap-3">
              <span className="text-5xl font-extrabold">{AVERAGE_RATING}</span>
              <div className="text-[18px]">{renderStarsLocal(Math.round(AVERAGE_RATING))}</div>
            </div>
          </div>
          <div>
            <div className="space-y-1.5">
              {RATING_DISTRIBUTION.map((r) => (
                <div key={r.label} className="flex items-center gap-2">
                  <span className="w-4 text-right text-sm">{r.label}</span>
                  <div className="flex-1 h-2 rounded bg-white/10">
                    <div className="h-full rounded bg-white" style={{ width: `${r.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 space-y-10">
          {customerReviews.map((r) => (
            <div key={r.id} className="border-t border-white/10 pt-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded bg-white/10" aria-label="avatar" />
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <span className="font-semibold uppercase tracking-wide">{r.author}</span>
                    {r.verified && (
                      <span className="px-2 py-0.5 text-xs rounded bg-green-600/80">Compra Verificada</span>
                    )}
                    <span className="ml-auto text-sm text-white/60">{r.date}</span>
                  </div>
                  <div className="mt-2 text-[18px]">{renderStarsLocal(r.rating)}</div>
                  <p className="mt-2 text-[16px] leading-relaxed">{r.text}</p>
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => handleHelpfulClick(r.id)}
                      className="px-3 py-1.5 rounded bg-white text-black text-sm font-semibold hover:bg-neutral-200 transition"
                      aria-label="Marcar avaliação como útil"
                    >
                      Útil <span className="ml-1">👍</span> <span className="ml-1">{r.helpfulCount}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col lg:flex-row gap-4 lg:gap-6 justify-center">
          <button type="button" className="px-5 py-2 rounded border border-white text-white hover:bg-white/10 transition">
            Carregar mais avaliações
          </button>
          <button type="button" className="px-5 py-2 rounded border border-white text-white hover:bg-white/10 transition">
            Criar uma avaliação
          </button>
        </div>
      </div>
    </section>
  );
}
