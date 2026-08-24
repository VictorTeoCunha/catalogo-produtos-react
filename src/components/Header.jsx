//importação do ícone do menu hamburguer para evitar que o Vite não consiga encontrar o arquivo
import { useState } from 'react';
import menuIcon from '/src/assets/hamburguermenu.png'
import AbrirMenu from './SideMenu'


function Header({ aoAdicionarVeiculo, carregando }) {
    const [menuAberto, setMenuAberto] = useState(false);
    return (
      <>
      <header  className="sticky top-0 z-50 flex items-center justify-between border-b border-blue-900/30 bg-blue-950 px-6 py-5 text-white shadow-sm">
        <p className="text-lg font-semibold tracking-tight">CataloGO - Logo</p>
            <img src={menuIcon} 
                 alt="Menu" 
                 className= "h-10 cursor-pointer rounded-md p-1 transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-blue-300" 
                 onClick={() => setMenuAberto(!menuAberto)}
            />
        </header>
        {menuAberto && <AbrirMenu aoFechar={() => setMenuAberto(false)} aoAdicionarVeiculo={aoAdicionarVeiculo} carregando={carregando} />}
      </>  
    )
}

export default Header