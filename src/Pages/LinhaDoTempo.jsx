import Footer from "../Components/Footer";
import Header from "../Components/Header";

import './LinhaDoTempo.css';

const LinhaDoTempo = () => {
    return (
        <>
            <Header />
            <div className="container">
                <h1 className="title-pag">
                    <span className="title-pag-1">linha </span>
                    <span className="title-pag-2">do </span>
                    <span className="title-pag-3">tempo</span></h1>
                <h2 className="subTitle-pag">Mulheres na política, Voto feminino e Cota de Gênero</h2>
                <h3 className="subTitle-pag2">Conquistas que fortalecem a democracia e a participação das mulheres na construção do país</h3>

                <div className="container-timeline">

                    <img src="./linha-do-tempo.webp" alt="" />

                </div>
            </div>
            <Footer />
        </>
    );
}

export default LinhaDoTempo;
