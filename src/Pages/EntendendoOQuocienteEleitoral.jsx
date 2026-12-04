import Footer from "../Components/Footer";
import Header from "../Components/Header";

const EntendendoOQuocienteEleitoral = () => {
    return (
        <>
            <Header />
            <div className="container">
                <h1 className="title-pag">
                    <span className="title-pag-1">entendendo </span>
                    <span className="title-pag-2">o quociente </span>
                    <span className="title-pag-3">eleitoral</span></h1>
                <h2 className="subTitle-pag">É o cálculo usado para definir quantas vagas estarão “em disputa” entre os partidos/federações.</h2>
                <img className="img-quociente" src="./formula1.webp" alt="" />
                <img className="img-quociente" src="./exemplo.webp" alt="" />
                <img className="img-quociente" src="./passo-a-passo.webp" alt="" />
                <img className="img-quociente" src="./bia6-2.webp" alt="" />
            </div>
            <Footer />
        </>
    );
}

export default EntendendoOQuocienteEleitoral;
