import Footer from "../Components/Footer";
import Header from "../Components/Header";

import './AteAProximaAventura.css';

const AteAProximaAventura = () => {
    return (
        <>
            <Header />
            <div className="container">
                <h1 className="title-pag">
                    <span className="title-pag-1">Até a </span>
                    <span className="title-pag-2">próxima </span>
                    <span className="title-pag-3">aventura</span></h1>
                <p className="paragrafo-ateaproxima">Chegamos ao fim desta viagem pelo mundo da Educação que Conta, mas esta é apenas uma parada no caminho! Ao longo dessa jornada, aprendemos que a educação transforma escolhas em oportunidades, e que compreender os números também é uma forma de entender a sociedade, participar da democracia e exercer a cidadania.</p>

                <p className="paragrafo-ateaproxima">Esperamos que você tenha aprendido, descoberto e se divertido conosco. Mas lembre-se: o conhecimento não para por aqui! Continue acompanhando o projeto, compartilhando ideias e descobrindo novas formas de aprender, participar e transformar.</p>

                <p className="paragrafo-ateaproxima">Siga o Educação que Conta nas redes sociais e venha com a gente para as próximas aventuras! Educação que Conta: o papel dos números na formação cidadã.</p>

                <div className="links-redes">
                    <a href="https://www.instagram.com/educacaoqueconta?gwpx=NWFidHcwMm41Mmp4" target="_blank" title="Instagram"><img src="./qrcode2.webp" alt="" /></a>
                    <a href="https://youtube.com/@educacaoqueconta?si=BHaA036dqOfHYVZG" title="Youtube" target="_blank"><img src="./qrcode3.webp" alt="" /></a>
                </div>




            </div>
            <Footer />
        </>
    );
}

export default AteAProximaAventura;
