import Footer from "../Components/Footer";
import Header from "../Components/Header";
import './OQueVeremosPorAqui.css';


const OQueVeremosPorAqui = () => {
    return (
        <>
            <Header />
            <div className="container">
                <h1 className="title-pag">
                    <span className="title-pag-1">O Que </span>
                    <span className="title-pag-2">Veremos </span>
                    <span className="title-pag-3">Por Aqui</span></h1>
                <h2 className="subTitle-pag">Esperamos que vocês gostem e aproveitem tudo o que preparamos. Vamos começar?</h2>
                <div className="bia1">
                    <img src="./bia1.webp" alt="" />
                </div>
                <div className="bea1">
                    <img src="./bea1.webp" alt="" />
                </div>
                <div id="qrcode1">
                    <a href="https://drive.google.com/drive/folders/1EwssJ88pDA2VSAfTuVfHqli-LYjNhxVL?usp=drive_link" target="_blank" title="Baixar Cartilha"><img src="./qrcode1.webp" alt="" /></a>
                </div>

            </div>
            <Footer />
        </>
    );
}

export default OQueVeremosPorAqui;