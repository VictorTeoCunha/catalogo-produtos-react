import ProdutoCard from "../components/ProdutoCard";

function Home({ veiculos, categoria = 'Todos', carregando }) {
    const veiculosFiltrados = categoria === 'Todos' 
        ? veiculos 
        : veiculos.filter(veiculo => veiculo.categoria === categoria);
    return (
        <>
            <h1 className="m-12 mb-4 text-center text-3xl font-bold text-blue-950">Veículos disponíveis</h1>
            <p id="home" className="mb-10 text-center text-slate-500 italic">Seu sonho, nossa realização!</p>
            {carregando ? <p className="col-span-full py-12 text-center text-lg font-semibold text-blue-700">carregando...</p> : <article className="grid grid-cols-2 gap-5 p-4 md:grid-cols-3 lg:grid-cols-4">
                    {veiculosFiltrados.map((veiculo) => (
                        <ProdutoCard 
                            key={veiculo.id} 
                            imagem={veiculo.imagem}
                            marca={veiculo.marca}
                            nome={veiculo.nome}
                            km={veiculo.km}
                            combustivel={veiculo.combustivel}
                            cambio={veiculo.cambio}
                            valor={veiculo.valor}
                            descricao={veiculo.descricao}
                        />
                    ))}
            </article>}
        </>
    )
}

export default Home