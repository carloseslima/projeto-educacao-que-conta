import { BrowserRouter, Routes, Route} from "react-router-dom";
import Home from "../Pages/Home";
import QuemSomosNos from "../Pages/QuemSomosNos";

const Paths = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Home />}/>
                <Route path='/quem-somos-nos' element={<QuemSomosNos />}/>
                <Route path='*' element={<h1>Not Found</h1>}/>
            </Routes>
        </BrowserRouter>
    );
}
 
export default Paths;