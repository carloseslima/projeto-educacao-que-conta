import './Footer.css';
import { NavLink, Link } from 'react-router-dom';

const anoAtual = new Date().getFullYear();

const Footer = () => {

    return (
        <>
            <div className="footer">
                <div className="footer-1">
                    <div className="container-logo">
                        <h3>Projeto:</h3>
                        {/* <h2>Projeto</h2> */}
                        <Link to="/"><img src="./logo-transparente.webp" alt="Logo" /></Link>

                        {/* <p>O papel dos números na formação cidadã.</p> */}
                    </div>

                    <div className="container-links">
                        <h3>Menu Rápido:</h3>
                        <ul>
                            <li><NavLink to="/">Home</NavLink></li>
                            <li><NavLink to="/o-que-veremos-por-aqui">O Que Veremos Por Aqui</NavLink></li>
                            <li><NavLink to="/democracia-e-cidadania">Democracia e Cidadania</NavLink></li>
                            <li><NavLink to="/juventude-engajamento-e-voto">Juventude, Engajamento e Voto</NavLink></li>
                            <li><NavLink to="/porque-votar-importa">Por que Votar Importa?</NavLink></li>

                            <li><NavLink to="/a-matematica-das-eleicoes">A Matemática Das Eleições</NavLink></li>
                            <li><NavLink to="/as-pesquisas-e-as-eleicoes">As Pesquisas E As Eleições</NavLink></li>
                            <li><NavLink to="/as-estatisticas-e-as-eleicoes">As Estatísticas E As Eleições</NavLink></li>
                            <li><NavLink to="/sistema-de-eleicao-majoritaria">Sistema De Eleição Majoritária</NavLink></li>
                            <li><NavLink to="/sistema-de-eleicao-proporcional">Sistema De Eleição Proporcional</NavLink></li>
                            <li><NavLink to="/entendendo-o-quociente-eleitoral">Entendendo O Quociente Eleitoral</NavLink></li>
                            <li><NavLink to="/entendendo-o-quociente-partidario">Entendendo O Quociente Partidário</NavLink></li>
                            <li><NavLink to="/mulheres-voto-e-cidadania">Mulheres, Voto E Cidadania</NavLink></li>
                            <li><NavLink to="/mulheres-no-poder">Mulheres No Poder!</NavLink></li>
                            <li><NavLink to="/linha-do-tempo">Linha Do Tempo</NavLink></li>
                            <li><NavLink to="/tecnologia-seguranca-e-inovacao">Tecnologia, Segurança E Inovação</NavLink></li>
                            <li><NavLink to="/votando-com-a-urna-eletronica">Votando Com A Urna Eletrônica</NavLink></li>
                            <li><NavLink to="/relembrando-conceitos-matematicos">Relembrando Conceitos Matemáticos</NavLink></li>
                            <li><NavLink to="/ate-a-proxima-aventura">Até A Próxima Aventura</NavLink></li>
                            <li><NavLink to="/nossas-referencias">Nossas Referências</NavLink></li>


                        </ul>
                    </div>

                    <div className="container-rs">
                        <h3>Nossas Redes:</h3>
                        <div className='container-icons'>
                            <Link to="https://youtube.com/@educacaoqueconta?si=BHaA036dqOfHYVZG" target='_blank' title="Youtube"><img src="./yt.webp" alt="" /></Link>
                            {/* <Link to="#" target='_blank'><img src="./fb.png" alt="" /></Link> */}
                            <Link to="https://www.instagram.com/educacaoqueconta?gwpx=NWFidHcwMm41Mmp4" target='_blank' title="Instagram"><img src="./ig.webp" alt="" /></Link>
                            {/* <Link to="#" target='_blank'><img src="./tw.png" alt="" /></Link> */}
                        </div>
                    </div>
                </div>



                <div className="footer-2">
                    <p>&copy; {anoAtual} Projeto Educação que Conta. <br></br>Todos os direitos reservados.</p>
                </div>





            </div>
        </>
    );
}

export default Footer;