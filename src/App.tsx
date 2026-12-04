import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import './App.css';
import Autor from "./pages/autor/Autor";
import Cardapio from "./pages/cardapio/Cardapio";
import Cadastro from "./pages/cadastro/Cadastro";
import DetalhesDoLanche from "./pages/detalhes/DetalhesDoLanche";
import Promocoes from "./pages/promocoes/Promocoes";

const App = () => {
    return (
        <Router>
            <header className="topo">
                <Link className="marca" to="/">Pão<span>&</span>Código<span>.</span></Link>
                <nav>
                    <Link className="link-cardapio" to="/">Cardápio</Link>
                    <Link className="link-promocoes" to="/promocoes">Promoções</Link>
                    <Link className="btn btn-primary" to="/cadastro">Cadastro de Usuário</Link>
                </nav>
            </header>
            <Routes>
                <Route path="/cadastro" element={<Cadastro />} />
                <Route path="/promocoes" element={<Promocoes />} />
                <Route path="/autor" element={<Autor />} />
                <Route path="/detalhes/:id" element={<DetalhesDoLanche />} />
                <Route path="/" element={<Cardapio />} />
            </Routes>
        </Router>
    );
};
export default App;