
function ProdutoCard({imagem, marca, nome, km, combustivel, cambio, valor, descricao, aoClicar, mostrarKm = true}) {
  return (
    <section className="w-full overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <img className="h-44 w-full object-cover transition duration-300 hover:scale-105" src={imagem} alt={nome || marca} 
        onClick={aoClicar}
      />
      <div className="p-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-700">{marca}</h2>
          <h3 className="mt-1 text-lg font-bold text-blue-950">{nome}</h3>
          <p className="mt-2 text-lg font-bold text-blue-700">{valor}</p>
          <div className="mt-4 space-y-1 text-sm text-slate-600">
            {mostrarKm && <p>{km} km</p>}
            <p>{combustivel}</p>
            <p>{cambio}</p>
          </div>
          <p className="mt-4 border-t border-slate-100 pt-3 text-sm leading-relaxed text-slate-500">{descricao}</p>
      </div>
    </section>
  );
}

export default ProdutoCard;