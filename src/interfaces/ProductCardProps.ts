export interface ProductCardProps {
    id: string;
    image: string;
    description: string;
    whereToGo: string;
    cardTitle: string;
    price: string;
    ingredientes: string;
    categoria: "Hambúrgueres" | "Sanduíches" | "Combos";
}