import './App.css'
import Header from './components/Header'
import Home from './pages/Home'
import Sobre from './pages/Sobre'
import Footer from './pages/Footer'
import SelecionarCategoria from './components/SelecionarCategoria'
import { useEffect, useState } from 'react'
import { mockVeiculos } from './data/mockVeiculos'

function App() {

  const [categoriaSelecionada, setCategoriaSelecionada] = useState('Todos');
  const [veiculos, setLista] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const buscarVeiculos = setTimeout(() => {
      setLista(mockVeiculos);
      setCarregando(false);
    }, 800);

    return () => clearTimeout(buscarVeiculos);
  }, []);

  function atualizarCategoria(categoria) {
    setCarregando(true);
    setTimeout(() => {
      setCategoriaSelecionada(categoria);
      setCarregando(false);
    }, 800);
  }

  function adicionarVeiculo(novoVeiculo) {
    setCarregando(true);
    return new Promise((resolver) => {
      setTimeout(() => {
        setLista((listaAtual) => [
          ...listaAtual,
          { ...novoVeiculo, id: listaAtual.length + 1 }
        ]);
        setCarregando(false);
        resolver();
      }, 800);
    });
  }

  return (
    <div className="App min-h-screen bg-slate-50 text-slate-900">
      <Header aoAdicionarVeiculo={adicionarVeiculo} carregando={carregando}/>
      <main className="flex flex-col items-center justify-center">
          <Home veiculos={veiculos} categoria={categoriaSelecionada} carregando={carregando} />
          <button id="categorias"
            className="m-12 cursor-pointer rounded-lg bg-blue-700 px-5 py-2.5 font-semibold text-white shadow-sm transition hover:bg-blue-800 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-300" 
            onClick={() => {
              if (categoriaSelecionada === 'Todos') {
                alert('Você já está visualizando todos os veículos.');
              } 
                atualizarCategoria('Todos');
            }}
            >Ver mais</button>
          <h2  className="m-12 mb-4 text-center text-2xl font-bold text-blue-950">Categorias</h2>
          <article  className="grid grid-cols-3 gap-5 p-4">
              <SelecionarCategoria setCategoria={atualizarCategoria} />
          </article>
          <Sobre aoAdicionarVeiculo={adicionarVeiculo} carregando={carregando} />
      </main>
      <Footer />
    </div>
  )
}

export default App
