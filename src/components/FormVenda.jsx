import { useState } from "react"

function FormVenda ({ aoFechar, aoAdicionarVeiculo, carregando }) {
    
    const [novoVeiculo, setNovoVeiculo] = useState({
        imagem: "",
        marca: "",
        nome: "",
        km: "",
        combustivel: "",
        cambio: "",
        categoria: "",
        valor: "",
        descricao: ""
    });

    function atualizarCampo(evento) {
        const { name, value } = evento.target;
        setNovoVeiculo({ ...novoVeiculo, [name]: value });
    }

    async function cadastrarVenda(submit) {
        submit.preventDefault();
        await aoAdicionarVeiculo(novoVeiculo);
        aoFechar();
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-blue-950/70 px-4 py-8 backdrop-blur-sm">
            <button className="absolute right-5 top-5 cursor-pointer rounded-md border border-white/30 px-2.5 py-1.5 text-white transition hover:border-white hover:bg-white/10 hover:text-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-300" 
                onClick={aoFechar}>X
            </button>
            <div className="w-full max-w-xl">
            <h1 className="mb-4 text-center text-3xl font-bold text-blue-50">Formulário de Venda</h1>
            <form onSubmit={cadastrarVenda} className="max-h-[82vh] w-full overflow-y-auto rounded-xl border border-blue-100 bg-white p-6 text-slate-900 shadow-2xl sm:p-8">
                <div className="mb-4">
                    <label className="mb-2 block font-bold text-slate-700" htmlFor="nome">Nome:</label>
                    <input required value={novoVeiculo.nome} onChange={atualizarCampo} className="w-full rounded-md border border-slate-300 bg-slate-50 p-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100" type="text" id="nome" name="nome" />
                </div>
                <div className="mb-4">
                    <label className="mb-2 block font-bold text-slate-700" htmlFor="marca">Marca:</label>
                    <input required value={novoVeiculo.marca} onChange={atualizarCampo} className="w-full rounded-md border border-slate-300 bg-slate-50 p-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100" type="text" id="marca" name="marca" />
                </div>
                <div className="mb-4">
                    <label className="mb-2 block font-bold text-slate-700" htmlFor="imagem">URL da imagem:</label>
                    <input required value={novoVeiculo.imagem} onChange={atualizarCampo} className="w-full rounded-md border border-slate-300 bg-slate-50 p-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100" type="url" id="imagem" name="imagem" placeholder="https://exemplo.com/foto.jpg" />
                </div>
                <div className="mb-4">
                    <label className="mb-2 block font-bold text-slate-700" htmlFor="km">Quilometragem:</label>
                    <input required value={novoVeiculo.km} onChange={atualizarCampo} className="w-full rounded-md border border-slate-300 bg-slate-50 p-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100" type="text" id="km" name="km" placeholder="40.000" />
                </div>
                <div className="mb-4">
                    <label className="mb-2 block font-bold text-slate-700" htmlFor="combustivel">Combustível:</label>
                    <input required value={novoVeiculo.combustivel} onChange={atualizarCampo} className="w-full rounded-md border border-slate-300 bg-slate-50 p-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100" type="text" id="combustivel" name="combustivel" />
                </div>
                <div className="mb-4">
                    <label className="mb-2 block font-bold text-slate-700" htmlFor="cambio">Câmbio:</label>
                    <input required value={novoVeiculo.cambio} onChange={atualizarCampo} className="w-full rounded-md border border-slate-300 bg-slate-50 p-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100" type="text" id="cambio" name="cambio" />
                </div>
                <div className="mb-4">
                    <label className="mb-2 block font-bold text-slate-700" htmlFor="categoria">Categoria:</label>
                    <select required value={novoVeiculo.categoria} onChange={atualizarCampo} className="w-full rounded-md border border-slate-300 bg-slate-50 p-2.5 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100" id="categoria" name="categoria">
                        <option value="" disabled>Selecione uma categoria</option>
                        <option value="Carro">Carro</option>
                        <option value="Moto">Moto</option>
                        <option value="Pick-up">Pick-up</option>
                    </select>
                </div>
                <div className="mb-4">
                    <label className="mb-2 block font-bold text-slate-700" htmlFor="valor">Valor do veículo:</label>
                    <input required value={novoVeiculo.valor} onChange={atualizarCampo} className="w-full rounded-md border border-slate-300 bg-slate-50 p-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100" type="text" id="valor" name="valor" placeholder="R$ 120.000" />
                </div>
                <div className="mb-4">
                    <label className="mb-2 block font-bold text-slate-700" htmlFor="descricao">Descrição do veículo:</label>
                    <textarea required value={novoVeiculo.descricao} onChange={atualizarCampo} className="w-full rounded-md border border-slate-300 bg-slate-50 p-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100" id="descricao" name="descricao" rows="3" placeholder="Conte um pouco sobre o veículo" />
                </div>
                <button disabled={carregando} className="w-full rounded-md bg-blue-700 px-5 py-2.5 font-semibold text-white shadow-sm transition hover:bg-blue-800 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-300 disabled:cursor-wait disabled:opacity-60" type="submit">
                    {carregando ? 'carregando...' : 'solicitar avaliação'}
                </button>
               
            </form>
            </div>
        </div>
        
    )
}

export default FormVenda