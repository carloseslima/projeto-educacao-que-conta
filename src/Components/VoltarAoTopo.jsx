
import { useEffect, useState } from "react";
import "./VoltarAoTopo.css";

const VoltarAoTopo = () => {
    const [visivel, setVisivel] = useState(false);

    useEffect(() => {
        const verificarScroll = () => {
            setVisivel(window.scrollY > 300);
        };

        window.addEventListener("scroll", verificarScroll);

        return () => {
            window.removeEventListener("scroll", verificarScroll);
        };
    }, []);

    const voltarAoTopo = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    if (!visivel) return null;

    return (
        <button
            className="voltar-ao-topo"
            onClick={voltarAoTopo}
            aria-label="Voltar ao topo"
            title="Voltar ao topo"
        >
            
            <img src="./up-arrow.png" alt="" />
        </button>
    );
};

export default VoltarAoTopo;