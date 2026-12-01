import { Link } from "react-router-dom";

const Logo = () => {
    return (
        <>
            <h1 className="logo">
                <Link to={"/"}><img src="./educacao-que-conta.webp" alt="Educação que conta" /></Link>
                </h1>
        </>
    );
}
 
export default Logo;