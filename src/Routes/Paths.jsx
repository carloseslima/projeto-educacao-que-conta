import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../Pages/Home";
import OQueVeremosPorAqui from "../Pages/OQueVeremosPorAqui";
import DemocraciaECidadania from "../Pages/DemocraciaECidadania";
import JuventudeEngajamentoEVoto from "../Pages/JuventudeEngajamentoEVoto";
import PorqueVotarImporta from "../Pages/PorqueVotarImporta";

import AMatematicaDasEleicoes from "../Pages/AMatematicaDasEleicoes";
import AsPesquisasEAsEleicoes from "../Pages/AsPesquisasEAsEleicoes";
import AsEstatisticasEAsEleicoes from "../Pages/AsEstatisticasEAsEleicoes";
import SistemaDeEleicaoMajoritaria from "../Pages/SistemaDeEleicaoMajoritaria";
import SistemaDeEleicaoProporcional from "../Pages/SistemaDeEleicaoProporcional";
import EntendendoOQuocienteEleitoral from "../Pages/EntendendoOQuocienteEleitoral";
import EntendendoOQuocientePartidario from "../Pages/EntendendoOQuocientePartidario";
import MulheresVotoECidadania from "../Pages/MulheresVotoECidadania";
import MulheresNoPoder from "../Pages/MulheresNoPoder";
import LinhaDoTempo from "../Pages/LinhaDoTempo";
import TecnologiaSegurancaEInovacao from "../Pages/TecnologiaSegurancaEInovacao";
import VotandoComAUrnaEletronica from "../Pages/VotandoComAUrnaEletronica";
import RelembrandoConceitosMatematicos from "../Pages/RelembrandoConceitosMatematicos";
import AteAProximaAventura from "../Pages/AteAProximaAventura";
import ScrollToTop from "../Components/ScrollToTop";
import NossasReferencias from "../Pages/NossasReferencias";
import VoltarAoTopo from "../Components/VoltarAoTopo";


const Paths = () => {
    return (
        <BrowserRouter>
            <ScrollToTop />
            <VoltarAoTopo />
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/o-que-veremos-por-aqui' element={<OQueVeremosPorAqui />} />
                <Route path='/democracia-e-cidadania' element={<DemocraciaECidadania />} />
                <Route path='/juventude-engajamento-e-voto' element={<JuventudeEngajamentoEVoto />} />
                <Route path='/porque-votar-importa' element={<PorqueVotarImporta />} />

                <Route path='a-matematica-das-eleicoes' element={<AMatematicaDasEleicoes />} />
                <Route path='as-pesquisas-e-as-eleicoes' element={<AsPesquisasEAsEleicoes />} />
                <Route path='as-estatisticas-e-as-eleicoes' element={<AsEstatisticasEAsEleicoes />} />
                <Route path='sistema-de-eleicao-majoritaria' element={<SistemaDeEleicaoMajoritaria />} />
                <Route path='sistema-de-eleicao-proporcional' element={<SistemaDeEleicaoProporcional />} />
                <Route path='entendendo-o-quociente-eleitoral' element={<EntendendoOQuocienteEleitoral />} />
                <Route path='entendendo-o-quociente-partidario' element={<EntendendoOQuocientePartidario />} />
                <Route path='mulheres-voto-e-cidadania' element={<MulheresVotoECidadania />} />
                <Route path='mulheres-no-poder' element={<MulheresNoPoder />} />
                <Route path='linha-do-tempo' element={<LinhaDoTempo />} />
                <Route path='tecnologia-seguranca-e-inovacao' element={<TecnologiaSegurancaEInovacao />} />
                <Route path='votando-com-a-urna-eletronica' element={<VotandoComAUrnaEletronica />} />
                <Route path='relembrando-conceitos-matematicos' element={<RelembrandoConceitosMatematicos />} />
                <Route path='ate-a-proxima-aventura' element={<AteAProximaAventura />} />
                <Route path='nossas-referencias' element={<NossasReferencias />} />



                <Route path='*' element={<h1>Not Found</h1>} />
            </Routes>
        </BrowserRouter>
    );
}

export default Paths;