import { useState } from "react";
import FormVenda from "../components/FormVenda";

function quemSomos({ aoAdicionarVeiculo, carregando }) {
  const [formAberto, setFormAberto] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center py-16">
      <article className="flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-6 text-center">
        <h1 className="mb-5 text-4xl font-bold text-blue-950">Quem Somos</h1>
        <p className="mb-6 text-lg leading-relaxed text-slate-600">Somos uma empresa dedicada a fornecer os melhores produtos e serviços para nossos clientes.</p>
        <p className="mb-6 text-lg leading-relaxed text-slate-600">Nosso objetivo é garantir a satisfação total de nossos clientes, oferecendo produtos de alta qualidade e um atendimento excepcional.</p>
        <p className="mb-6 text-lg leading-relaxed text-slate-600">Agradecemos por escolher nossa empresa e esperamos continuar atendendo suas necessidades no futuro.</p>
        <button
          type="button"
          onClick={() => setFormAberto(true)}
          className="mt-2 cursor-pointer rounded-md bg-blue-700 px-5 py-2.5 font-semibold text-white shadow-sm transition hover:bg-blue-800 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-300"
        >
          Quero vender com vocês!
        </button>
      </article>
      {formAberto && <FormVenda aoFechar={() => setFormAberto(false)} aoAdicionarVeiculo={aoAdicionarVeiculo} carregando={carregando} />}
    </div>
  )
}

export default quemSomos