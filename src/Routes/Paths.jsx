import { BrowserRouter, Routes, Route} from "react-router-dom";
import Home from "../Pages/Home";
import OQueVeremosPorAqui from "../Pages/OQueVeremosPorAqui";


const Paths = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Home />}/>
                <Route path='/o-que-veremos-por-aqui' element={<OQueVeremosPorAqui />}/>
                
                <Route path='*' element={<h1>Not Found</h1>}/>
            </Routes>
        </BrowserRouter>
    );
}
 
export default Paths;