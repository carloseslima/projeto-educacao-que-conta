import './Footer.css';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <>
            <div className="footer">
                <div className="footer-1">
                    <div className="container-logo">
                        <h2>Projeto</h2>
                        <img src="./educacao-que-conta.webp" alt="Logo" />
                        <p>O papel dos números na formação cidadã.</p>
                    </div>

                    <div className="container-links">
                        <h3>Menu Rápido</h3>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/o-que-veremos-por-aqui">O Que Veremos Por Aqui</Link></li>
                            <li><Link to="/democracia-e-cidadania">Democracia e Cidadania</Link></li>
                            <li><Link to="/juventude-engajamento-e-voto">Juventude, Engajamento e Voto</Link></li>
                        </ul>
                    </div>

                    <div className="container-rs">
                        <Link to="#"><img src="./fb.png" alt="" /></Link>
                        <Link to="#"><img src="./ig.png" alt="" /></Link>
                        <Link to="#"><img src="./tw.png" alt="" /></Link>
                    </div>
                </div>



                <div className="footer-2">
                    <p>&copy; 2026 Projeto Educação que Conta. Todos os direitos reservados.</p>
                </div>





            </div>
        </>
    );
}

export default Footer;