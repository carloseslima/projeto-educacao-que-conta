import Footer from "../Components/Footer";
import Header from "../Components/Header";
import './OQueVeremosPorAqui.css';


const OQueVeremosPorAqui = () => {
    return (
        <>
            <div className="container">
                <Header />
                <h1 className="title-pag"><span className="title-pag-1">O Que</span> <span className="title-pag-2">Veremos</span> <span className="title-pag-3">Por Aqui</span></h1>
                <h2>Esperamos que vocês gostem e aproveitem tudo o
                    que preparamos. Vamos começar?</h2>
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
            </div>
            <Footer />
        </>
    );
}

export default OQueVeremosPorAqui;