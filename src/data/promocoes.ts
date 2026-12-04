export interface PromocaoProps {
    id: number;              
    lancheId: string;         
    precoPromocional: number;
    validade: string;       
}

export const promocoes: PromocaoProps[] = [
    { id: 1, lancheId: "x-burger",      precoPromocional: 10.99, validade: "2027-01-31" },
    { id: 2, lancheId: "x-salada",      precoPromocional: 19.99, validade: "2026-11-30" },
    { id: 3, lancheId: "x-frango",      precoPromocional: 22.5,  validade: "2027-01-31" }, 
    { id: 4, lancheId: "x-bacon",       precoPromocional: 28.8,  validade: "2027-02-15" },
    { id: 5, lancheId: "combo-x-bacon", precoPromocional: 36,    validade: "2027-02-15" }  
];