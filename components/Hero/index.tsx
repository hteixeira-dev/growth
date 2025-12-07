"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
const ensureEncoded = (path: string) => encodeURI(path);

const FLAVORS = [
  "WHEY-LEITE.png",
  "WHEY-COOKIE.png",
  "WHEY-BAUNILHA.png",
  "WHEY-BANANA.png",
  "WHEY-MORANGO.png",
  "WHEY-BEIJINHO.png",
  "WHEY-BRIGADEIRO.png",
  "WHEY-CAPPUCCINO.png",
  "WHEY-CARAMELO.png",
  "WHEY-CHOCOLATE.png",
  "WHEY-CHOCOLATE-BRANCO.png",
  "WHEY-CHOCO-AMENDOIM.png",
  "WHEY-CHOCO-MORANGO.png",
  "WHEY-CHOCOLATE-MILK-SHAKE.png",
  "WHEY-DOCE-DE-LEITE.png",
  "WHEY-LEITE-EM-PO.png",
  "WHEY-MARACUJA.png",
];

const SABORES_DIR = "/Sabores";
const PRODUCTS = FLAVORS.map((file, idx) => ({
  id: idx + 1,
  src: `${SABORES_DIR}/${file}`,
  alt: file
    .replace(/\.(svg|png)$/i, "")
    .replace(/WHEY-?/i, "Whey ")
    .replace(/&/g, "e"),
}));

const COOKIE_ASSETS = {
  esquerdaSuperior: "/Elements/cookies/esquerda-superior.png",
  esquerdaCentro: "/Elements/cookies/esquerda-centro.png",
  esquerdaInferior: "/Elements/cookies/esquerda_inferior.png",
  direitaSuperior: "/Elements/cookies/direita-superior.png",
  direitaInferior: "/Elements/cookies/direita-inferior.png",
};

const LEITE_ASSETS = {
  centro: "/Elements/leite/centro.png",
  esquerdaCentro: "/Elements/leite/esquerda-centro.png",
  direitaCentro: "/Elements/leite/direita-centro.png",
};

const BAUNILHA_ASSETS = {
  esquerdaSuperior: "/Elements/baunilha/esquerda superior.png",
  direitaSuperior: "/Elements/baunilha/direita-superior.png",
  esquerdaInferior: "/Elements/baunilha/esquerda-inferior.png",
  direitaInferior: "/Elements/baunilha/direira-inferior.png",
  direitaCentro: "/Elements/baunilha/direita-centro.png",
};

const BEIJINHO_ASSETS = {
  esquerdaSuperior: "/Elements/beijinho/esquerda-superior.png",
  direitaSuperior: "/Elements/beijinho/direita-superior.png",
  esquerdaCentro: "/Elements/beijinho/esquerda-centro.png",
  direitaCentro: "/Elements/beijinho/direira-centro.png",
  esquerdaInferior: "/Elements/beijinho/erquerda-inferior.png",
};

const BRIGADEIRO_ASSETS = {
  esquerdaSuperior: "/Elements/brigadeiro/esquerda-superior.png",
  direitaSuperior: "/Elements/brigadeiro/direita-superior.png",
  esquerdaCentro: "/Elements/brigadeiro/erquerda-centro.png",
  direitaCentro: "/Elements/brigadeiro/direita-centro.png",
  esquerdaInferior: "/Elements/brigadeiro/esquerda-inferior.png",
  direitaInferior: "/Elements/brigadeiro/direita-inferior.png",
};

const CAPPUCCINO_ASSETS = {
  esquerdaSuperior: "/Elements/cappuccino/esquerda-superior.png",
  direitaSuperior: "/Elements/cappuccino/direita-superior.png",
  esquerdaCentro: "/Elements/cappuccino/esquerda-centro.png",
  esquerdaInferior: "/Elements/cappuccino/esquerda-inferior.png",
  direitaInferior: "/Elements/cappuccino/direita-inferior.png",
};

const CARAMELO_ASSETS = {
  esquerdaSuperior: "/Elements/caramelo/esquerda-superior.png",
  direitaSuperior: "/Elements/caramelo/direita-superior.png",
  direitaCentro: "/Elements/caramelo/direita-centro.png",
  esquerdaInferior: "/Elements/caramelo/esquerda-inferior.png",
  direitaInferior: "/Elements/caramelo/direita-inferior.png",
};

const CHOCOLATE_ASSETS = {
  esquerdaSuperior: "/Elements/chocolate/esquerda-superior.png",
  direitaSuperior: "/Elements/chocolate/direita-superior.png",
  esquerdaCentro: "/Elements/chocolate/esquerda-centro.png",
  direitaCentro: "/Elements/chocolate/direita-centro.png",
  esquerdaInferior: "/Elements/chocolate/esquerda-inferior.png",
  direitaInferior: "/Elements/chocolate/direita-inferior.png",
};

const CHOCOLATE_BRANCO_ASSETS = {
  centro: "/Elements/chocolate-branco/centro.png",
  esquerdaSuperior: "/Elements/chocolate-branco/esquerda-superior.png",
  direitaSuperior: "/Elements/chocolate-branco/direita-superior.png",
  direitaCentro: "/Elements/chocolate-branco/direita-centro.png",
  esquerdaInferior: "/Elements/chocolate-branco/esquerda-inferior.png",
  direitaInferior: "/Elements/chocolate-branco/direita-inferior.png",
};

const CHOCO_AMENDOIM_ASSETS = {
  centro: "/Elements/choco-amendoim/centro.png",
  esquerdaSuperior: "/Elements/choco-amendoim/esquerda-superior.png",
  direitaSuperior: "/Elements/choco-amendoim/direita-superior.png",
  esquerdaCentro: "/Elements/choco-amendoim/esquerda-centro.png",
  esquerdaInferior: "/Elements/choco-amendoim/esquerda-inferior.png",
  direitaInferior: "/Elements/choco-amendoim/direita-inferior.png",
};

const CHOCO_MORANGO_ASSETS = {
  centro: "/Elements/choco-morango/centro.png",
  esquerdaSuperior: "/Elements/choco-morango/esquerda-superior.png",
  esquerdaInferior: "/Elements/choco-morango/esquerda_inferior.png",
  direitaCentro: "/Elements/choco-morango/direita-centro.png",
  direitaInferior: "/Elements/choco-morango/direita-inferior.png",
};

const CHOCOLATE_MILK_SHAKE_ASSETS = {
  esquerdaSuperior: "/Elements/chocolate-milk-shake/esquerda-superior.png",
  direitaSuperior: "/Elements/chocolate-milk-shake/direita-superior.png",
  esquerdaCentro: "/Elements/chocolate-milk-shake/esquerda-centro.png",
  direitaCentro: "/Elements/chocolate-milk-shake/direita-centro.png",
  esquerdaInferior: "/Elements/chocolate-milk-shake/esquerda-inferior.png",
  direitaInferior: "/Elements/chocolate-milk-shake/direita-inferior.png",
};

const DOCE_DE_LEITE_ASSETS = {
  esquerdaCentro: "/Elements/doce-de-leite/esquerda-centro.png",
  direitaCentro: "/Elements/doce-de-leite/direita-centro.png",
  direitaInferior: "/Elements/doce-de-leite/direita-inferior.png",
};

const LEITE_EM_PO_ASSETS = {
  esquerdaSuperior: "/Elements/leite-em-po/esquerda-superior.png",
  direitaSuperior: "/Elements/leite-em-po/direita-superior.png",
  esquerdaCentro: "/Elements/leite-em-po/esquerda-centro.png",
  direitaCentro: "/Elements/leite-em-po/direita-centro.png",
  esquerdaInferior: "/Elements/leite-em-po/esquerda-inferior.png",
  direitaInferior: "/Elements/leite-em-po/direita-inferior.png",
};

const MORANGO_ASSETS = {
  esquerdaSuperior: "/Elements/morango/esquerda-superior.png",
  direitaSuperior: "/Elements/morango/direita-centro.png",
  centro: "/Elements/morango/centro.png",
  esquerdaCentro: "/Elements/morango/esquerda-centro.png",
  direitaInferior: "/Elements/morango/direita-inferior.png",
  esquerdaInferior: "/Elements/morango/esquerda-inferior.png",
};

const MARACUJA_ASSETS = {
  esquerdaSuperior: "/Elements/maracuja/esquerda-superior.png",
  direitaSuperior: "/Elements/maracuja/direita-superior.png",
  esquerdaCentro: "/Elements/maracuja/esquerda-centro.png",
  direitaCentro: "/Elements/maracuja/direita-centro.png",
  esquerdaInferior: "/Elements/maracuja/esquerda-inferior.png",
  direitaInferior: "/Elements/maracuja/direita-inferior.png",
};

const BANANA_ASSETS = {
  esquerdaSuperior: "/Elements/banana/esquerda-superior.png",
  direitaSuperior: "/Elements/banana/direita-superior.png",
  centro: "/Elements/banana/centro.png",
  esquerdaCentro: "/Elements/banana/esquerda-centro.png",
  direitaCentro: "/Elements/banana/direita-centro.png",
  esquerdaInferior: "/Elements/banana/esquerda-inferior.png",
  direitaInferior: "/Elements/banana/direita-inferior.png",
};

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < 640);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return isMobile;
};

const FlavorParticles = ({ flavorSrc }: { flavorSrc: string }) => {
  const isMobile = useIsMobile();
  const scale = isMobile ? 0.65 : 1;
  const type = (() => {
    if (flavorSrc.includes("BANANA")) return "banana";
    if (flavorSrc.includes("MORANGO")) return "morango";
    if (flavorSrc.includes("CAPPUCCINO")) return "cappuccino";
    if (flavorSrc.includes("CARAMELO")) return "caramelo";
    if (flavorSrc.includes("COOKIE")) return "cookie";
    if (flavorSrc.includes("LEITE-EM-PO") || flavorSrc.includes("LEITE")) return "leite";
    if (flavorSrc.includes("DOCE-DE-LEITE")) return "doceleite";
    if (flavorSrc.includes("CHOCO")) return "choco";
    if (flavorSrc.includes("MARACUJA")) return "maracuja";
    if (flavorSrc.includes("CREME")) return "creme";
    if (flavorSrc.includes("LIMÃO")) return "limao";
    return "default";
  })();

  const palette: Record<string, string> = {
    banana: "bg-[#f7d04b]",
    morango: "bg-[#e02121]",
    cappuccino: "bg-[#7b5a3a]",
    caramelo: "bg-[#cf7b2c]",
    cookie: "bg-[#c9a87a]",
    leite: "bg-white",
    doceleite: "bg-[#e0b77a]",
    choco: "bg-[#6b3a1f]",
    maracuja: "bg-[#f2c94c]",
    creme: "bg-[#f0e6d2]",
    limao: "bg-[#b7e300]",
    default: "bg-[#e02121]",
  };

  const shape: Record<string, string> = {
    banana: "rounded-full",
    morango: "rounded-full",
    cappuccino: "rotate-12",
    caramelo: "rotate-6",
    cookie: "",
    leite: "rounded-full",
    doceleite: "rounded-full",
    choco: "",
    maracuja: "rounded-full",
    creme: "rounded-full",
    limao: "rounded-full",
    default: "rounded-full",
  };

  const particles = Array.from({ length: 12 }).map((_, i) => {
    const angle = (i / 12) * 2 * Math.PI;
    const dx = Math.cos(angle) * 180 * scale;
    const dy = Math.sin(angle) * 140 * scale;
    const size = (14 + (i % 4) * 5) * scale;
    const delay = i * 0.08;
    return { dx, dy, size, delay };
  });

  return (
    <div className="pointer-events-none absolute inset-0">
      {particles.map((p, idx) => {
        const style: React.CSSProperties & { [key: string]: string | number } = {
          width: p.size,
          height: p.size,
          left: `calc(50% + ${p.dx}px)`,
          top: `calc(50% + ${p.dy}px)`,
          animationDelay: `${p.delay}s`,
          "--dx": `${p.dx * 0.85}px`,
          "--dy": `${p.dy * 0.9}px`,
        };
        return (
          <span
            key={idx}
            className={`particle ${palette[type]} ${shape[type]} z-20 shadow-[0_6px_16px_rgba(0,0,0,0.35)]`}
            style={style}
          />
        );
      })}

      <style jsx>{`
        .particle {
          position: absolute;
          opacity: 0.95;
          will-change: transform, opacity;
          animation: float 3.6s ease-in-out infinite, burstIn 0.6s ease-out both;
        }
        @keyframes float {
          0% { transform: translate(0,0) scale(1); }
          50% { transform: translate(var(--dx), var(--dy)) scale(1.06); }
          100% { transform: translate(0,0) scale(1); }
        }
        @keyframes burstIn {
          0% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(0.7); }
          100% { opacity: 1; transform: translate(0,0) scale(1); }
        }
      `}</style>
    </div>
  );
};

