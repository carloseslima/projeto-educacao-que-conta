import { Link } from "react-router-dom";

const Menu = () => {
    return (
        <Nav>
            <Link to={"/"}>Home</Link>
            <Link to={"/pagina2"}>Pagina 2</Link>
        </Nav>
    );
}
 
export default Menu;