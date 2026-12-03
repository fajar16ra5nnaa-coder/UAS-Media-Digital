import React from "react";
import Image from "next/image";

export function ProblemHeroCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#E7BE6A] bg-gradient-to-br from-[#FBD98F] via-[#FCE0A3] to-[#FDEFC8] p-3.5 pb-4 pt-8 shadow-[0_10px_24px_rgba(120,72,20,0.18)] sm:p-4 sm:pt-8">
      {/* Label washi tape */}
      <span className="rs-tape absolute left-4 top-2.5 z-10 rotate-[-3deg]">
        Pengantar
      </span>

      {/* Kartu cerita */}
      <div className="relative z-0 mt-2 rounded-2xl border-[3px] border-[#8B5CF6] bg-white p-3 shadow-[0_8px_16px_rgba(120,72,20,0.15)] sm:p-3.5">
        <div className="flex items-start gap-3">
          <Image
            src="/images/rosie-album.png"
            alt="Sampul album solo Rosé BLACKPINK — 'rosie'"
            width={256}
            height={256}
            className="h-24 w-24 shrink-0 rotate-[-2deg] rounded-md border border-slate-200 object-cover shadow-md sm:h-28 sm:w-28"
          />
          <p className="font-typewriter text-[10px] leading-[1.6] text-slate-700 sm:text-[10.5px]">
            Raya sangat mengidolakan Rosé BLACKPINK. Ia sudah menabung sejak
            lama untuk membeli album solo Rosé yang berjudul{" "}
            <span className="font-bold text-slate-900">“rosie”</span>. Harga
            album <span className="font-bold text-slate-900">“rosie”</span>{" "}
            yang diinginkan Raya adalah{" "}
            <span className="font-bold text-slate-900">35.000 Won</span> atau
            setara dengan{" "}
            <span className="font-bold text-slate-900">Rp4.000.000</span>. Raya
            menyimpan uang di tabungan ayah dan tabungan ibunya dengan{" "}
            <span className="font-bold text-slate-900">nominal yang sama</span>.
            Raya juga memiliki uang yang ia simpan sendiri sebesar{" "}
            <span className="font-bold text-slate-900">Rp500.000</span>.{" "}
            <span className="font-bold text-[#7C3AED]">
              Menurutmu, apakah Raya bisa membeli album rosie tersebut?
            </span>
          </p>
        </div>
      </div>

      {/* Dialog komik */}
      <div className="mt-4 flex flex-wrap items-start justify-center gap-2 sm:mt-5">
        <div className="rs-bubble rs-bubble--left order-1 w-[47%] sm:w-[30%]">
          Aku ingin sekali membeli album “rosie” tetapi harganya mahal
        </div>
        <div className="rs-bubble rs-bubble--right order-2 w-[47%] sm:order-3 sm:w-[30%]">
          Memangnya berapa jumlah uangmu, Raya?
        </div>
        <div className="order-3 -mt-1 flex w-full justify-center sm:order-2 sm:mt-0 sm:w-auto sm:flex-1">
          <Image
            src="/images/raya-teman.png"
            alt="Raya (baju hijau, kuncir tinggi) berbincang dengan temannya (baju ungu, kilat kuning) yang sedang berpikir"
            width={520}
            height={475}
            draggable={false}
            className="w-32 select-none mix-blend-multiply sm:w-40 lg:w-44"
          />
        </div>
      </div>

      {/* Penutup — kata saja, tanpa tombol */}
      <p className="mt-4 text-center text-[14px] font-extrabold leading-snug text-[#5B4519] sm:text-[15px]">
        Ternyata, permasalahan Raya ini bisa kita selesaikan menggunakan{" "}
        <span className="text-[#7C3AED]">PLSV</span>.
      </p>
      <p className="mt-1 text-center text-[11px] font-semibold leading-snug text-[#8A6A2F]">
        Penasaran bagaimana caranya? Ayo, kita buktikan bersama di lab!
      </p>
    </div>
  );
}