const CookieOrbit = ({ active }: { active: boolean }) => {
  const isMobile = useIsMobile();
  if (!active) return null;
  const scale = isMobile ? 0.6 : 1;
  const anchorX = -60;
  const anchorY = 0;
  const nodes = [
    { src: COOKIE_ASSETS.esquerdaSuperior, dx: -310 + anchorX, dy: -400 + anchorY, size: 400, delay: 0.0 },
    { src: COOKIE_ASSETS.direitaSuperior, dx: 160 + anchorX, dy: -300 + anchorY, size: 180, delay: 0.12 },
    { src: COOKIE_ASSETS.esquerdaCentro, dx: -320 + anchorX, dy: -190 + anchorY, size: 350, delay: 0.24 },
    { src: COOKIE_ASSETS.esquerdaInferior, dx: -190 + anchorX, dy: 200 + anchorY, size: 270, delay: 0.36 },
    { src: COOKIE_ASSETS.direitaInferior, dx: 10 + anchorX, dy: 60 + anchorY, size: 370, delay: 0.48 },
  ];
  const adjusted = nodes.map((n) => ({
    ...n,
    size: Math.round(n.size * scale),
    dx: Math.round(n.dx * scale),
    dy: Math.round(n.dy * scale),
  }));

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {adjusted.map((n, idx) => (
        <div
          key={idx}
          className="absolute"
          style={{
            left: "50%",
            top: "50%",
            animation: `toAnchor 720ms cubic-bezier(0.19, 1, 0.22, 1) ${n.delay}s both`,
            ...( { ['--dx']: `${n.dx}px`, ['--dy']: `${n.dy}px` } as React.CSSProperties ),
          }}
        >
          <div
            className="will-change-transform"
            style={{
              animation: `orbit 4200ms ease-in-out ${n.delay + 0.72}s infinite`,
            }}
          >
            <Image
              src={ensureEncoded(n.src)}
              alt="cookie-element"
              width={n.size}
              height={n.size}
              style={{ width: n.size, height: n.size, maxWidth: "none", maxHeight: "none" }}
            />
          </div>
        </div>
      ))}
      <style jsx>{`
        @keyframes toAnchor {
          0% { opacity: 0; transform: translate(0,0) scale(0.88); }
          100% { opacity: 1; transform: translate(var(--dx), var(--dy)) scale(1); }
        }
        @keyframes orbit {
          0% { transform: translate(0,0) rotate(0deg); }
          25% { transform: translate(8px,-6px) rotate(4deg); }
          50% { transform: translate(-7px,7px) rotate(-3deg); }
          75% { transform: translate(10px,4px) rotate(3deg); }
          100% { transform: translate(0,0) rotate(0deg); }
        }
      `}</style>
    </div>
  );
};

const LeiteOrbit = ({ active }: { active: boolean }) => {
  const isMobile = useIsMobile();
  if (!active) return null;
  const scale = isMobile ? 0.6 : 1;
  const anchorX = -60;
  const anchorY = 0;
  const nodes = [
    { src: LEITE_ASSETS.esquerdaCentro, dx: -320 + anchorX, dy: -220 + anchorY, size: 480, delay: 0.0 },
    { src: LEITE_ASSETS.centro, dx: -20 + anchorX, dy: 50 + anchorY, size: 180, delay: 0.12 },
    { src: LEITE_ASSETS.direitaCentro, dx: -40 + anchorX, dy: -170 + anchorY, size: 420, delay: 0.24 },
  ];
  const adjusted = nodes.map((n) => ({
    ...n,
    size: Math.round(n.size * scale),
    dx: Math.round(n.dx * scale),
    dy: Math.round(n.dy * scale),
  }));

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {adjusted.map((n, idx) => (
        <div
          key={idx}
          className="absolute"
          style={{
            left: "50%",
            top: "50%",
            animation: `toAnchor 720ms cubic-bezier(0.19, 1, 0.22, 1) ${n.delay}s both`,
            ...( { ['--dx']: `${n.dx}px`, ['--dy']: `${n.dy}px` } as React.CSSProperties ),
          }}
        >
          {n.src === LEITE_ASSETS.direitaCentro ? (
            <Image
              src={ensureEncoded(n.src)}
              alt="leite-element"
              width={n.size}
              height={n.size}
              style={{ width: n.size, height: n.size, maxWidth: "none", maxHeight: "none" }}
            />
          ) : (
            <div
              className="will-change-transform"
              style={{
                animation: `orbit 4200ms ease-in-out ${n.delay + 0.72}s infinite`,
              }}
            >
              <Image
                src={ensureEncoded(n.src)}
                alt="leite-element"
                width={n.size}
                height={n.size}
                style={{ width: n.size, height: n.size, maxWidth: "none", maxHeight: "none" }}
              />
            </div>
          )}
        </div>
      ))}
      <style jsx>{`
        @keyframes toAnchor {
          0% { opacity: 0; transform: translate(0,0) scale(0.88); }
          100% { opacity: 1; transform: translate(var(--dx), var(--dy)) scale(1); }
        }
        @keyframes orbit {
          0% { transform: translate(0,0) rotate(0deg); }
          25% { transform: translate(8px,-6px) rotate(4deg); }
          50% { transform: translate(-7px,7px) rotate(-3deg); }
          75% { transform: translate(10px,4px) rotate(3deg); }
          100% { transform: translate(0,0) rotate(0deg); }
        }
      `}</style>
    </div>
  );
};

const BaunilhaOrbit = ({ active }: { active: boolean }) => {
  const isMobile = useIsMobile();
  if (!active) return null;
  const scale = isMobile ? 0.6 : 1;
  const anchorX = -60;
  const anchorY = 0;
  const nodes = [
    { src: BAUNILHA_ASSETS.esquerdaSuperior, dx: -260 + anchorX, dy: -400 + anchorY, size: 240, delay: 0.0 },
    { src: BAUNILHA_ASSETS.direitaSuperior, dx: 155 + anchorX, dy: -360 + anchorY, size: 160, delay: 0.12 },
    { src: BAUNILHA_ASSETS.direitaCentro, dx: 130 + anchorX, dy: -180 + anchorY, size: 280, delay: 0.24 },
    { src: BAUNILHA_ASSETS.esquerdaInferior, dx: -290 + anchorX, dy: -60 + anchorY, size: 300, delay: 0.36 },
    { src: BAUNILHA_ASSETS.direitaInferior, dx: 150 + anchorX, dy: 200 + anchorY, size: 160, delay: 0.48 },
  ];
  const adjusted = nodes.map((n) => ({
    ...n,
    size: Math.round(n.size * scale),
    dx: Math.round(n.dx * scale),
    dy: Math.round(n.dy * scale),
  }));

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {adjusted.map((n, idx) => (
        <div
          key={idx}
          className="absolute"
          style={{
            left: "50%",
            top: "50%",
            animation: `toAnchor 720ms cubic-bezier(0.19, 1, 0.22, 1) ${n.delay}s both`,
            ...( { ['--dx']: `${n.dx}px`, ['--dy']: `${n.dy}px` } as React.CSSProperties ),
          }}
        >
          <div
            className="will-change-transform"
            style={{
              animation: `orbit 4200ms ease-in-out ${n.delay + 0.72}s infinite`,
            }}
          >
            <Image
              src={ensureEncoded(n.src)}
              alt="baunilha-element"
              width={n.size}
              height={n.size}
              style={{ width: n.size, height: n.size, maxWidth: "none", maxHeight: "none" }}
            />
          </div>
        </div>
      ))}
      <style jsx>{`
        @keyframes toAnchor {
          0% { opacity: 0; transform: translate(0,0) scale(0.88); }
          100% { opacity: 1; transform: translate(var(--dx), var(--dy)) scale(1); }
        }
        @keyframes orbit {
          0% { transform: translate(0,0) rotate(0deg); }
          25% { transform: translate(8px,-6px) rotate(4deg); }
          50% { transform: translate(-7px,7px) rotate(-3deg); }
          75% { transform: translate(10px,4px) rotate(3deg); }
          100% { transform: translate(0,0) rotate(0deg); }
        }
      `}</style>
    </div>
  );
};

const BeijinhoOrbit = ({ active }: { active: boolean }) => {
  const isMobile = useIsMobile();
  if (!active) return null;
  const scale = isMobile ? 0.6 : 1;
  const anchorX = -60;
  const anchorY = 0;
  const nodes = [
    { src: BEIJINHO_ASSETS.esquerdaSuperior, dx: -240 + anchorX, dy: -380 + anchorY, size: 220, delay: 0.0 },
    { src: BEIJINHO_ASSETS.direitaSuperior, dx: 120 + anchorX, dy: -340 + anchorY, size: 180, delay: 0.12 },
    { src: BEIJINHO_ASSETS.direitaCentro, dx: 128 + anchorX, dy: -120 + anchorY, size: 260, delay: 0.24 },
    { src: BEIJINHO_ASSETS.esquerdaCentro, dx: -270 + anchorX, dy: -160 + anchorY, size: 260, delay: 0.36 },
    { src: BEIJINHO_ASSETS.esquerdaInferior, dx: -180 + anchorX, dy: 100 + anchorY, size: 280, delay: 0.48 },
  ];
  const adjusted = nodes.map((n) => ({
    ...n,
    size: Math.round(n.size * scale),
    dx: Math.round(n.dx * scale),
    dy: Math.round(n.dy * scale),
  }));

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {adjusted.map((n, idx) => (
        <div
          key={idx}
          className="absolute"
          style={{
            left: "50%",
            top: "50%",
            animation: `toAnchor 720ms cubic-bezier(0.19, 1, 0.22, 1) ${n.delay}s both`,
            ...( { ['--dx']: `${n.dx}px`, ['--dy']: `${n.dy}px` } as React.CSSProperties ),
          }}
        >
          <div
            className="will-change-transform"
            style={{
              animation: `orbit 4200ms ease-in-out ${n.delay + 0.72}s infinite`,
            }}
          >
            <Image
              src={ensureEncoded(n.src)}
              alt="beijinho-element"
              width={n.size}
              height={n.size}
              style={{ width: n.size, height: n.size, maxWidth: "none", maxHeight: "none" }}
            />
          </div>
        </div>
      ))}
      <style jsx>{`
        @keyframes toAnchor {
          0% { opacity: 0; transform: translate(0,0) scale(0.88); }
          100% { opacity: 1; transform: translate(var(--dx), var(--dy)) scale(1); }
        }
        @keyframes orbit {
          0% { transform: translate(0,0) rotate(0deg); }
          25% { transform: translate(8px,-6px) rotate(4deg); }
          50% { transform: translate(-7px,7px) rotate(-3deg); }
          75% { transform: translate(10px,4px) rotate(3deg); }
          100% { transform: translate(0,0) rotate(0deg); }
        }
      `}</style>
    </div>
  );
};

