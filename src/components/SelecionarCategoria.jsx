import ProdutoCard from './ProdutoCard'

function SelecionarCategoria({setCategoria}) {
    
    return (
        <>
            <ProdutoCard imagem="https://kawasaki.m3parts.com.br/arquivos/1732827277_25en650d_m_44sgy2drs1cg_a.jpg" marca="Motos" mostrarKm={false} aoClicar={() => setCategoria('Moto')}/>
            <ProdutoCard imagem="https://img.economyup.it/wp-content/uploads/2023/08/Tesla-Model-3-640x360.jpg" marca="Carros" mostrarKm={false} aoClicar={() => setCategoria('Carro')}/>
            <ProdutoCard imagem="https://cdn-xy.drivek.com/eyJidWNrZXQiOiJkYXRhay1jZG4teHkiLCJrZXkiOiJjb25maWd1cmF0b3ItaW1ncy90cnVja3Mva203N19pdC9vcmlnaW5hbC9GT1JEL1JBTkdFUi1SQVBUT1IvMTAxMjFfRE9VQkxFLUNBQi1QSUNLLVVQL2ZvcmQtcmFuZ2VyLXJhcHRvci0yMi1mcm9udC12aWV3LmpwZyIsImVkaXRzIjp7InJlc2l6ZSI6eyJ3aWR0aCI6MTAyNCwiaGVpZ2h0IjpudWxsLCJmaXQiOiJjb3ZlciJ9fX0=" marca="Pick-ups" mostrarKm={false} aoClicar={() => setCategoria('Pick-up')}/>
        </>
    )
}

export default SelecionarCategoria