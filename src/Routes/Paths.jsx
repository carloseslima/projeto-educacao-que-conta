import { BrowserRouter, Routes, Route} from "react-router-dom";
import Home from "../Pages/Home";
import OQueVeremosPorAqui from "../Pages/OQueVeremosPorAqui";
import DemocraciaECidadania from "../Pages/DemocraciaECidadania";
import JuventudeEngajamentoEVoto from "../Pages/JuventudeEngajamentoEVoto";


const Paths = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Home />}/>
                <Route path='/o-que-veremos-por-aqui' element={<OQueVeremosPorAqui />}/>
                <Route path='/democracia-e-cidadania' element={<DemocraciaECidadania />}/>
                <Route path='/juventude-engajamento-e-voto' element={<JuventudeEngajamentoEVoto />}/>
                
                <Route path='*' element={<h1>Not Found</h1>}/>
            </Routes>
        </BrowserRouter>
    );
}
 
export default Paths;