const BrigadeiroOrbit = ({ active }: { active: boolean }) => {
  const isMobile = useIsMobile();
  if (!active) return null;
  const scale = isMobile ? 0.6 : 1;
  const anchorX = -60;
  const anchorY = 0;
  const nodes = [
    { src: BRIGADEIRO_ASSETS.esquerdaSuperior, dx: -160 + anchorX, dy: -300 + anchorY, size: 240, delay: 0.0 },
    { src: BRIGADEIRO_ASSETS.direitaSuperior, dx: 60 + anchorX, dy: -300 + anchorY, size: 280, delay: 0.12 },
    { src: BRIGADEIRO_ASSETS.direitaCentro, dx: 50 + anchorX, dy: -50 + anchorY, size: 260, delay: 0.24 },
    { src: BRIGADEIRO_ASSETS.esquerdaCentro, dx: -200 + anchorX, dy: -100 + anchorY, size: 280, delay: 0.36 },
    { src: BRIGADEIRO_ASSETS.direitaInferior, dx: 90 + anchorX, dy: 130 + anchorY, size: 180, delay: 0.48 },
  ];
  const adjusted = nodes.map((n) => ({
    ...n,
    size: Math.round(n.size * scale),
    dx: Math.round(n.dx * scale),
    dy: Math.round(n.dy * scale),
  }));

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {adjusted.map((n, idx) => (
        <div
          key={idx}
          className="absolute"
          style={{
            left: "50%",
            top: "50%",
            animation: `toAnchor 720ms cubic-bezier(0.19, 1, 0.22, 1) ${n.delay}s both`,
            ...( { ['--dx']: `${n.dx}px`, ['--dy']: `${n.dy}px` } as React.CSSProperties ),
          }}
        >
          <div
            className="will-change-transform"
            style={{
              animation: `orbit 4200ms ease-in-out ${n.delay + 0.72}s infinite`,
            }}
          >
            <Image
              src={ensureEncoded(n.src)}
              alt="brigadeiro-element"
              width={n.size}
              height={n.size}
              style={{ width: n.size, height: n.size, maxWidth: "none", maxHeight: "none" }}
            />
          </div>
        </div>
      ))}
      <style jsx>{`
        @keyframes toAnchor {
          0% { opacity: 0; transform: translate(0,0) scale(0.88); }
          100% { opacity: 1; transform: translate(var(--dx), var(--dy)) scale(1); }
        }
        @keyframes orbit {
          0% { transform: translate(0,0) rotate(0deg); }
          25% { transform: translate(8px,-6px) rotate(4deg); }
          50% { transform: translate(-7px,7px) rotate(-3deg); }
          75% { transform: translate(10px,4px) rotate(3deg); }
          100% { transform: translate(0,0) rotate(0deg); }
        }
      `}</style>
    </div>
  );
};

const CappuccinoOrbit = ({ active }: { active: boolean }) => {
  const isMobile = useIsMobile();
  if (!active) return null;
  const scale = isMobile ? 0.6 : 1;
  const anchorX = -60;
  const anchorY = 0;
  const nodes = [
    { src: CAPPUCCINO_ASSETS.esquerdaSuperior, dx: -220 + anchorX, dy: -300 + anchorY, size: 240, delay: 0.0 },
    { src: CAPPUCCINO_ASSETS.direitaSuperior, dx: 100 + anchorX, dy: -320 + anchorY, size: 220, delay: 0.12 },
    { src: CAPPUCCINO_ASSETS.esquerdaCentro, dx: -190 + anchorX, dy: -100 + anchorY, size: 260, delay: 0.24 },
    { src: CAPPUCCINO_ASSETS.esquerdaInferior, dx: -200 + anchorX, dy: 100 + anchorY, size: 220, delay: 0.36 },
    { src: CAPPUCCINO_ASSETS.direitaInferior, dx: -20 + anchorX, dy: 80 + anchorY, size: 380, delay: 0.48 },
  ];
  const adjusted = nodes.map((n) => ({
    ...n,
    size: Math.round(n.size * scale),
    dx: Math.round(n.dx * scale),
    dy: Math.round(n.dy * scale),
  }));

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {adjusted.map((n, idx) => (
        <div
          key={idx}
          className="absolute"
          style={{
            left: "50%",
            top: "50%",
            animation: `toAnchor 720ms cubic-bezier(0.19, 1, 0.22, 1) ${n.delay}s both`,
            ...( { ['--dx']: `${n.dx}px`, ['--dy']: `${n.dy}px` } as React.CSSProperties ),
          }}
        >
          <div
            className="will-change-transform"
            style={{
              animation: `orbit 4200ms ease-in-out ${n.delay + 0.72}s infinite`,
            }}
          >
            <Image
              src={ensureEncoded(n.src)}
              alt="cappuccino-element"
              width={n.size}
              height={n.size}
              style={{ width: n.size, height: n.size, maxWidth: "none", maxHeight: "none" }}
            />
          </div>
        </div>
      ))}
      <style jsx>{`
        @keyframes toAnchor {
          0% { opacity: 0; transform: translate(0,0) scale(0.88); }
          100% { opacity: 1; transform: translate(var(--dx), var(--dy)) scale(1); }
        }
        @keyframes orbit {
          0% { transform: translate(0,0) rotate(0deg); }
          25% { transform: translate(8px,-6px) rotate(4deg); }
          50% { transform: translate(-7px,7px) rotate(-3deg); }
          75% { transform: translate(10px,4px) rotate(3deg); }
          100% { transform: translate(0,0) rotate(0deg); }
        }
      `}</style>
    </div>
  );
};

const CarameloOrbit = ({ active }: { active: boolean }) => {
  const isMobile = useIsMobile();
  if (!active) return null;
  const scale = isMobile ? 0.6 : 1;
  const anchorX = -60;
  const anchorY = 0;
  const nodes = [
    { src: CARAMELO_ASSETS.esquerdaSuperior, dx: -200 + anchorX, dy: -320 + anchorY, size: 240, delay: 0.0 },
    { src: CARAMELO_ASSETS.direitaSuperior, dx: 160 + anchorX, dy: -360 + anchorY, size: 180, delay: 0.12 },
    { src: CARAMELO_ASSETS.direitaCentro, dx: 100 + anchorX, dy: -180 + anchorY, size: 260, delay: 0.24 },
    { src: CARAMELO_ASSETS.esquerdaInferior, dx: -160 + anchorX, dy: 10 + anchorY, size: 240, delay: 0.36 },
    { src: CARAMELO_ASSETS.direitaInferior, dx: -40 + anchorX, dy: 50 + anchorY, size: 300, delay: 0.48 },
  ];
  const adjusted = nodes.map((n) => ({
    ...n,
    size: Math.round(n.size * scale),
    dx: Math.round(n.dx * scale),
    dy: Math.round(n.dy * scale),
  }));

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {adjusted.map((n, idx) => (
        <div
          key={idx}
          className="absolute"
          style={{
            left: "50%",
            top: "50%",
            animation: `toAnchor 720ms cubic-bezier(0.19, 1, 0.22, 1) ${n.delay}s both`,
            ...( { ['--dx']: `${n.dx}px`, ['--dy']: `${n.dy}px` } as React.CSSProperties ),
          }}
        >
          <div
            className="will-change-transform"
            style={{
              animation: `orbit 4200ms ease-in-out ${n.delay + 0.72}s infinite`,
            }}
          >
            <Image
              src={ensureEncoded(n.src)}
              alt="caramelo-element"
              width={n.size}
              height={n.size}
              style={{ width: n.size, height: n.size, maxWidth: "none", maxHeight: "none" }}
            />
          </div>
        </div>
      ))}
      <style jsx>{`
        @keyframes toAnchor {
          0% { opacity: 0; transform: translate(0,0) scale(0.88); }
          100% { opacity: 1; transform: translate(var(--dx), var(--dy)) scale(1); }
        }
        @keyframes orbit {
          0% { transform: translate(0,0) rotate(0deg); }
          25% { transform: translate(8px,-6px) rotate(4deg); }
          50% { transform: translate(-7px,7px) rotate(-3deg); }
          75% { transform: translate(10px,4px) rotate(3deg); }
          100% { transform: translate(0,0) rotate(0deg); }
        }
      `}</style>
    </div>
  );
};

const ChocolateOrbit = ({ active }: { active: boolean }) => {
  const isMobile = useIsMobile();
  if (!active) return null;
  const scale = isMobile ? 0.6 : 1;
  const anchorX = -60;
  const anchorY = 0;
  const nodes = [
    { src: CHOCOLATE_ASSETS.esquerdaSuperior, dx: -200 + anchorX, dy: -320 + anchorY, size: 240, delay: 0.0 },
    { src: CHOCOLATE_ASSETS.direitaSuperior, dx: 110 + anchorX, dy: -340 + anchorY, size: 180, delay: 0.12 },
    { src: CHOCOLATE_ASSETS.esquerdaCentro, dx: -200 + anchorX, dy: -180 + anchorY, size: 280, delay: 0.24 },
    { src: CHOCOLATE_ASSETS.direitaCentro, dx: 80 + anchorX, dy: -140 + anchorY, size: 260, delay: 0.36 },
    { src: CHOCOLATE_ASSETS.esquerdaInferior, dx: -200 + anchorX, dy: 80 + anchorY, size: 240, delay: 0.48 },
    { src: CHOCOLATE_ASSETS.direitaInferior, dx: -20 + anchorX, dy: 100 + anchorY, size: 350, delay: 0.60 },
  ];
  const adjusted = nodes.map((n) => ({
    ...n,
    size: Math.round(n.size * scale),
    dx: Math.round(n.dx * scale),
    dy: Math.round(n.dy * scale),
  }));

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {adjusted.map((n, idx) => (
        <div
          key={idx}
          className="absolute"
          style={{
            left: "50%",
            top: "50%",
            animation: `toAnchor 720ms cubic-bezier(0.19, 1, 0.22, 1) ${n.delay}s both`,
            ...( { ['--dx']: `${n.dx}px`, ['--dy']: `${n.dy}px` } as React.CSSProperties ),
          }}
        >
          <div
            className="will-change-transform"
            style={{
              animation: `orbit 4200ms ease-in-out ${n.delay + 0.72}s infinite`,
            }}
          >
            <Image
              src={ensureEncoded(n.src)}
              alt="chocolate-element"
              width={n.size}
              height={n.size}
              style={{ width: n.size, height: n.size, maxWidth: "none", maxHeight: "none" }}
            />
          </div>
        </div>
      ))}
      <style jsx>{`
        @keyframes toAnchor {
          0% { opacity: 0; transform: translate(0,0) scale(0.88); }
          100% { opacity: 1; transform: translate(var(--dx), var(--dy)) scale(1); }
        }
        @keyframes orbit {
          0% { transform: translate(0,0) rotate(0deg); }
          25% { transform: translate(8px,-6px) rotate(4deg); }
          50% { transform: translate(-7px,7px) rotate(-3deg); }
          75% { transform: translate(10px,4px) rotate(3deg); }
          100% { transform: translate(0,0) rotate(0deg); }
        }
      `}</style>
    </div>
  );
};

