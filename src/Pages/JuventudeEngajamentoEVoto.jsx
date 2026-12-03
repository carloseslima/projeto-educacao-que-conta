import Footer from "../Components/Footer";
import Header from "../Components/Header"

const JuventudeEngajamentoEVoto = () => {
    return (
        <>
            <Header />
            <div className="container container-paragrafo">
                <h1 className="title-pag"><span className="title-pag-1">Juventude,</span> <span className="title-pag-2">Engajamento</span> <span className="title-pag-3">e Voto</span></h1>
                <h2 className="subTitle-pag">O voto é uma das principais formas de exercer a cidadania e participar da democracia.</h2>
                <p className="paragrafo">Por meio dele, cada cidadão escolhe seus representantes e contribui para decisões que influenciam a sociedade. Para os jovens, votar é uma oportunidade de participar da vida pública, desenvolver consciência sobre seu papel social e contribuir para o futuro do país.</p>
                <p className="paragrafo">No Brasil, o voto é obrigatório para cidadãos alfabetizados entre 18 e 70 anos. Para jovens de 16 e 17 anos, pessoas com mais de 70 anos e pessoas analfabetas, o voto é facultativo. Mesmo assim, participar das eleições é uma importante forma de exercer a cidadania.</p>
                <div>
                    <img className="img-paragrafo-right" src="./meninas2.webp" alt="" style={{shapeOutside: `url('./meninas2.webp')`}}/>
                    <p className="paragrafo">Para votar, é necessário estar inscrito na Justiça Eleitoral e possuir o título de eleitor, que comprova a inscrição e indica a zona e a seção eleitoral. O alistamento pode ser solicitado a partir dos 15 anos, mas o jovem só poderá votar aos 16 anos. O pedido pode ser feito pelos canais da Justiça Eleitoral, inclusive pelo Autoatendimento Eleitoral.</p>
                    <p className="paragrafo">Assim, votar é mais do que cumprir uma obrigação: é exercer um direito, assumir uma responsabilidade e participar da construção da democracia. Para os jovens, essa participação contribui para uma sociedade mais consciente democrática. </p>
                    
                </div>

            </div>
            <Footer />
        </>
    );
}

export default JuventudeEngajamentoEVoto;