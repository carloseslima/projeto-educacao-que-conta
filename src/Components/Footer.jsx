import './Footer.css';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <>
            <div className="footer">
                <div className="footer-1">
                    <div className="container-logo">
                        {/* <h2>Projeto</h2> */}
                        <Link to="/"><img src="./logo-transparente.webp" alt="Logo" /></Link>

                        {/* <p>O papel dos números na formação cidadã.</p> */}
                    </div>

                    <div className="container-links">
                        <h3>Menu Rápido:</h3>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/o-que-veremos-por-aqui">O Que Veremos Por Aqui</Link></li>
                            <li><Link to="/democracia-e-cidadania">Democracia e Cidadania</Link></li>
                            <li><Link to="/juventude-engajamento-e-voto">Juventude, Engajamento e Voto</Link></li>
                            <li><Link to="/porque-votar-importa">Por que Votar Importa?</Link></li>

                            <li><Link to="/a-matematica-das-eleicoes">A Matemática Das Eleições</Link></li>
                            <li><Link to="/as-pesquisas-e-as-eleicoes">As Pesquisas E As Eleições</Link></li>
                            <li><Link to="/as-estatisticas-e-as-eleicoes">As Estatísticas E As Eleições</Link></li>
                            <li><Link to="/sistema-de-eleicao-majoritaria">Sistema De Eleição Majoritária</Link></li>
                            <li><Link to="/sistema-de-eleicao-proporcional">Sistema De Eleição Proporcional</Link></li>
                            <li><Link to="/entendendo-o-quociente-eleitoral">Entendendo O Quociente Eleitoral</Link></li>
                            <li><Link to="/entendendo-o-quociente-partidario">Entendendo O Quociente Partidário</Link></li>
                            <li><Link to="/mulheres-voto-e-cidadania">Mulheres, Voto E Cidadania</Link></li>
                            <li><Link to="/mulheres-no-poder">Mulheres No Poder!</Link></li>
                            <li><Link to="/linha-do-tempo">Linha Do Tempo</Link></li>
                            <li><Link to="/tecnologia-seguranca-e-inovacao">Tecnologia, Segurança E Inovação</Link></li>
                            <li><Link to="/votando-com-a-urna-eletronica">Votando Com A Urna Eletrônica</Link></li>
                            <li><Link to="/relembrando-conceitos-matematicos">Relembrando Conceitos Matemáticos</Link></li>
                            <li><Link to="/ate-a-proxima-aventura">Até A Próxima Aventura</Link></li>
                            <li><Link to="/nossas-referencias">Nossas Referências</Link></li>


                        </ul>
                    </div>

                    <div className="container-rs">
                        <h3>Nossas Redes:</h3>
                        <div>
                            <Link to="https://youtube.com/@educacaoqueconta?si=BHaA036dqOfHYVZG" target='_blank'><img src="./yt.webp" alt="" /></Link>
                            {/* <Link to="#" target='_blank'><img src="./fb.png" alt="" /></Link> */}
                            <Link to="https://www.instagram.com/educacaoqueconta?gwpx=NWFidHcwMm41Mmp4" target='_blank'><img src="./ig.webp" alt="" /></Link>
                            {/* <Link to="#" target='_blank'><img src="./tw.png" alt="" /></Link> */}
                        </div>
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