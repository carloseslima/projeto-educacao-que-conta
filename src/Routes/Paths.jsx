import { BrowserRouter, Routes, Route} from "react-router-dom";
import Home from "../Pages/Home";
import Pagina2 from "../Pages/Pagina2";

const Paths = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Home />}/>
                <Route path='/pagina2' element={<Pagina2 />}/>
                <Route path='*' element={<h1>Not Found</h1>}/>
            </Routes>
        </BrowserRouter>
    );
}
 
export default Paths;