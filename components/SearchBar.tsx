"use client";

import { Search } from "lucide-react";

interface SearchBarProps {
  placeholder?: string;
}

export default function SearchBar({
  placeholder = "Pesquisar música, artista ou categoria..."
}: SearchBarProps) {
  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="flex items-center bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden shadow-lg">

        <div className="px-5">
          <Search className="text-slate-400" size={22} />
        </div>

        <input
          type="text"
          placeholder={placeholder}
          className="flex-1 bg-transparent py-4 pr-4 outline-none text-white placeholder:text-slate-500"
        />

        <button
          className="bg-green-600 hover:bg-green-700 px-8 py-4 font-semibold transition"
        >
          Buscar
        </button>

      </div>
    </div>
  );
}