import Footer from "../Components/Footer";
import Header from "../Components/Header";

const SistemaDeEleicaoProporcional = () => {
    return (
        <>
            <Header />
            <div className="container">
                <h1 className="title-pag">
                    <span className="title-pag-1">Sistema </span>
                    <span className="title-pag-2">De Eleição </span>
                    <span className="title-pag-3">Proporcional</span></h1>
                <h2 className="subTitle-pag">“Você sabia que, em algumas eleições, um dos candidatos mais votados pode não ser eleito? Estranho, né? Vem entender como é isso..”</h2>
                {/* <h3 className="subTitle-pag2"></h3> */}
                <p className="paragrafo">“Nas eleições para vereador e deputado, o Brasil utiliza o sistema proporcional. Nesse sistema, não basta olhar apenas para a quantidade de votos recebidos por cada candidato. Primeiro, são somados os votos obtidos pelos partidos ou federações. Depois, cálculos matemáticos determinam quantas vagas cada partido terá direito de ocupar. Só então essas vagas são preenchidas pelos candidatos mais votados dentro de cada partido ou federação.</p>
                <div className="container-img-sistema-eleicao">
                    <img src="./img-sistema-de-eleicao-proporcional.webp" alt="" />
                </div>


            </div>
            <Footer />
        </>
    );
}

export default SistemaDeEleicaoProporcional;
