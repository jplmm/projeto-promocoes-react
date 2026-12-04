import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PromocaoCard from "../../components/PromocaoCard/PromocaoCard";
import { lanches } from "../../data/lanches";
import { promocoes } from "../../data/promocoes";
import { calcularDesconto, precoParaNumero, promocaoValida } from "../../utils/promocaoUtils";
import './Promocoes.css';

const categorias = ["Todas", "Hambúrgueres", "Sanduíches", "Combos"];

const Promocoes = () => {
    // useState: valores que, ao mudar, atualizam a tela
    const [busca, setBusca] = useState("");
    const [categoria, setCategoria] = useState("Todas");
    const [nomeUsuario, setNomeUsuario] = useState("");
    const [mensagem, setMensagem] = useState("");
    const [precisaCadastro, setPrecisaCadastro] = useState(false);

   
    useEffect(() => {
        const salvo = sessionStorage.getItem("usuario");
        if (salvo) {
            try {
                const usuario = JSON.parse(salvo);
        
                setNomeUsuario(usuario.nome ?? "");   
            } catch {
                setNomeUsuario("");
            }
        }
    }, []);

    const promocoesCompletas = promocoes
        .filter((promocao) => promocaoValida(promocao.validade)) 
        .map((promocao) => {
            const lanche = lanches.find((item) => item.id === promocao.lancheId);
            if (!lanche) {
                return null;                                  
            }
            const precoOriginal = precoParaNumero(lanche.price);
            return {
                ...promocao,
                lanche,
                precoOriginal,
                desconto: calcularDesconto(precoOriginal, promocao.precoPromocional)
            };
        })
        .filter((item) => item !== null);                    

   
    const promocoesFiltradas = promocoesCompletas.filter((item) => {
        const combinaNome = item.lanche.cardTitle.toLowerCase().includes(busca.toLowerCase());
        const combinaCategoria = categoria === "Todas" || item.lanche.categoria === categoria;
        return combinaNome && combinaCategoria;
    });

   
    const aproveitarPromocao = (promocaoId: number) => {
        const item = promocoesCompletas.find((promo) => promo.id === promocaoId);
        if (!item) {
            return;
        }
        if (nomeUsuario) {
            setPrecisaCadastro(false);
            setMensagem(`${nomeUsuario}, você escolheu o lanche ${item.lanche.cardTitle}. Aproveite!`);
        } else {
            setPrecisaCadastro(true);
            setMensagem("É necessário se cadastrar para aproveitar a promoção.");
        }
    };

    return (
        <main className="cardapio promocoes">
            <header className="menu-intro">
                <p className="menu-label">PÃO & CÓDIGO • PROMOÇÕES</p>
                <h1>Ofertas que <span>cabem no bolso.</span></h1>
                <p>Aproveite os lanches com desconto antes que a promoção acabe.</p>
            </header>

            <div className="filtros">
                <input type="search" placeholder="Buscar lanche pelo nome..." aria-label="Buscar promoção pelo nome"
                    value={busca} onChange={(event) => setBusca(event.target.value)} />
                <select aria-label="Filtrar por categoria" value={categoria}
                    onChange={(event) => setCategoria(event.target.value)}>
                    {categorias.map((nome) => (
                        <option key={nome} value={nome}>{nome}</option>
                    ))}
                </select>
            </div>

            {mensagem && (
                <div className="aviso-promocao" role="status">
                    <p>{mensagem}</p>
                    {precisaCadastro && (
                        <Link className="btn btn-primary" to="/cadastro">Ir para o cadastro</Link>
                    )}
                    <button className="btn btn-secondary" onClick={() => setMensagem("")}>Fechar</button>
                </div>
            )}

            <div className="menu-section-title">
                <h2>Promoções ativas</h2>
                <span>{promocoesFiltradas.length} {promocoesFiltradas.length === 1 ? "oferta" : "ofertas"}</span>
            </div>

            {promocoesFiltradas.length === 0 ? (
                <p className="sem-resultados">Nenhuma promoção encontrada para a busca ou categoria escolhida.</p>
            ) : (
                <div className="products-display">
                    {promocoesFiltradas.map((item) => (
                        <PromocaoCard
                            key={item.id}
                            id={item.id}
                            nome={item.lanche.cardTitle}
                            imagem={item.lanche.image}
                            ingredientes={item.lanche.ingredientes}
                            precoOriginal={item.precoOriginal}
                            precoPromocional={item.precoPromocional}
                            desconto={item.desconto}
                            validade={item.validade}
                            onAproveitar={aproveitarPromocao}
                        />
                    ))}
                </div>
            )}
        </main>
    );
};
export default Promocoes;