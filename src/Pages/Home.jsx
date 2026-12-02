import Footer from "../Components/Footer";
import Header from "../Components/Header";

import './Home.css';

const Home = () => {
    return (
        <>
            <Header />
            <div className="container">
                <div className="logo-projeto">
                    <h2>PROJETO</h2>
                    <img src="./educacao-que-conta.webp" alt="" />
                    <h3>O papel dos números na formação cidadã.</h3>
                </div>
                <img id="favicon" src="./favicon.png" alt="" />
                <div className="meninas-home">
                    <img src="./bea0.webp" alt="" />
                    <img src="./bia0.webp" alt="" />
                </div>

                <h1 className="title-pag"><span className="title-pag-1">Quem</span> <span className="title-pag-2">Somos</span> <span className="title-pag-3">Nós</span></h1>
                <p className="paragrafo">O projeto "Educação que Conta: O Papel dos Números na Formação
                    Cidadã", desenvolvido na Escola Estadual de Ensino Médio em Tempo
                    Integral Padre José Alves de Macêdo, localizada no município de Icó, Ceará,
                    investiga como a educação matemática contribui para a formação de
                    cidadãos críticos e conscientes, capazes de compreender, interpretar e
                    utilizar informações numéricas presentes em diferentes contextos sociais,
                    especialmente nos processos democráticos e eleitorais. Fundamentado
                    nos princípios da Educação Matemática Crítica, o estudo relaciona
                    conceitos como porcentagens, gráficos, estatísticas e sistemas eleitorais
                    ao exercício da cidadania. A metodologia inclui pesquisa bibliográfica,
                    análise documental, aplicação de questionários, entrevistas e produção de
                    materiais educativos. Com isso, espera-se fortalecer o pensamento crítico
                    e evidenciar a importância da matemática como instrumento para a
                    compreensão da realidade e a participação responsável na sociedade.</p>
                <div id="equipe">
                    <img id="equipe-img" src="./equipe.webp" alt="" />
                </div>
                
            </div>
            <Footer />
        </>
    );
}

export default Home;