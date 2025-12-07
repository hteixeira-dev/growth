// components/Footer/index.jsx
"use client";

import Image from "next/image";

const NAV_ITEMS = ["Central", "Produtos", "Segurança"];

const SOCIALS = [
  { id: "instagram", label: "Instagram", src: "/Footer/instagram.png" },
  { id: "twitter", label: "Twitter", src: "/Footer/twitter.png" },
  { id: "facebook", label: "Facebook", src: "/Footer/facebook.png" },
];

const PAYMENTS = [
  { id: "amex", label: "American Express", src: "/Footer/1.png" },
  { id: "visa", label: "Visa", src: "/Footer/2.png" },
  { id: "mastercard", label: "Mastercard", src: "/Footer/3.png" },
  { id: "paypal", label: "PayPal", src: "/Footer/4.png" },
  { id: "elo", label: "Elo", src: "/Footer/5.png" },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white w-full py-12">
      <div className="w-full px-4 xl:px-56 mx-auto">
        <div className="flex flex-col gap-8">
          {/* topo: logo + navegação */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col items-start gap-4 lg:flex-row lg:items-center lg:gap-10">
              {/* logo como imagem (Footer/logo.png) */}
              <div className="relative w-[160px] h-10">
                <Image
                  src="/Footer/logo.png"
                  alt="Growth Supplements"
                  fill
                  className="object-contain"
                />
              </div>

              {/* nav à direita da logo */}
              <nav className="flex flex-wrap gap-6 text-sm font-medium">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className="cursor-pointer hover:text-neutral-300 transition"
                  >
                    {item}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* meio: redes à esquerda, texto na direita */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-center gap-4">
              {SOCIALS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={s.label}
                  className="h-10 w-10 rounded-full border border-white flex items-center justify-center cursor-pointer hover:bg-white hover:text-black transition"
                >
                  <div className="relative w-5 h-5">
                    <Image
                      src={s.src}
                      alt={s.label}
                      fill
                      className="object-contain"
                    />
                  </div>
                </button>
              ))}
            </div>

            <div className="text-[10px] leading-relaxed max-w-[460px] lg:text-[11px]">
              <span className="block">
                Copyright 2025 Growth&nbsp;&nbsp;&nbsp;Supplements&nbsp;&nbsp;&nbsp;Produtos
              </span>
              <span className="block">
                Alimentícios LTDA - Todos os Direitos Reservados.
              </span>
              <span className="block">
                Preços e condições de pagamento apresentados neste
              </span>
              <span className="block">
                site somente são válidos para as compras efetuadas no
              </span>
              <span className="block">
                ato da sua exibição. *Condições de pagamento à vista
              </span>
              <span className="block">
                somente para boleto ou pix.
              </span>
            </div>
          </div>

          {/* divisor */}
          <div className="mt-4 h-px bg-[#333333]" />

          {/* bottom: formas de pagamento */}
          <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <span className="text-[11px] lg:text-xs uppercase tracking-wide">
              Formas de pagamento disponíveis
            </span>

            <div className="flex flex-wrap gap-3">
              {PAYMENTS.map((method) => (
                <div
                  key={method.id}
                  className="relative h-8 w-14 lg:h-9 lg:w-16"
                >
                  <Image
                    src={method.src}
                    alt={method.label}
                    fill
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
