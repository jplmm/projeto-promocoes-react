import { formatarData, formatarPreco } from "../../utils/promocaoUtils";
import './PromocaoCard.css';

interface PromocaoCardProps {
    id: number;
    nome: string;
    imagem: string;
    ingredientes: string;
    precoOriginal: number;
    precoPromocional: number;
    desconto: number;
    validade: string;
    onAproveitar: (id: number) => void; // função que a página passa para o botão
}

const PromocaoCard = ({
    id, nome, imagem, ingredientes, precoOriginal,
    precoPromocional, desconto, validade, onAproveitar
}: PromocaoCardProps) => {
    return (
        <article className="card card-extra-styles promocao-card">
            {/* Renderização condicional: o selo só existe se desconto >= 20 */}
            {desconto >= 20 && <span className="selo-desconto">🔥 Super oferta</span>}

            <img src={imagem} className="product-card__image" alt={nome}
                onError={(event) => { event.currentTarget.src = '/lanche-reserva.svg'; }} />

            <div className="card-body">
                <h2 className="card-title">{nome}</h2>
                <p className="card-text-description">{ingredientes}</p>

                <div className="promocao-precos">
                    <span className="preco-original">{formatarPreco(precoOriginal)}</span>
                    <span className="card-text-price">{formatarPreco(precoPromocional)}</span>
                    <span className="desconto-percentual">-{desconto}%</span>
                </div>

                <p className="promocao-validade">Válida até {formatarData(validade)}</p>

                <button className="btn btn-primary" onClick={() => onAproveitar(id)}>
                    Aproveitar promoção
                </button>
            </div>
        </article>
    );
};
export default PromocaoCard;