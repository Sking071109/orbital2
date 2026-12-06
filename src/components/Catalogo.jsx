import Cargando from "./Cargando.jsx";
import ErrorCatalogo from "./ErrorCatalogo.jsx";
import CatalogoVacio from "./CatalogoVacio.jsx";
import TarjetaProducto from "./TarjetaProducto.jsx";

// Pinta uno de los cuatro estados del catálogo: cargando, error, vacío o éxito.
// Los tres return tempranos van en este orden. Si uno gana, la función termina ahí
// y el map de abajo no corre.
function Catalogo({ productos, cargando, error, onReintentar, onAgregar, onVerFicha }) {
    if (cargando) return <Cargando />;
    if (error !== "") return <ErrorCatalogo mensaje={error} onReintentar={onReintentar} />;
    if (productos.length === 0) return <CatalogoVacio />;

    // Éxito: ya viene listo. Es el mismo map que tenían en App.jsx la semana pasada.
    return (
        <main className="catalogo">
            {productos.map((producto) => (
                <TarjetaProducto
                    key={producto.id}
                    producto={producto}
                    onAgregar={onAgregar}
                    onVerFicha={onVerFicha}
                />
            ))}
        </main>
    );
}

export default Catalogo;
