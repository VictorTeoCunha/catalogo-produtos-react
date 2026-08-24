import { useState } from "react";
import FormVenda from "./FormVenda";

function AbrirMenu({ aoFechar, aoAdicionarVeiculo, carregando }) {
  const [formAberto, setFormAberto] = useState(false);

  const handleNavClick = () => {
    if (aoFechar) aoFechar();
  };

  return (
    <aside className="fixed right-0 top-0 z-40 h-full w-72 border-l border-blue-900/40 bg-blue-950 p-6 text-white shadow-2xl">
      <button 
        className="absolute right-4 top-4 cursor-pointer rounded-md px-2 py-1 text-white transition hover:bg-white/10 hover:text-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-300" 
        onClick={aoFechar}
      >
        X
      </button>

      <ul className="mt-12 space-y-2">
        <li className="mb-2">
          <a 
            href="#home" 
            onClick={handleNavClick} 
            className="block rounded-md px-3 py-2 transition hover:bg-white/10 hover:text-blue-200"
          >
            Home
          </a>
        </li>
        <li className="mb-2">
          <a 
            href="#categorias" 
            onClick={handleNavClick} 
            className="block rounded-md px-3 py-2 transition hover:bg-white/10 hover:text-blue-200"
          >
            Categorias
          </a>
        </li>
        <li className="mb-2">
          <button 
            type="button"
            onClick={() => setFormAberto(true)} 
            className="w-full text-left block rounded-md px-3 py-2 transition hover:bg-white/10 hover:text-blue-200 cursor-pointer"
          >
            Quero vender
          </button>
        </li>
      </ul>

      {formAberto && <FormVenda aoFechar={() => setFormAberto(false)} aoAdicionarVeiculo={aoAdicionarVeiculo} carregando={carregando} />}
    </aside>
  );
}

export default AbrirMenu;