const ChocolateBrancoOrbit = ({ active }: { active: boolean }) => {
  const isMobile = useIsMobile();
  if (!active) return null;
  const scale = isMobile ? 0.6 : 1;
  const anchorX = -60;
  const anchorY = 0;
  const nodes = [
    { src: CHOCOLATE_BRANCO_ASSETS.esquerdaSuperior, dx: -180 + anchorX, dy: -220 + anchorY, size: 240, delay: 0.0 },
    { src: CHOCOLATE_BRANCO_ASSETS.direitaSuperior, dx: 50 + anchorX, dy: -290 + anchorY, size: 240, delay: 0.12 },
    { src: CHOCOLATE_BRANCO_ASSETS.direitaCentro, dx: 50 + anchorX, dy: -90 + anchorY, size: 260, delay: 0.24 },
    { src: CHOCOLATE_BRANCO_ASSETS.centro, dx: -60 + anchorX, dy: -160 + anchorY, size: 180, delay: 0.30 },
    { src: CHOCOLATE_BRANCO_ASSETS.esquerdaInferior, dx: -150 + anchorX, dy: 90 + anchorY, size: 240, delay: 0.36 },
    { src: CHOCOLATE_BRANCO_ASSETS.direitaInferior, dx: -80 + anchorX, dy: 120 + anchorY, size: 350, delay: 0.48 },
  ];
  const adjusted = nodes.map((n) => ({
    ...n,
    size: Math.round(n.size * scale),
    dx: Math.round(n.dx * scale),
    dy: Math.round(n.dy * scale),
  }));

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {adjusted.map((n, idx) => (
        <div
          key={idx}
          className="absolute"
          style={{
            left: "50%",
            top: "50%",
            animation: `toAnchor 720ms cubic-bezier(0.19, 1, 0.22, 1) ${n.delay}s both`,
            ...( { ['--dx']: `${n.dx}px`, ['--dy']: `${n.dy}px` } as React.CSSProperties ),
          }}
        >
          <div
            className="will-change-transform"
            style={{
              animation: `orbit 4200ms ease-in-out ${n.delay + 0.72}s infinite`,
            }}
          >
            <Image
              src={ensureEncoded(n.src)}
              alt="chocolate-branco-element"
              width={n.size}
              height={n.size}
              style={{ width: n.size, height: n.size, maxWidth: "none", maxHeight: "none" }}
            />
          </div>
        </div>
      ))}
      <style jsx>{`
        @keyframes toAnchor {
          0% { opacity: 0; transform: translate(0,0) scale(0.88); }
          100% { opacity: 1; transform: translate(var(--dx), var(--dy)) scale(1); }
        }
        @keyframes orbit {
          0% { transform: translate(0,0) rotate(0deg); }
          25% { transform: translate(8px,-6px) rotate(4deg); }
          50% { transform: translate(-7px,7px) rotate(-3deg); }
          75% { transform: translate(10px,4px) rotate(3deg); }
          100% { transform: translate(0,0) rotate(0deg); }
        }
      `}</style>
    </div>
  );
};

const ChocoAmendoimOrbit = ({ active }: { active: boolean }) => {
  const isMobile = useIsMobile();
  if (!active) return null;
  const scale = isMobile ? 0.6 : 1;
  const anchorX = -60;
  const anchorY = 0;
  const nodes = [
    { src: CHOCO_AMENDOIM_ASSETS.esquerdaSuperior, dx: -180 + anchorX, dy: -320 + anchorY, size: 200, delay: 0.00 },
    { src: CHOCO_AMENDOIM_ASSETS.direitaSuperior, dx: 110 + anchorX, dy: -300 + anchorY, size: 160, delay: 0.08 },
    { src: CHOCO_AMENDOIM_ASSETS.esquerdaCentro, dx: -180 + anchorX, dy: -140 + anchorY, size: 320, delay: 0.16 },
    { src: CHOCO_AMENDOIM_ASSETS.centro, dx: 70 + anchorX, dy: 140 + anchorY, size: 240, delay: 0.24 },
    { src: CHOCO_AMENDOIM_ASSETS.esquerdaInferior, dx: -180 + anchorX, dy: 120 + anchorY, size: 200, delay: 0.32 },
    { src: CHOCO_AMENDOIM_ASSETS.direitaInferior, dx: 20 + anchorX, dy: -160 + anchorY, size: 260, delay: 0.40 },
  ];
  const adjusted = nodes.map((n) => ({
    ...n,
    size: Math.round(n.size * scale),
    dx: Math.round(n.dx * scale),
    dy: Math.round(n.dy * scale),
  }));

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {adjusted.map((n, idx) => (
        <div
          key={idx}
          className="absolute"
          style={{
            left: "50%",
            top: "50%",
            animation: `toAnchor 720ms cubic-bezier(0.19, 1, 0.22, 1) ${n.delay}s both`,
            ...( { ['--dx']: `${n.dx}px`, ['--dy']: `${n.dy}px` } as React.CSSProperties ),
          }}
        >
          <div
            className="will-change-transform"
            style={{
              animation: `orbitPeanut 4200ms ease-in-out ${n.delay + 0.72}s infinite`,
            }}
          >
            <Image
              src={ensureEncoded(n.src)}
              alt="choco-amendoim-element"
              width={n.size}
              height={n.size}
              style={{ width: n.size, height: n.size, maxWidth: "none", maxHeight: "none" }}
            />
          </div>
        </div>
      ))}
      <style jsx>{`
        @keyframes toAnchor {
          0% { opacity: 0; transform: translate(0,0) scale(0.88); }
          100% { opacity: 1; transform: translate(var(--dx), var(--dy)) scale(1); }
        }
        @keyframes orbitPeanut {
          0% { transform: translate(0,0) rotate(0deg); }
          25% { transform: translate(6px,-4px) rotate(2deg); }
          50% { transform: translate(-5px,5px) rotate(-2deg); }
          75% { transform: translate(8px,3px) rotate(2deg); }
          100% { transform: translate(0,0) rotate(0deg); }
        }
      `}</style>
    </div>
  );
};

const ChocoMorangoOrbit = ({ active }: { active: boolean }) => {
  const isMobile = useIsMobile();
  if (!active) return null;
  const scale = isMobile ? 0.6 : 1;
  const anchorX = -60;
  const anchorY = 0;
  const nodes = [
    { src: CHOCO_MORANGO_ASSETS.esquerdaSuperior, dx: -180 + anchorX, dy: -360 + anchorY, size: 320, delay: 0.0 },
    { src: CHOCO_MORANGO_ASSETS.direitaCentro, dx: 20 + anchorX, dy: -190 + anchorY, size: 250, delay: 0.12 },
    { src: CHOCO_MORANGO_ASSETS.centro, dx: -40 + anchorX, dy: 60 + anchorY, size: 180, delay: 0.24 },
    { src: CHOCO_MORANGO_ASSETS.esquerdaInferior, dx: -120 + anchorX, dy: 100 + anchorY, size: 200, delay: 0.36 },
    { src: CHOCO_MORANGO_ASSETS.direitaInferior, dx: 70 + anchorX, dy: 150 + anchorY, size: 220, delay: 0.48 },
  ];
  const adjusted = nodes.map((n) => ({
    ...n,
    size: Math.round(n.size * scale),
    dx: Math.round(n.dx * scale),
    dy: Math.round(n.dy * scale),
  }));

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {adjusted.map((n, idx) => (
        <div
          key={idx}
          className="absolute"
          style={{
            left: "50%",
            top: "50%",
            animation: `toAnchor 720ms cubic-bezier(0.19, 1, 0.22, 1) ${n.delay}s both`,
            ...( { ['--dx']: `${n.dx}px`, ['--dy']: `${n.dy}px` } as React.CSSProperties ),
          }}
        >
          <div
            className="will-change-transform"
            style={{
              animation: `orbitBerry 4200ms ease-in-out ${n.delay + 0.72}s infinite`,
            }}
          >
            <Image
              src={ensureEncoded(n.src)}
              alt="choco-morango-element"
              width={n.size}
              height={n.size}
              style={{ width: n.size, height: n.size, maxWidth: "none", maxHeight: "none" }}
            />
          </div>
        </div>
      ))}
      <style jsx>{`
        @keyframes toAnchor {
          0% { opacity: 0; transform: translate(0,0) scale(0.88); }
          100% { opacity: 1; transform: translate(var(--dx), var(--dy)) scale(1); }
        }
        @keyframes orbitBerry {
          0% { transform: translate(0,0) rotate(0deg); }
          25% { transform: translate(7px,-5px) rotate(2deg); }
          50% { transform: translate(-6px,6px) rotate(-2deg); }
          75% { transform: translate(9px,4px) rotate(2deg); }
          100% { transform: translate(0,0) rotate(0deg); }
        }
      `}</style>
    </div>
  );
};

