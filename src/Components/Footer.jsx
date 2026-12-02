import './Footer.css';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <>
            <div className="footer">
                <div className="footer-1">
                    <div className="container-logo">
                        <img src="./educacao-que-conta.webp" alt="Logo" />
                        <p>lorem ipsum dolor sit amet Lorem ipsum dolor, sit amet consectetur adipisicing elit. Maxime debitis quasi voluptatem facilis mollitia, sunt facere doloremque unde in reiciendis voluptates ut sint explicabo inventore officia tempore incidunt temporibus consectetur!</p>
                    </div>

                    <div className="container-links">
                        <h3>Menu Rápido</h3>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/o-que-veremos-por-aqui">O Que Veremos Por Aqui</Link></li>
                        </ul>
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