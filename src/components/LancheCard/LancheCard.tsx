import { useNavigate } from "react-router-dom";
import type { ProductCardProps } from "../../interfaces/ProductCardProps";
import './LancheCard.css';

const LancheCard: React.FC<ProductCardProps> = ({ id, image, description, whereToGo, cardTitle, price }) => {
    const navigate = useNavigate();

    return (
        <div className="card card-extra-styles">
            <img src={image} className="product-card__image" alt={cardTitle}
                onError={(event) => { event.currentTarget.src = '/lanche-reserva.svg'; }} />
            <div className="card-body">
                <h2 className="card-title">{cardTitle}</h2>
                <p className="card-text-description">{description}</p>
                <p className="card-text-price">{price}</p>
                <button className="btn btn-primary" onClick={() => navigate('/cadastro')}>{whereToGo}</button>
                <button className="btn btn-secondary" onClick={() => navigate(`/detalhes/${id}`)}>
                    Detalhes do lanche
                </button>
            </div>
        </div>
    );
};
export default LancheCard;