const ChocolateMilkShakeOrbit = ({ active }: { active: boolean }) => {
  const isMobile = useIsMobile();
  if (!active) return null;
  const scale = isMobile ? 0.6 : 1;
  const anchorX = -60;
  const anchorY = 0;
  const nodes = [
    { src: CHOCOLATE_MILK_SHAKE_ASSETS.esquerdaSuperior, dx: -150 + anchorX, dy: -290 + anchorY, size: 240, delay: 0.0 },
    { src: CHOCOLATE_MILK_SHAKE_ASSETS.direitaSuperior, dx: 80 + anchorX, dy: -320 + anchorY, size: 220, delay: 0.12 },
    { src: CHOCOLATE_MILK_SHAKE_ASSETS.esquerdaCentro, dx: -160 + anchorX, dy: -140 + anchorY, size: 260, delay: 0.24 },
    { src: CHOCOLATE_MILK_SHAKE_ASSETS.direitaCentro, dx: 60 + anchorX, dy: -80 + anchorY, size: 200, delay: 0.32 },
    { src: CHOCOLATE_MILK_SHAKE_ASSETS.esquerdaInferior, dx: -120 + anchorX, dy: 50 + anchorY, size: 220, delay: 0.40 },
    { src: CHOCOLATE_MILK_SHAKE_ASSETS.direitaInferior, dx: 60 + anchorX, dy: 120 + anchorY, size: 240, delay: 0.48 },
  ];
  const adjusted = nodes.map((n) => ({
    ...n,
    size: Math.round(n.size * scale),
    dx: Math.round(n.dx * scale),
    dy: Math.round(n.dy * scale),
  }));

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {adjusted.map((n, idx) => (
        <div
          key={idx}
          className="absolute"
          style={{
            left: "50%",
            top: "50%",
            animation: `toAnchor 720ms cubic-bezier(0.19, 1, 0.22, 1) ${n.delay}s both`,
            ...( { ['--dx']: `${n.dx}px`, ['--dy']: `${n.dy}px` } as React.CSSProperties ),
          }}
        >
          <div
            className="will-change-transform"
            style={{
              animation: `orbitMilk 4200ms ease-in-out ${n.delay + 0.72}s infinite`,
            }}
          >
            <Image
              src={ensureEncoded(n.src)}
              alt="chocolate-milk-shake-element"
              width={n.size}
              height={n.size}
              style={{ width: n.size, height: n.size, maxWidth: "none", maxHeight: "none" }}
            />
          </div>
        </div>
      ))}
      <style jsx>{`
        @keyframes toAnchor {
          0% { opacity: 0; transform: translate(0,0) scale(0.88); }
          100% { opacity: 1; transform: translate(var(--dx), var(--dy)) scale(1); }
        }
        @keyframes orbitMilk {
          0% { transform: translate(0,0) rotate(0deg); }
          25% { transform: translate(6px,-4px) rotate(1.5deg); }
          50% { transform: translate(-5px,5px) rotate(-1.5deg); }
          75% { transform: translate(8px,3px) rotate(1.5deg); }
          100% { transform: translate(0,0) rotate(0deg); }
        }
      `}</style>
    </div>
  );
};

const DoceDeLeiteOrbit = ({ active }: { active: boolean }) => {
  const isMobile = useIsMobile();
  if (!active) return null;
  const scale = isMobile ? 0.6 : 1;
  const anchorX = -60;
  const anchorY = 0;
  const nodes = [
    { src: DOCE_DE_LEITE_ASSETS.esquerdaCentro, dx: -180 + anchorX, dy: -160 + anchorY, size: 260, delay: 0.0 },
    { src: DOCE_DE_LEITE_ASSETS.direitaCentro, dx: 80 + anchorX, dy: -240 + anchorY, size: 220, delay: 0.12 },
    { src: DOCE_DE_LEITE_ASSETS.direitaInferior, dx: 70 + anchorX, dy: 60 + anchorY, size: 240, delay: 0.24 },
  ];
  const adjusted = nodes.map((n) => ({
    ...n,
    size: Math.round(n.size * scale),
    dx: Math.round(n.dx * scale),
    dy: Math.round(n.dy * scale),
  }));

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {adjusted.map((n, idx) => (
        <div
          key={idx}
          className="absolute"
          style={{
            left: "50%",
            top: "50%",
            animation: `toAnchor 720ms cubic-bezier(0.19, 1, 0.22, 1) ${n.delay}s both`,
            ...( { ['--dx']: `${n.dx}px`, ['--dy']: `${n.dy}px` } as React.CSSProperties ),
          }}
        >
          <div
            className="will-change-transform"
            style={{
              animation: `orbit 4200ms ease-in-out ${n.delay + 0.72}s infinite`,
            }}
          >
            <Image
              src={ensureEncoded(n.src)}
              alt="doce-de-leite-element"
              width={n.size}
              height={n.size}
              style={{ width: n.size, height: n.size, maxWidth: "none", maxHeight: "none" }}
            />
          </div>
        </div>
      ))}
      <style jsx>{`
        @keyframes toAnchor {
          0% { opacity: 0; transform: translate(0,0) scale(0.88); }
          100% { opacity: 1; transform: translate(var(--dx), var(--dy)) scale(1); }
        }
        @keyframes orbit {
          0% { transform: translate(0,0) rotate(0deg); }
          25% { transform: translate(6px,-4px) rotate(2deg); }
          50% { transform: translate(-5px,5px) rotate(-2deg); }
          75% { transform: translate(8px,3px) rotate(2deg); }
          100% { transform: translate(0,0) rotate(0deg); }
        }
      `}</style>
    </div>
  );
};

const LeiteEmPoOrbit = ({ active }: { active: boolean }) => {
  const isMobile = useIsMobile();
  if (!active) return null;
  const scale = isMobile ? 0.6 : 1;
  const anchorX = -60;
  const anchorY = 0;
  const nodes = [
    { src: LEITE_EM_PO_ASSETS.esquerdaSuperior, dx: -220 + anchorX, dy: -340 + anchorY, size: 220, delay: 0.0 },
    { src: LEITE_EM_PO_ASSETS.direitaSuperior, dx: 140 + anchorX, dy: -250 + anchorY, size: 80, delay: 0.12 },
    { src: LEITE_EM_PO_ASSETS.esquerdaCentro, dx: -210 + anchorX, dy: -160 + anchorY, size: 240, delay: 0.24 },
    { src: LEITE_EM_PO_ASSETS.direitaCentro, dx: 100 + anchorX, dy: -140 + anchorY, size: 220, delay: 0.32 },
    { src: LEITE_EM_PO_ASSETS.esquerdaInferior, dx: -180 + anchorX, dy: 110 + anchorY, size: 200, delay: 0.40 },
    { src: LEITE_EM_PO_ASSETS.direitaInferior, dx: 90 + anchorX, dy: 90 + anchorY, size: 180, delay: 0.48 },
  ];
  const adjusted = nodes.map((n) => ({
    ...n,
    size: Math.round(n.size * scale),
    dx: Math.round(n.dx * scale),
    dy: Math.round(n.dy * scale),
  }));

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {adjusted.map((n, idx) => (
        <div
          key={idx}
          className="absolute"
          style={{
            left: "50%",
            top: "50%",
            animation: `toAnchor 720ms cubic-bezier(0.19, 1, 0.22, 1) ${n.delay}s both`,
            ...( { ['--dx']: `${n.dx}px`, ['--dy']: `${n.dy}px` } as React.CSSProperties ),
          }}
        >
          <div
            className="will-change-transform"
            style={{
              animation: `orbit 4200ms ease-in-out ${n.delay + 0.72}s infinite`,
            }}
          >
            <Image
              src={ensureEncoded(n.src)}
              alt="leite-em-po-element"
              width={n.size}
              height={n.size}
              style={{ width: n.size, height: n.size, maxWidth: "none", maxHeight: "none" }}
            />
          </div>
        </div>
      ))}
      <style jsx>{`
        @keyframes toAnchor {
          0% { opacity: 0; transform: translate(0,0) scale(0.88); }
          100% { opacity: 1; transform: translate(var(--dx), var(--dy)) scale(1); }
        }
        @keyframes orbit {
          0% { transform: translate(0,0) rotate(0deg); }
          25% { transform: translate(6px,-4px) rotate(2deg); }
          50% { transform: translate(-5px,5px) rotate(-2deg); }
          75% { transform: translate(8px,3px) rotate(2deg); }
          100% { transform: translate(0,0) rotate(0deg); }
        }
      `}</style>
    </div>
  );
};

const MorangoOrbit = ({ active }: { active: boolean }) => {
  const isMobile = useIsMobile();
  if (!active) return null;
  const scale = isMobile ? 0.6 : 1;
  const anchorX = -60;
  const anchorY = 0;
  const nodes = [
    { src: MORANGO_ASSETS.esquerdaSuperior, dx: -10 + anchorX, dy: -320 + anchorY, size: 200, delay: 0.0 },
    { src: MORANGO_ASSETS.direitaSuperior, dx: 50 + anchorX, dy: -160 + anchorY, size: 220, delay: 0.12 },
    { src: MORANGO_ASSETS.centro, dx: -80 + anchorX, dy: -200 + anchorY, size: 120, delay: 0.24 },
    { src: MORANGO_ASSETS.esquerdaCentro, dx: -170 + anchorX, dy: -120 + anchorY, size: 300, delay: 0.36 },
    { src: MORANGO_ASSETS.esquerdaInferior, dx: -90 + anchorX, dy: 140 + anchorY, size: 200, delay: 0.48 },
    { src: MORANGO_ASSETS.direitaInferior, dx: 10 + anchorX, dy: 40 + anchorY, size: 250, delay: 0.56 },
  ];
  const adjusted = nodes.map((n) => ({
    ...n,
    size: Math.round(n.size * scale),
    dx: Math.round(n.dx * scale),
    dy: Math.round(n.dy * scale),
  }));

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {adjusted.map((n, idx) => (
        <div
          key={idx}
          className="absolute"
          style={{
            left: "50%",
            top: "50%",
            animation: `toAnchor 720ms cubic-bezier(0.19, 1, 0.22, 1) ${n.delay}s both`,
            ...( { ['--dx']: `${n.dx}px`, ['--dy']: `${n.dy}px` } as React.CSSProperties ),
          }}
        >
          <div
            className="will-change-transform"
            style={{
              animation: `orbitBerry 4200ms ease-in-out ${n.delay + 0.72}s infinite`,
            }}
          >
            <Image
              src={ensureEncoded(n.src)}
              alt="morango-element"
              width={n.size}
              height={n.size}
              style={{ width: n.size, height: n.size, maxWidth: "none", maxHeight: "none" }}
            />
          </div>
        </div>
      ))}
      <style jsx>{`
        @keyframes toAnchor {
          0% { opacity: 0; transform: translate(0,0) scale(0.88); }
          100% { opacity: 1; transform: translate(var(--dx), var(--dy)) scale(1); }
        }
        @keyframes orbitBerry {
          0% { transform: translate(0,0) rotate(0deg); }
          25% { transform: translate(7px,-5px) rotate(2deg); }
          50% { transform: translate(-6px,6px) rotate(-2deg); }
          75% { transform: translate(9px,4px) rotate(2deg); }
          100% { transform: translate(0,0) rotate(0deg); }
        }
      `}</style>
    </div>
  );
};

