// components/Faq/index.jsx
"use client";

import { useState } from "react";

const BASE_FAQS = [
  { id: 1, question: "O que é Whey Protein?" },
  { id: 2, question: "Whey Protein Concentrado engorda?" },
  { id: 3, question: "Como tomar Whey Concentrado" },
  { id: 4, question: "Whey Protein aumenta o volume muscular?" },
  { id: 5, question: "Horários indicados para consumir Whey Protein" },
  { id: 6, question: "Quantidade ideal de Whey Protein" },
  { id: 7, question: "O Whey Protein tem alguma relação com a acne?" },
];

const EXTRA_FAQS = [
  { id: 101, question: "Pergunta teste 1" },
  { id: 102, question: "Pergunta teste 2" },
  { id: 103, question: "Pergunta teste 3" },
  { id: 104, question: "Pergunta teste 4" },
];

const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec commodo, quam in aliquet auctor, risus risus feugiat ipsum, sed vulputate quam lectus at turpis. Sed dignissim, urna at tempus ultrices, turpis mi malesuada nunc, vitae faucibus nunc est non ipsum.";

export default function Faq() {
  const [openIds, setOpenIds] = useState<number[]>([]);
  const [showAll, setShowAll] = useState(false);

  const faqsToRender = showAll ? [...BASE_FAQS, ...EXTRA_FAQS] : BASE_FAQS;

  const toggleFaq = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleLoadMore = () => {
    setShowAll(true);
  };

  return (
    <section className="bg-[#121212] text-white w-full py-12 xl:py-20">
      <div className="w-full px-4 xl:px-56">
        {/* MOBILE TITLE */}
        <div className="xl:hidden">
          <h2 className="font-extrabold uppercase leading-tight text-[24px] max-w-[320px]">
            <span className="block">Dúvidas frequentes</span>
            <span className="block">sobre whey protein:</span>
          </h2>

          <p className="mt-3 text-[13px] leading-relaxed max-w-[360px] opacity-90 uppercase tracking-[0.04em]">
            Respondemos algumas dúvidas frequentes sobre o whey protein e sua
            utilização. Veja!
          </p>
        </div>

        {/* DESKTOP TITLE */}
        <div className="hidden xl:block">
          <h2 className="font-extrabold uppercase leading-tight text-[26px]">
            <span className="block">Dúvidas frequentes sobre whey protein:</span>
          </h2>

          <p className="mt-2 text-[12px] leading-relaxed max-w-[520px] opacity-90 uppercase tracking-[0.08em]">
            Respondemos algumas dúvidas frequentes sobre o whey protein e sua
            utilização. Veja!
          </p>
        </div>

        {/* DIVIDER */}
        <div className="mt-4 flex items-center">
          <div className="relative flex-1 h-[2px] bg-[#666666]">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-[#666666]" />
          </div>
        </div>

        {/* FAQ LIST */}
        <div className="mt-8 xl:mt-10 space-y-4 max-w-[1100px] mx-auto">
          {faqsToRender.map((faq) => {
            const isOpen = openIds.includes(faq.id);

            return (
              <div
                key={faq.id}
                className="bg-[#f3f3f3] text-black rounded-[10px] shadow-[0_10px_24px_rgba(0,0,0,0.35)] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex items-center justify-between px-4 xl:px-6 h-[64px] xl:h-[60px] text-left"
                >
                  <span className="font-extrabold uppercase text-[13px] xl:text-[14px] leading-snug">
                    {faq.question}
                  </span>
                  <span className="ml-4 flex h-8 w-8 items-center justify-center text-xl select-none">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-4 xl:px-6 pb-4 pt-0 text-[13px] xl:text-sm leading-relaxed border-top border-[#e0e0e0] border-t">
                    {LOREM}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* LOAD MORE */}
        <div className="mt-10 flex justify-center">
          {!showAll && (
            <button
              type="button"
              onClick={handleLoadMore}
              className="h-11 px-10 rounded-md border border-white text-[11px] font-semibold uppercase tracking-[0.12em] hover:bg-white/10 transition cursor-pointer"
            >
              Carregar mais
            </button>
          )}

          {showAll && (
            <button
              type="button"
              className="h-11 px-10 rounded-md border border-white text-[11px] font-semibold uppercase tracking-[0.12em] opacity-60 cursor-default"
              disabled
            >
              Nenhuma dúvida extra
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
