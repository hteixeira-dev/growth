// components/Newsletter/index.jsx
"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // futura integração
  };

  return (
    <section className="bg-[#e3e3e3] text-black w-full py-10 lg:py-12">
      <div className="px-4 xl:px-56 max-w-[1500px] mx-auto">
        <h2 className="text-center font-extrabold uppercase leading-snug text-[17px] lg:text-[18px] max-w-[880px] mx-auto">
          Cadastre seu e-mail e receba promoções e novidades exclusivas da
          GSuplementos
        </h2>

        <form
          onSubmit={handleSubmit}
          className="mt-6 lg:mt-8 flex flex-col gap-4 lg:flex-row lg:items-stretch lg:justify-center"
        >
          <div className="w-full lg:max-w-[640px]">
            <div className="w-full h-14 lg:h-12 rounded-md bg-[#181818] flex items-center px-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Digite seu e-mail"
                className="w-full bg-transparent outline-none border-none text-sm lg:text-[13px] text-white placeholder:text-[#c2c2c2]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full lg:w-auto lg:min-w-[210px] h-14 lg:h-12 rounded-md bg-[#c60717] text-white text-sm lg:text-[13px] font-semibold uppercase tracking-wide flex items-center justify-center hover:bg-[#aa0512] transition cursor-pointer"
          >
            Enviar
          </button>
        </form>
      </div>
    </section>
  );
}