const MaracujaOrbit = ({ active }: { active: boolean }) => {
  const isMobile = useIsMobile();
  if (!active) return null;
  const scale = isMobile ? 0.6 : 1;
  const anchorX = -60;
  const anchorY = 0;
  const nodes = [
    { src: MARACUJA_ASSETS.esquerdaSuperior, dx: -210 + anchorX, dy: -360 + anchorY, size: 220, delay: 0.0 },
    { src: MARACUJA_ASSETS.direitaSuperior, dx: 120 + anchorX, dy: -320 + anchorY, size: 220, delay: 0.12 },
    { src: MARACUJA_ASSETS.esquerdaCentro, dx: -140 + anchorX, dy: -160 + anchorY, size: 240, delay: 0.24 },
    { src: MARACUJA_ASSETS.direitaCentro, dx: 60 + anchorX, dy: -140 + anchorY, size: 220, delay: 0.32 },
    { src: MARACUJA_ASSETS.esquerdaInferior, dx: -160 + anchorX, dy: 100 + anchorY, size: 200, delay: 0.40 },
    { src: MARACUJA_ASSETS.direitaInferior, dx: 10 + anchorX, dy: 100 + anchorY, size: 220, delay: 0.48 },
  ];
  const adjusted = nodes.map((n) => ({
    ...n,
    size: Math.round(n.size * scale),
    dx: Math.round(n.dx * scale),
    dy: Math.round(n.dy * scale),
  }));

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {adjusted.map((n, idx) => (
        <div
          key={idx}
          className="absolute"
          style={{
            left: "50%",
            top: "50%",
            animation: `toAnchor 720ms cubic-bezier(0.19, 1, 0.22, 1) ${n.delay}s both`,
            ...( { ['--dx']: `${n.dx}px`, ['--dy']: `${n.dy}px` } as React.CSSProperties ),
          }}
        >
          <div
            className="will-change-transform"
            style={{
              animation: `orbitTropic 4200ms ease-in-out ${n.delay + 0.72}s infinite`,
            }}
          >
            <Image
              src={ensureEncoded(n.src)}
              alt="maracuja-element"
              width={n.size}
              height={n.size}
              style={{ width: n.size, height: n.size, maxWidth: "none", maxHeight: "none" }}
            />
          </div>
        </div>
      ))}
      <style jsx>{`
        @keyframes toAnchor {
          0% { opacity: 0; transform: translate(0,0) scale(0.88); }
          100% { opacity: 1; transform: translate(var(--dx), var(--dy)) scale(1); }
        }
        @keyframes orbitTropic {
          0% { transform: translate(0,0) rotate(0deg); }
          25% { transform: translate(7px,-5px) rotate(2deg); }
          50% { transform: translate(-6px,6px) rotate(-2deg); }
          75% { transform: translate(9px,4px) rotate(2deg); }
          100% { transform: translate(0,0) rotate(0deg); }
        }
      `}</style>
    </div>
  );
};

const BananaOrbit = ({ active }: { active: boolean }) => {
  const isMobile = useIsMobile();
  if (!active) return null;
  const scale = isMobile ? 0.6 : 1;
  const anchorX = -60;
  const anchorY = 0;
  const nodes = [
    { src: BANANA_ASSETS.esquerdaSuperior, dx: -180 + anchorX, dy: -310 + anchorY, size: 160, delay: 0.0 },
    { src: BANANA_ASSETS.direitaSuperior, dx: 100 + anchorX, dy: -310 + anchorY, size: 220, delay: 0.1 },
    { src: BANANA_ASSETS.esquerdaCentro, dx: -180 + anchorX, dy: -140 + anchorY, size: 180, delay: 0.2 },
    { src: BANANA_ASSETS.centro, dx: -50 + anchorX, dy: 80 + anchorY, size: 200, delay: 0.3 },
    { src: BANANA_ASSETS.direitaCentro, dx: 180 + anchorX, dy: -80 + anchorY, size: 100, delay: 0.4 },
    { src: BANANA_ASSETS.esquerdaInferior, dx: -150 + anchorX, dy: 180 + anchorY, size: 120, delay: 0.5 },
    { src: BANANA_ASSETS.direitaInferior, dx: 140 + anchorX, dy: 140 + anchorY, size: 240, delay: 0.6 },
  ];
  const adjusted = nodes.map((n) => ({
    ...n,
    size: Math.round(n.size * scale),
    dx: Math.round(n.dx * scale),
    dy: Math.round(n.dy * scale),
  }));

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {adjusted.map((n, idx) => (
        <div
          key={idx}
          className="absolute"
          style={{
            left: "50%",
            top: "50%",
            animation: `toAnchor 720ms cubic-bezier(0.19, 1, 0.22, 1) ${n.delay}s both`,
            ...( { ['--dx']: `${n.dx}px`, ['--dy']: `${n.dy}px` } as React.CSSProperties ),
          }}
        >
          <div>
            <Image
              src={ensureEncoded(n.src)}
              alt="banana-element"
              width={n.size}
              height={n.size}
              style={{ width: n.size, height: n.size, maxWidth: "none", maxHeight: "none" }}
            />
          </div>
        </div>
      ))}
      <style jsx>{`
        @keyframes toAnchor {
          0% { opacity: 0; transform: translate(0,0) scale(0.88); }
          100% { opacity: 1; transform: translate(var(--dx), var(--dy)) scale(1); }
        }
        @keyframes orbitGroup {
          0% { transform: translate(0,0) rotate(0deg); }
          50% { transform: translate(6px,-4px) rotate(1deg); }
          100% { transform: translate(0,0) rotate(0deg); }
        }
      `}</style>
    </div>
  );
};
const TABS = ["Info", "Ingredientes", "Envio"];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("Info");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [dragX, setDragX] = useState(0);
  const [outgoingIndex, setOutgoingIndex] = useState<number | null>(null);
  const [exitAnimating, setExitAnimating] = useState(false);
  const [entering, setEntering] = useState(false);
  const [enterFrom, setEnterFrom] = useState<
    | "left"
    | "right"
    | "up"
    | "down"
    | "up-left"
    | "up-right"
    | "down-left"
    | "down-right"
  >("right");
  const [exitTo, setExitTo] = useState<
    | "left"
    | "right"
    | "up"
    | "down"
    | "up-left"
    | "up-right"
    | "down-left"
    | "down-right"
  >("left");

  const flavorDir = (src: string) => {
    if (src.includes("BANANA")) return "left";
    if (src.includes("BAUNILHA")) return "down";
    if (src.includes("BRIGADEIRO") || src.includes("BEIJINHO")) return "down-right";
    if (src.includes("CAPPUCCINO")) return "up-left";
    if (src.includes("CARAMELO")) return "down-left";
    if (src.includes("MORANGO")) return "right";
    if (src.includes("CHOCO") && src.includes("AMENDOIM")) return "left";
    if (src.includes("CHOCO") && src.includes("MORANGO")) return "right";
    if (src.includes("CHOCO-BRANCO")) return "up";
    if (src.includes("COOKIE")) return "down";
    if (src.includes("DOCE-DE-LEITE")) return "down-left";
    if (src.includes("LEITE-EM-PO")) return "up-right";
    if (src.includes("LEITE")) return "left";
    if (src.includes("MILK-CHAKE") || src.includes("MILK-SHAKE")) return "right";
    if (src.includes("MOUSSIE") || src.includes("MARACUJA")) return "up-right";
    if (src.includes("SOVRETE") || src.includes("CREME")) return "up";
    if (src.includes("TORTAS") || src.includes("LIMÃO")) return "up-left";
    return "left";
  };

  const opposite = (dir: string) => {
    switch (dir) {
      case "left":
        return "right";
      case "right":
        return "left";
      case "up":
        return "down";
      case "down":
        return "up";
      case "up-left":
        return "down-right";
      case "up-right":
        return "down-left";
      case "down-left":
        return "up-right";
      case "down-right":
        return "up-left";
      default:
        return "left";
    }
  };

  const startTransition = (nextIndex: number) => {
    setOutgoingIndex(activeIndex);
    const dir = flavorDir(PRODUCTS[nextIndex].src);
    setExitAnimating(false);
    setExitTo(dir);
    setEnterFrom(opposite(dir));
    setActiveIndex(nextIndex);
    setEntering(true);
    setTimeout(() => setExitAnimating(true), 20);
    setTimeout(() => setEntering(false), 20);
    setTimeout(() => {
      setOutgoingIndex(null);
      setExitAnimating(false);
    }, 520);
  };

  const handleNext = () => startTransition((activeIndex + 1) % PRODUCTS.length);
  const handlePrev = () =>
    startTransition(activeIndex === 0 ? PRODUCTS.length - 1 : activeIndex - 1);
  const handleDotClick = (index: number) => startTransition(index);

  const increaseQty = () => setQuantity((prev) => prev + 1);
  const decreaseQty = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const productScaleFor = (src: string) => {
    if (src.includes("LEITE")) return 0.92;
    return 1;
  };

