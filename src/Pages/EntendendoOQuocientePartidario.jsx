import Footer from "../Components/Footer";
import Header from "../Components/Header";

const EntendendoOQuocientePartidario = () => {
    return (
        <>
            <Header />
            <div className="container">
                <h1 className="title-pag">
                    <span className="title-pag-1">entendendo </span>
                    <span className="title-pag-2">o quociente </span>
                    <span className="title-pag-3">partidário</span></h1>
                <h2 className="subTitle-pag">O Quociente Partidário (QP) define quantas vagas cada partido ou federação terá direito a receber na Câmara dos Deputados ou nas Câmaras Municipais.</h2>
                <div className="qp">
                    <img className="img-quociente" src="./qp1.webp" alt="" />
                    <img className="img-quociente" src="./qp2.webp" alt="" />
                    <img className="img-quociente" src="./qp3.webp" alt="" />
                </div>
                <img className="img-quociente" src="./exemplo-partido-a.webp" alt="" />
                <img className="img-quociente" src="./reforcando-conhecimento.webp" alt="" />

                <div>
                    
                    
                    <ul>
                        <li className="paragrafo"><span className="strong">Partido político:</span> organização de pessoas com ideias e propostas políticas que participa das eleições e da vida política do país</li>
                        

                        <li className="paragrafo"><span className="strong">Coligação:</span> união temporária entre partidos para disputar uma eleição. É permitida nas eleições majoritárias. (prefeito, governador, senador e presidente)</li>

                        <img className="img-paragrafo-right-large" src="./bea6.webp" alt="" style={{ shapeOutside: `url('./bea6.webp')` }} />

                        <li className="paragrafo"><span className="strong">Federação partidária:</span>  união de partidos por, no mínimo, 4 anos, que partidos por, no mínimo, 4 anos, que passam a atuar juntos nas eleições e na política.</li>
                    </ul>
                    
                </div>
            </div>
            <Footer />
        </>
    );
}

export default EntendendoOQuocientePartidario;
