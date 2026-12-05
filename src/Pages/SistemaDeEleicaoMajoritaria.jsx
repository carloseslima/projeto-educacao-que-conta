import Footer from "../Components/Footer";
import Header from "../Components/Header";
import './SistemaDeEleicao.css';

const SistemaDeEleicaoMajoritaria = () => {
    return (
        <>
            <Header />
            <div className="container">
                <h1 className="title-pag">
                    <span className="title-pag-1">Sistema </span>
                    <span className="title-pag-2">De Eleição </span>
                    <span className="title-pag-3">Majoritária</span></h1>
                <h2 className="subTitle-pag">O sistema majoritário é utilizado no Brasil para escolher alguns dos nossos principais representantes, como presidente, governador e prefeito, além dos senadores.</h2>
                <h3 className="subTitle-pag2">Mas afinal, o que significa “majoritário”?</h3>
                <p className="paragrafo">A palavra vem de maioria. Ou seja, nesse sistema, os candidatos são escolhidos de acordo com a quantidade de votos que recebem. Nas eleições para presidente, governador e prefeito, o candidato precisa conseguir mais de 50% dos votos válidos para vencer no primeiro turno.</p>
                <p className="paragrafo">Imagine que, em uma eleição, existam 100 votos válidos. Para vencer no primeiro turno, um candidato precisaria ter mais de 50 votos. Mas e se nenhum candidato conseguir essa maioria?</p>
                <div className="container-img-sistema-eleicao">
                    <img src="./img-sistema-de-eleicao-majoritaria.webp" alt="" />
                </div>



            </div>
            <Footer />
        </>
    );
}

export default SistemaDeEleicaoMajoritaria;