const resolveFlavorImage = (src: string) => src;

  

  
  const renderDesktopInfoParagraph = () => (
    <>
      <span className="block">
        Whey Protein Growth: proteína pura, sem blends,
      </span>
      <span className="block">
        indicada para hipertrofia e definição. Suplemento de alto
      </span>
      <span className="block">
        valor biológico, com alta concentração de aminoácidos
      </span>
      <span className="block">
        essenciais, rico em glutamina e BCAA (incluindo leucina).
      </span>
    </>
  );

  const renderMobileInfoParagraph = () => (
    <>
      <span className="block">Whey Protein Growth: proteína pura, sem blends.</span>
      <span className="block">Indicada para hipertrofia e definição.</span>
      <span className="block">Alto valor biológico, com alta concentração de</span>
      <span className="block">aminoácidos essenciais, rico em glutamina e BCAA</span>
      <span className="block">(incluindo leucina).</span>
    </>
  );

  const getTabContent = () => {
    if (activeTab === "Info") return renderDesktopInfoParagraph();
    if (activeTab === "Ingredientes") {
      return (
        <>
          <span className="block">
            Ingredientes ilustrativos. Insira aqui a lista oficial de
          </span>
          <span className="block">
            ingredientes do produto conforme o rótulo da Growth.
          </span>
        </>
      );
    }
    return (
      <>
        <span className="block">
          Envio imediato conforme disponibilidade em estoque.
        </span>
        <span className="block">
          Aqui você pode informar prazos, formas de envio e
        </span>
        <span className="block">
          acompanhamento do pedido para o cliente.
        </span>
      </>
    );
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setTouchStartX(e.touches[0].clientX);
    setDragX(0);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX === null) return;
    const currentX = e.touches[0].clientX;
    const deltaX = currentX - touchStartX;
    const clamped = Math.max(-160, Math.min(160, deltaX));
    setDragX(clamped);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX === null) return;
    const endX = e.changedTouches[0].clientX;
    const deltaX = endX - touchStartX;
    const threshold = 50;

    if (deltaX > threshold) handlePrev();
    else if (deltaX < -threshold) handleNext();

    setTouchStartX(null);
    setDragX(0);
  };

  return (
  <section className="bg-[#121212] text-white min-h-screen w-full overflow-x-hidden overflow-y-hidden">
      <div className="w-full px-4 xl:px-16 py-8 xl:py-16">
        {/* MOBILE */}
        <div className="xl:hidden">
          <div className="flex flex-col items-center">
            <div
              className="relative w-full max-w-[320px] h-96 mx-auto rounded-[32px] bg-transparent overflow-visible"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <button
                type="button"
                aria-label="Sabor anterior"
                onClick={handlePrev}
                onKeyDown={(e) => e.key === "Enter" && handlePrev()}
                className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full border border-white/40 text-white/80 flex items-center justify-center bg-black/20 backdrop-blur-sm z-50 pointer-events-auto"
                tabIndex={0}
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Próximo sabor"
                onClick={handleNext}
                onKeyDown={(e) => e.key === "Enter" && handleNext()}
                className="absolute right-0 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full border border-white/40 text-white/80 flex items-center justify-center bg-black/20 backdrop-blur-sm z-50 pointer-events-auto"
                tabIndex={0}
              >
                ›
              </button>
              {(() => {
                const prevIndex = activeIndex === 0 ? PRODUCTS.length - 1 : activeIndex - 1;
                const nextIndex = (activeIndex + 1) % PRODUCTS.length;
                return (
                  <div className="pointer-events-none absolute inset-0 z-0">
                    <div
                      className="absolute inset-0"
                      style={{ transform: "translateX(-120%) scale(0.82)", filter: "blur(2px)", opacity: 0.38 }}
                    >
                      <Image
                        src={ensureEncoded(resolveFlavorImage(PRODUCTS[prevIndex].src))}
                        alt={PRODUCTS[prevIndex].alt}
                        fill
                        sizes="260px"
                        className="object-contain"
                      />
                    </div>
                    <div
                      className="absolute inset-0"
                      style={{ transform: "translateX(120%) scale(0.82)", filter: "blur(2px)", opacity: 0.38 }}
                    >
                      <Image
                        src={ensureEncoded(resolveFlavorImage(PRODUCTS[nextIndex].src))}
                        alt={PRODUCTS[nextIndex].alt}
                        fill
                        sizes="260px"
                        className="object-contain"
                      />
                    </div>
                  </div>
                );
              })()}
              {outgoingIndex !== null && (
                <div
                  className={
                    "absolute inset-0 will-change-transform transition-all duration-[560ms] ease-[cubic-bezier(0.19,1,0.22,1)] " +
                    (exitAnimating
                      ?
                        (exitTo === "left" ? "translate-x-[-120%]" : "") +
                        (exitTo === "right" ? "translate-x-[120%]" : "") +
                        (exitTo === "up" ? "-translate-y-[120%]" : "") +
                        (exitTo === "down" ? "translate-y-[120%]" : "") +
                        (exitTo === "up-left" ? "-translate-x-[120%] -translate-y-[120%]" : "") +
                        (exitTo === "up-right" ? "translate-x-[120%] -translate-y-[120%]" : "") +
                        (exitTo === "down-left" ? "-translate-x-[120%] translate-y-[120%]" : "") +
                        (exitTo === "down-right" ? "translate-x-[120%] translate-y-[120%]" : "") +
                        " opacity-0 scale-[0.96] rotate-[2deg] blur-[0.5px]"
                      : "translate-x-0 translate-y-0 opacity-100 scale-100 rotate-0 blur-0")
                  }
                  style={{ pointerEvents: "none" }}
                >
                  <Image
                    src={ensureEncoded(resolveFlavorImage(PRODUCTS[outgoingIndex].src))}
                    alt={PRODUCTS[outgoingIndex].alt}
                    fill
                    sizes="260px"
                    className="object-contain"
                    style={{ transform: `scale(${productScaleFor(PRODUCTS[outgoingIndex].src)})` }}
                  />
                </div>
              )}

              <div
                    className={
                      "absolute inset-0 will-change-transform transition-all duration-[560ms] ease-[cubic-bezier(0.19,1,0.22,1)] " +
                      (entering
                        ?
                          (enterFrom === "left" ? "translate-x-[-120%]" : "") +
                          (enterFrom === "right" ? "translate-x-[120%]" : "") +
                          (enterFrom === "up" ? "-translate-y-[120%]" : "") +
                          (enterFrom === "down" ? "translate-y-[120%]" : "") +
                          (enterFrom === "up-left" ? "-translate-x-[120%] -translate-y-[120%]" : "") +
                          (enterFrom === "up-right" ? "translate-x-[120%] -translate-y-[120%]" : "") +
                          (enterFrom === "down-left" ? "-translate-x-[120%] translate-y-[120%]" : "") +
                          (enterFrom === "down-right" ? "translate-x-[120%] translate-y-[120%]" : "") +
                          " opacity-0 scale-[1.04]"
                        : "translate-x-0 translate-y-0 opacity-100 scale-100")
                  }
                  style={{ transform: `translateX(${dragX}px)` }}
                >
                <Image
                  key={PRODUCTS[activeIndex].src}
                  src={ensureEncoded(resolveFlavorImage(PRODUCTS[activeIndex].src))}
                  alt={PRODUCTS[activeIndex].alt}
                  fill
                  sizes="(max-width: 640px) 320px, 320px"
                  className="object-contain"
                  style={{ transform: `scale(${productScaleFor(PRODUCTS[activeIndex].src)})` }}
                  priority={activeIndex === 0}
                />
                {PRODUCTS[activeIndex].src.includes("COOKIE") ? (
                  <CookieOrbit active={true} />
                ) : PRODUCTS[activeIndex].src.includes("DOCE-DE-LEITE") ? (
                  <DoceDeLeiteOrbit active={true} />
                ) : PRODUCTS[activeIndex].src.includes("LEITE-EM-PO") ? (
                  <LeiteEmPoOrbit active={true} />
                ) : PRODUCTS[activeIndex].src.includes("LEITE") ? (
                  <LeiteOrbit active={true} />
                ) : PRODUCTS[activeIndex].src.includes("BAUNILHA") ? (
                  <BaunilhaOrbit active={true} />
                ) : PRODUCTS[activeIndex].src.includes("BEIJINHO") ? (
                  <BeijinhoOrbit active={true} />
                ) : PRODUCTS[activeIndex].src.includes("BRIGADEIRO") ? (
                  <BrigadeiroOrbit active={true} />
                ) : PRODUCTS[activeIndex].src.includes("CAPPUCCINO") ? (
                  <CappuccinoOrbit active={true} />
                ) : PRODUCTS[activeIndex].src.includes("CARAMELO") ? (
                  <CarameloOrbit active={true} />
                ) : PRODUCTS[activeIndex].src.includes("CHOCOLATE-BRANCO") ? (
                  <ChocolateBrancoOrbit active={true} />
                ) : (PRODUCTS[activeIndex].src.includes("MILK-CHAKE") || PRODUCTS[activeIndex].src.includes("MILK-SHAKE")) ? (
                  <ChocolateMilkShakeOrbit active={true} />
                ) : PRODUCTS[activeIndex].src.includes("CHOCOLATE") ? (
                  <ChocolateOrbit active={true} />
                ) : PRODUCTS[activeIndex].src.includes("DOCE-DE-LEITE") ? (
                  <DoceDeLeiteOrbit active={true} />
                ) : PRODUCTS[activeIndex].src.includes("CHOCO-AMENDOIM") ? (
                  <ChocoAmendoimOrbit active={true} />
                ) : PRODUCTS[activeIndex].src.includes("CHOCO-MORANGO") ? (
                  <ChocoMorangoOrbit active={true} />
                ) : (PRODUCTS[activeIndex].src.includes("MORANGO") && !PRODUCTS[activeIndex].src.includes("CHOCO-MORANGO")) ? (
                  <MorangoOrbit active={true} />
                ) : PRODUCTS[activeIndex].src.includes("MARACUJA") ? (
                  <MaracujaOrbit active={true} />
                ) : PRODUCTS[activeIndex].src.includes("BANANA") ? (
                  <BananaOrbit active={true} />
                ) : (
                  <FlavorParticles flavorSrc={PRODUCTS[activeIndex].src} />
                )}
              </div>
          </div>

                <div className="mt-4 flex items-center justify-center gap-2">
                  {PRODUCTS.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleDotClick(index)}
                      className={
                        "w-2.5 h-2.5 rounded-full border cursor-pointer " +
                        (index === activeIndex
                          ? "border-[#d11919] bg-[#d11919]"
                          : "border-white bg-transparent")
                      }
                    />
                  ))}
                </div>
                <div className="mt-2 text-center text-[11px] text-white/70">Arraste para o lado</div>
          </div>

          <div className="mt-8 w-full max-w-[360px] mx-auto">
            <Image src="/Hero/LOGO.png" alt="Growth Supplements" width={140} height={38} className="object-contain mb-3 mx-auto" />
            <h1 className="text-[22px] font-extrabold leading-snug uppercase text-center">
              <span className="block">Whey Protein Growth.</span>
              <span className="block">Proteína do soro do</span>
              <span className="block">leite pura.</span>
            </h1>

            <p className="mt-4 text-[15px] leading-relaxed text-white text-center">
              {renderMobileInfoParagraph()}
            </p>

            <div className="mt-6 flex flex-col gap-3 w-full max-w-[360px] mx-auto">
              <div className="flex items-center gap-3 w-full justify-center">
                <div className="flex h-11 items-center rounded-md bg-[#e5e5e5] text-black">
                  <button type="button" onClick={decreaseQty} className="w-11 flex items-center justify-center text-xl font-semibold cursor-pointer">–</button>
                  <div className="w-11 text-center text-sm font-semibold">{quantity}</div>
                  <button type="button" onClick={increaseQty} className="w-11 flex items-center justify-center text-xl font-semibold cursor-pointer">+</button>
                </div>
                <div className="relative flex-1">
                  <button type="button" aria-haspopup="listbox" aria-expanded={dropdownOpen} aria-controls="flavor-list-mobile" onClick={() => setDropdownOpen((o) => !o)} className="h-11 w-full px-5 rounded-md bg-[#c60717] text-xs font-semibold uppercase tracking-wide hover:bg-[#aa0512] transition cursor-pointer">Selecionar sabor ▼</button>
                  {dropdownOpen && (
                    <div id="flavor-list-mobile" role="listbox" className="absolute z-50 mt-2 w-64 rounded-md bg-[#1f1f1f] border border-white/10 shadow-lg p-2">
                      {PRODUCTS.map((p, i) => (
                        <button key={p.id} role="option" aria-selected={i === activeIndex} onClick={() => { setDropdownOpen(false); startTransition(i); }} className="w-full text-left px-3 py-2 rounded text-sm hover:bg-white/10">{p.alt}</button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button type="button" className="h-11 w-full rounded-md bg-[#21A441] text-xs font-semibold uppercase tracking-wide hover:bg-[#1a8d37] transition cursor-pointer">Adicionar ao carrinho</button>
                <button type="button" aria-label="Carrinho" className="h-11 w-11 rounded-md border border-white/20 flex items-center justify-center text-white">🛒</button>
              </div>              
            </div>
          </div>
        </div>

        {/* DESKTOP */}
        <div className="hidden xl:flex xl:items-center xl:justify-between">
          <div className="xl:w-[48%] flex flex-col">
            <Image src="/Hero/LOGO.png" alt="Growth Supplements" width={160} height={44} className="object-contain mb-4" />
            <h1 className="text-4xl xl:text-[42px] font-extrabold uppercase leading-tight">
              <span className="block">Whey Protein Growth.</span>
              <span className="block">Proteína do soro do</span>
              <span className="block">leite pura.</span>
            </h1>

            <p className="mt-6 text-[17px] leading-relaxed text-white">
              {renderDesktopInfoParagraph()}
            </p>

            <div className="mt-8">
              <div className="text-3xl font-extrabold text-white">
                R$124,90{" "}
                <span className="text-[13px] font-semibold text-white align-super">
                  (por unidade)
                </span>
              </div>
              <div className="mt-2 text-[12px] uppercase text-white">
                No boleto ou no pix
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-4 w-fit">
              <div className="flex items-center gap-3">
                <div className="flex h-11 items-center rounded-md bg-white/95 text-black">
                  <button type="button" onClick={decreaseQty} className="w-11 flex items-center justify-center text-xl font-semibold cursor-pointer">–</button>
                  <div className="w-11 text-center text-sm font-semibold">{quantity}</div>
                  <button type="button" onClick={increaseQty} className="w-11 flex items-center justify-center text-xl font-semibold cursor-pointer">+</button>
                </div>
                <div className="relative">
                  <button type="button" aria-haspopup="listbox" aria-expanded={dropdownOpen} aria-controls="flavor-list-desktop" onClick={() => setDropdownOpen((o) => !o)} className="h-11 px-6 rounded-md bg-[#c60717] text-xs font-semibold uppercase tracking-wide hover:bg-[#aa0512] transition cursor-pointer">Selecionar sabor ▼</button>
                  {dropdownOpen && (
                    <div id="flavor-list-desktop" role="listbox" className="absolute z-50 mt-2 w-64 rounded-md bg-[#1f1f1f] border border-white/10 shadow-lg p-2">
                      {PRODUCTS.map((p, i) => (
                        <button key={p.id} role="option" aria-selected={i === activeIndex} onClick={() => { setDropdownOpen(false); startTransition(i); }} className="w-full text-left px-3 py-2 rounded text-sm hover:bg-white/10">{p.alt}</button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-[16px] uppercase text-white">
              <span className="text-white">Envio estoque</span>
              <span className="flex items-center gap-2">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-white text-[11px]">
                  ✓
                </span>
                Envio imediato
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-white text-[11px]">
                  ✓
                </span>
              </span>
            </div>
              <div className="flex items-center gap-3">
                <button type="button" className="h-11 w-full rounded-md bg-[#21A441] text-xs font-semibold uppercase tracking-wide hover:bg-[#1a8d37] transition cursor-pointer">Adicionar ao carrinho</button>
                <button type="button" aria-label="Carrinho" className="h-11 w-11 rounded-md border border-white/20 flex items-center justify-center text-white">🛒</button>
              </div>
            </div>

            

            <div className="mt-8">
              <div className="flex items-center gap-6 text-sm font-semibold uppercase text-white">
                {TABS.map((tab) => {
                  const active = tab === activeTab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={
                        "pb-2 border-b-2 cursor-pointer transition " +
                        (active
                          ? "border-[#d11919]"
                          : "border-transparent hover:text-neutral-200")
                      }
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-white">
                {getTabContent()}
              </p>
            </div>
          </div>

          {/* desktop right */}
          <div className="xl:w-[60%] relative rightPaneBg min-h-[720px] flex items-center justify-between">
            <div className="absolute inset-0 -z-10 pointer-events-none bg-no-repeat bg-right bg-contain opacity-30" style={{ backgroundImage: "url('/Hero/G-DA-LOGO.png')" }} />
            <div className="relative z-10 flex items-center gap-8">
              <div className="flex flex-col items-center">
                <div className="relative w-[560px] h-[720px] rounded-[48px] bg-transparent overflow-visible">
                  {outgoingIndex !== null && (
                    <div
                      className={
                        "absolute inset-0 will-change-transform transition-all duration-[560ms] ease-[cubic-bezier(0.19,1,0.22,1)] " +
                        (exitAnimating
                          ?
                            (exitTo === "left" ? "translate-x-[-120%]" : "") +
                            (exitTo === "right" ? "translate-x-[120%]" : "") +
                            (exitTo === "up" ? "-translate-y-[120%]" : "") +
                            (exitTo === "down" ? "translate-y-[120%]" : "") +
                            (exitTo === "up-left" ? "-translate-x-[120%] -translate-y-[120%]" : "") +
                            (exitTo === "up-right" ? "translate-x-[120%] -translate-y-[120%]" : "") +
                            (exitTo === "down-left" ? "-translate-x-[120%] translate-y-[120%]" : "") +
                            (exitTo === "down-right" ? "translate-x-[120%] translate-y-[120%]" : "") +
                            " opacity-0 scale-[0.96] rotate-[2deg] blur-[0.5px]"
                          : "translate-x-0 translate-y-0 opacity-100 scale-100 rotate-0 blur-0")
                      }
                    >
                      <Image
                        src={ensureEncoded(resolveFlavorImage(PRODUCTS[outgoingIndex].src))}
                        alt={PRODUCTS[outgoingIndex].alt}
                        fill
                        sizes="(min-width: 1280px) 560px, 560px"
                        className="object-contain"
                        style={{ transform: `scale(${productScaleFor(PRODUCTS[outgoingIndex].src)})` }}
                      />
                    </div>
                  )}

                  <div
                    className={
                      "absolute inset-0 will-change-transform transition-all duration-[560ms] ease-[cubic-bezier(0.19,1,0.22,1)] " +
                      (entering
                        ?
                          (enterFrom === "left" ? "translate-x-[-120%]" : "") +
                          (enterFrom === "right" ? "translate-x-[120%]" : "") +
                          (enterFrom === "up" ? "-translate-y-[120%]" : "") +
                          (enterFrom === "down" ? "translate-y-[120%]" : "") +
                          (enterFrom === "up-left" ? "-translate-x-[120%] -translate-y-[120%]" : "") +
                          (enterFrom === "up-right" ? "translate-x-[120%] -translate-y-[120%]" : "") +
                          (enterFrom === "down-left" ? "-translate-x-[120%] translate-y-[120%]" : "") +
                          (enterFrom === "down-right" ? "translate-x-[120%] translate-y-[120%]" : "") +
                          " opacity-0 scale-[1.04]"
                        : "translate-x-0 translate-y-0 opacity-100 scale-100")
                  }
                >
                    <Image
                      key={PRODUCTS[activeIndex].src}
                      src={ensureEncoded(resolveFlavorImage(PRODUCTS[activeIndex].src))}
                      alt={PRODUCTS[activeIndex].alt}
                      fill
                      sizes="(min-width: 1280px) 560px, 560px"
                      className="object-contain"
                      style={{ transform: `scale(${productScaleFor(PRODUCTS[activeIndex].src)})` }}
                      priority={activeIndex === 0}
                    />
                    {PRODUCTS[activeIndex].src.includes("COOKIE") ? (
                      <CookieOrbit active={true} />
                    ) : PRODUCTS[activeIndex].src.includes("DOCE-DE-LEITE") ? (
                      <DoceDeLeiteOrbit active={true} />
                    ) : PRODUCTS[activeIndex].src.includes("LEITE-EM-PO") ? (
                      <LeiteEmPoOrbit active={true} />
                    ) : PRODUCTS[activeIndex].src.includes("LEITE") ? (
                      <LeiteOrbit active={true} />
                    ) : PRODUCTS[activeIndex].src.includes("BAUNILHA") ? (
                      <BaunilhaOrbit active={true} />
                    ) : PRODUCTS[activeIndex].src.includes("BEIJINHO") ? (
                      <BeijinhoOrbit active={true} />
                    ) : PRODUCTS[activeIndex].src.includes("BRIGADEIRO") ? (
                      <BrigadeiroOrbit active={true} />
                    ) : PRODUCTS[activeIndex].src.includes("CAPPUCCINO") ? (
                      <CappuccinoOrbit active={true} />
                    ) : PRODUCTS[activeIndex].src.includes("CARAMELO") ? (
                      <CarameloOrbit active={true} />
                    ) : PRODUCTS[activeIndex].src.includes("CHOCOLATE-BRANCO") ? (
                      <ChocolateBrancoOrbit active={true} />
                    ) : (PRODUCTS[activeIndex].src.includes("MILK-CHAKE") || PRODUCTS[activeIndex].src.includes("MILK-SHAKE")) ? (
                      <ChocolateMilkShakeOrbit active={true} />
                    ) : PRODUCTS[activeIndex].src.includes("CHOCOLATE") ? (
                      <ChocolateOrbit active={true} />
                    ) : PRODUCTS[activeIndex].src.includes("DOCE-DE-LEITE") ? (
                      <DoceDeLeiteOrbit active={true} />
                    ) : PRODUCTS[activeIndex].src.includes("CHOCO-AMENDOIM") ? (
                      <ChocoAmendoimOrbit active={true} />
                    ) : PRODUCTS[activeIndex].src.includes("CHOCO-MORANGO") ? (
                      <ChocoMorangoOrbit active={true} />
                    ) : (PRODUCTS[activeIndex].src.includes("MORANGO") && !PRODUCTS[activeIndex].src.includes("CHOCO-MORANGO")) ? (
                      <MorangoOrbit active={true} />
                    ) : PRODUCTS[activeIndex].src.includes("MARACUJA") ? (
                      <MaracujaOrbit active={true} />
                    ) : PRODUCTS[activeIndex].src.includes("BANANA") ? (
                      <BananaOrbit active={true} />
                    ) : (
                      <FlavorParticles flavorSrc={PRODUCTS[activeIndex].src} />
                    )}
                  </div>
                </div>
                
                <div className="mt-4 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="h-9 w-9 border border-white rounded-md flex items-center justify-center text-sm hover:bg-transparent transition cursor-pointer"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="h-9 w-9 border border-white rounded-md flex items-center justify-center text-sm hover:bg-transparent transition cursor-pointer"
                  >
                    ›
                  </button>
                </div>
              </div>

              <div className="relative z-10 scrollList flex flex-col gap-6 h-[844px] overflow-y-auto overflow-x-hidden pr-3 snap-y snap-mandatory scroll-smooth pointer-events-auto py-4">
                {PRODUCTS.map((_, index) => {
                  const tilt = index % 3 === 0 ? "rotate-[12deg]" : index % 3 === 1 ? "rotate-[-9deg]" : "rotate-[6deg]";
                  const shift = index % 3 === 0 ? "translate-x-[-8px]" : index % 3 === 1 ? "translate-x-[6px]" : "translate-x-[-2px]";
                  return (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleDotClick(index)}
                      className={
                        "relative w-[187px] h-[260px] overflow-visible transition cursor-pointer snap-center flex-none bg-transparent"
                       }
                      >
                      <div className={"absolute inset-0 " + tilt + " " + shift + " hover:scale-[1.03] will-change-transform"}>
                        <Image
                          src={resolveFlavorImage(PRODUCTS[index].src)}
                          alt={PRODUCTS[index].alt}
                          width={187}
                          height={260}
                          className="w-full h-full object-contain"
                        />
                      </div>
                     </button>
                   );
                 })}
                
                <style jsx>{`
                  .bg-fallback {
                    background-color: rgba(0,0,0,0.02);
                    background-color: transparent;
                  }
                  @media (prefers-color-scheme: dark) {
                    .bg-fallback {
                      background-color: rgba(255,255,255,0.04);
                      background-color: transparent;
                    }
                  }
                  .scrollList { scrollbar-width: none; -ms-overflow-style: none; overscroll-behavior: contain; }
                  .scrollList::-webkit-scrollbar { width: 0 !important; height: 0 !important; background: transparent; }
                  .scrollList::-webkit-scrollbar-thumb { background: transparent; }
                  .scrollList::-webkit-scrollbar-track { background: transparent; }
                `}</style>
              </div>
              <div className="hidden xl:flex flex-col items-center gap-4 pl-6">
                {PRODUCTS.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleDotClick(index)}
                    className={
                      "w-3 h-3 rounded-full border cursor-pointer transition " +
                      (index === activeIndex
                        ? "border-[#d11919] bg-[#d11919] shadow-[0_0_8px_rgba(0,0,0,0.25)]"
                        : "border-white/70 bg-transparent")
                    }
                  />
                ))}
              </div>
            </div>

            
          </div>
        </div>
      </div>
    </section>
  );
}
