import Footer from "../Components/Footer";
import Header from "../Components/Header";

const AsEstatisticasEAsEleicoes = () => {
    return (
        <>
            <Header />
            <div className="container">
                <h1 className="title-pag">
                    <span className="title-pag-1">As Estatísticas </span>
                    <span className="title-pag-2">e as </span>
                    <span className="title-pag-3">Eleições</span></h1>
                <h2 className="subTitle-pag">“Você sabia que a Estatística é uma das áreas da matemática mais importantes durante uma eleição?”</h2>
                {/* <h3 className="subTitle-pag2"></h3> */}
                <p className="paragrafo">“A Estatística é responsável por coletar, organizar, analisar e interpretar informações. Nas eleições, milhões de dados são produzidos. São votos, comparecimento dos eleitores, porcentagens, gráficos e muitas outras informações que precisam ser analisadas.</p>
                <p className="paragrafo">Depois da apuração, por exemplo, a Estatística ajuda a identificar quantos eleitores votaram, quantos votaram em branco, quantos anularam o voto e qual foi o percentual de cada candidato.</p>
                <div>
                    <img className="img-paragrafo-left" src="./bea4.webp" alt="" style={{ shapeOutside: `url('./bea4.webp')` }} />
                    <img className="img-paragrafo-right" src="./bia4.webp" alt="" style={{ shapeOutside: `url('./bia4.webp')` }} />
                    <p className="paragrafo">Ela também permite comparar eleições diferentes. É possível analisar se a participação dos eleitores aumentou ou diminuiu, como mudou a distribuição dos votos entre regiões e como evoluiu o comparecimento ao longo dos anos.</p>
                    <p className="paragrafo">Esses dados ajudam pesquisadores, jornalistas e a própria sociedade a compreender melhor o processo eleitoral.”</p>
                    <p className="paragrafo">“A Estatística transforma milhares ou até milhões de números em informações fáceis de entender. Por isso, ela é essencial para analisar e explicar tudo o que acontece durante uma eleição.”
                    </p>

                </div>
            </div>
            <Footer />
        </>
    );
}

export default AsEstatisticasEAsEleicoes;
