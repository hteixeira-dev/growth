// components/TeamGrowthVideos/index.jsx
"use client";

export default function TeamGrowthVideos() {
  return (
    <section className="bg-[#121212] text-white w-full pt-16 pb-40 select-none">
      <div className="w-full px-4 xl:px-56">
        {/* MOBILE */}
        <div className="xl:hidden flex flex-col items-center text-center">
          <h2 className="text-[26px] font-extrabold uppercase leading-tight">
            <span className="block">Opinião dos atletas</span>
            <span className="block">
              do <span className="text-[#e02121]">Team Growth</span>
            </span>
            <span className="block">sobre o whey</span>
            <span className="block">protein</span>
          </h2>

          {/* vídeo principal mobile */}
          <div className="mt-6 relative w-full max-w-[360px]">
            <div className="w-full h-96 rounded-[28px] bg-[#111] flex items-center justify-center mx-auto">
              <span className="text-xs opacity-60">Vídeo principal</span>
            </div>

            {/* vídeo lateral superior esquerda */}
            <div
              className="
                absolute
                -top-8
                left-[-18px]
                w-[130px] h-[95px]
                bg-[#111]
                rounded-[22px]
                rotate-[14deg]
                shadow-[0_18px_32px_rgba(0,0,0,0.55)]
                flex items-center justify-center
              "
            >
              <span className="text-[10px] opacity-70">Vídeo lateral</span>
            </div>

            {/* vídeo lateral inferior direita */}
            <div
              className="
                absolute
                -bottom-10
                right-[-18px]
                w-[130px] h-[95px]
                bg-[#111]
                rounded-[22px]
                rotate-[-14deg]
                shadow-[0_18px_32px_rgba(0,0,0,0.55)]
                flex items-center justify-center
              "
            >
              <span className="text-[10px] opacity-70">Vídeo lateral</span>
            </div>
          </div>

          <p className="mt-14 text-[15px] leading-relaxed opacity-90 max-w-[380px]">
            A escolha dos atletas que buscam mais força, mais recuperação e mais
            desempenho, com um whey criado para entregar resultados reais, alta
            pureza, sabor superior e a confiança de quem vive performance todos os dias.
          </p>

          <button
            type="button"
            className="
              mt-8 h-11 px-8 rounded-full 
              bg-[#12a12f] text-[11px] font-semibold uppercase tracking-wide 
              hover:bg-[#0f8a28] transition
            "
          >
            Adicionar whey protein ao carrinho
          </button>
        </div>

        {/* DESKTOP */}
        <div className="hidden xl:flex items-center justify-center gap-32 mt-12">
          {/* BLOCO DO VÍDEO */}
          <div className="relative flex-shrink-0 translate-x-[-20px] w-[500px]">
            <div className="relative w-full pb-[90%] bg-[#111] rounded-[40px] overflow-hidden flex items-center justify-center">
              <span className="text-sm opacity-60">Frame do vídeo principal</span>
            </div>

            {/* vídeo secundário superior direito */}
            <div
              className="
                absolute
                -top-14
                right-[-70px]
                w-[170px] h-[115px]
                bg-[#111]
                rounded-[28px]
                rotate-[14deg]
                shadow-[0_22px_36px_rgba(0,0,0,0.55)]
                flex items-center justify-center
              "
            >
              <span className="text-[11px] opacity-70">Vídeo lateral</span>
            </div>

            {/* vídeo secundário inferior direito */}
            <div
              className="
                absolute
                -bottom-16
                right-[-60px]
                w-[170px] h-[115px]
                bg-[#111]
                rounded-[28px]
                rotate-[-14deg]
                shadow-[0_22px_36px_rgba(0,0,0,0.55)]
                flex items-center justify-center
              "
            >
              <span className="text-[11px] opacity-70">Vídeo lateral</span>
            </div>
          </div>

          {/* BLOCO DE TEXTO */}
          <div className="flex-1 max-w-[520px] translate-x-[30px]">
            <h2 className="text-[32px] font-extrabold uppercase leading-tight">
              <span className="block">Opinião dos atletas</span>
              <span className="block">
                do <span className="text-[#e02121]">Team Growth</span>
              </span>
              <span className="block">sobre o whey</span>
              <span className="block">protein</span>
            </h2>

            <p className="mt-6 text-[17px] leading-relaxed opacity-90">
              A escolha dos atletas que buscam mais força, mais recuperação e mais
              desempenho, com um whey criado para entregar resultados reais, alta
              pureza, sabor superior e a confiança de quem vive performance todos os dias.
            </p>

            <button
              type="button"
              className="
                mt-8 h-11 px-10 rounded-full 
                bg-[#12a12f] text-[11px] font-semibold uppercase tracking-wide 
                hover:bg-[#0f8a28] transition
              "
            >
              Adicionar whey protein ao carrinho
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
