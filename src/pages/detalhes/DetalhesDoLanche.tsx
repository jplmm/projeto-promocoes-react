import { Link, useParams } from "react-router-dom";
import { lanches } from "../../data/lanches";
import './DetalhesDoLanche.css';

const DetalhesDoLanche = () => {
    const { id } = useParams();
    const lanche = lanches.find((item) => item.id === id);

    if (!lanche) {
        return <main className="detalhes"><h1>Lanche não encontrado</h1><Link to="/">Voltar ao cardápio</Link></main>;
    }

    return (
        <main className="detalhes">
            <Link className="voltar" to="/">← Voltar ao cardápio</Link>
            <div className="detalhes-card">
                <img src={lanche.image} alt={lanche.cardTitle}
                    onError={(event) => { event.currentTarget.src = '/lanche-reserva.svg'; }} />
                <div className="detalhes-info">
                    <p className="menu-label">DETALHES DO LANCHE</p>
                    <h1>{lanche.cardTitle}</h1>
                    <p>{lanche.description}</p>
                    <p className="card-text-price">{lanche.price}</p>
                    <h2>Ingredientes</h2>
                    <ul>
                        {lanche.ingredientes.split(', ').map((ingrediente) => (
                            <li key={ingrediente}>{ingrediente}</li>
                        ))}
                    </ul>
                    <Link className="btn btn-primary" to="/cadastro">Comprar Agora</Link>
                    <p className="compra-aviso">Projeto demonstrativo: o botão abre o cadastro.</p>
                </div>
            </div>
        </main>
    );
};
export default DetalhesDoLanche;
