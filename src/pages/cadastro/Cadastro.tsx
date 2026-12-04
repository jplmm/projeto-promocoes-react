import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import type { UsuarioProps } from "../../interfaces/UsuarioProps";
import { criarUsuario } from "../../services/ClientUsuario";
import './Cadastro.css';

const Cadastro = () => {
    const [nome, setNome] = useState("");
    const [endereco, setEndereco] = useState("");
    const [email, setEmail] = useState("");
    const [telefone, setTelefone] = useState("");
    const [senha, setSenha] = useState("");
    const [mensagem, setMensagem] = useState("");

    const cadastrarUsuario = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const usuario: UsuarioProps = { nome, endereco, email, telefone, senha };

        try {
            // Apenas para a atividade: utilize dados e senha fictícios.
            await criarUsuario(usuario);
            setMensagem("Usuário cadastrado com sucesso!");
            setNome("");
            setEndereco("");
            setEmail("");
            setTelefone("");
            setSenha("");
        } catch {
            setMensagem("Não foi possível salvar os dados na sessão.");
        }
    };

    return (
        <main className="cadastro-pagina">
            <p className="cadastro-label">SUA CONTA</p>
            <h1>Cadastro de Usuário</h1>
            <p>Preencha seus dados para realizar o cadastro.</p>
            <form className="cadastro-form" onSubmit={cadastrarUsuario}>
                <label htmlFor="nome">Nome</label>
                <input id="nome" name="nome" type="text" value={nome}
                    onChange={(event) => setNome(event.target.value)} required />

                <label htmlFor="endereco">Endereço</label>
                <input id="endereco" name="endereco" type="text" value={endereco}
                    onChange={(event) => setEndereco(event.target.value)} required />

                <label htmlFor="email">E-mail</label>
                <input id="email" name="email" type="email" value={email}
                    onChange={(event) => setEmail(event.target.value)} required />

                <label htmlFor="telefone">Telefone</label>
                <input id="telefone" name="telefone" type="tel" value={telefone}
                    onChange={(event) => setTelefone(event.target.value)} required />

                <label htmlFor="senha">Senha</label>
                <input id="senha" name="senha" type="password" value={senha}
                    onChange={(event) => setSenha(event.target.value)} required />

                <button type="submit">Cadastrar</button>
                <p role="status">{mensagem}</p>
                <Link to="/">Voltar ao cardápio</Link>
            </form>
        </main>
    );
};
export default Cadastro;
