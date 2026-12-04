import { Link } from "react-router-dom";
import LancheCard from "../../components/LancheCard/LancheCard";
import { lanches } from "../../data/lanches";
import './Cardapio.css';

const Cardapio = () => {
    return (
        <main className="cardapio">
            <header className="menu-intro">
                <p className="menu-label">PÃO & CÓDIGO • CARDÁPIO</p>
                <h1>Seu próximo <span>lanche favorito.</span></h1>
                <p>Escolha o seu hambúrguer e conheça todos os ingredientes.</p>
            </header>
            <div className="menu-section-title">
                <h2>Nossos lanches</h2>
                <span>{lanches.length} opções</span>
            </div>
            <div className="products-display">
                {lanches.map((lanche) => (
                    <LancheCard key={lanche.id} {...lanche} />
                ))}
            </div>
            <footer className="menu-footer">
                <span>Pão&Código · Projeto acadêmico</span>
                <Link to="/autor">Sobre o autor</Link>
            </footer>
        </main>
    );
};
export default Cardapio;
