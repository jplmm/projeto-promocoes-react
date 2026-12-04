export const precoParaNumero = (preco: string): number => {
    const limpo = preco.replace(/[^\d,.]/g, "").replace(",", ".");
    return Number(limpo);
};

export const formatarPreco = (valor: number): string => {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
};

export const calcularDesconto = (precoOriginal: number, precoPromocional: number): number => {
    if (precoOriginal <= 0) {
        return 0;
    }
    const desconto = ((precoOriginal - precoPromocional) / precoOriginal) * 100;

    return Math.round(desconto); 
};
export const dataHojeISO = (): string => {
    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");
    return `${ano}-${mes}-${dia}`;
};

export const promocaoValida = (validade: string): boolean => {
    return validade >= dataHojeISO();
};

export const formatarData = (dataISO: string): string => {
    const [ano, mes, dia] = dataISO.split("-");
    return `${dia}/${mes}/${ano}`;
};
