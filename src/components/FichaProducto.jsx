import { useEffect, useState } from "react";

function FichaProducto({ id, onCerrar, onAgregar, producto }) {
    const [ficha, setFicha] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    async function cargarFicha() {
        setCargando(true);
        setError("");
        setFicha(null);

        try {
            const response = await fetch(`/api/fichas/${id}.json`);
            if (!response.ok) throw new Error(`El servidor respondió ${response.status}`);

            const datos = await response.json();
            setFicha(datos);
        } catch (e) {
            setError(e.message);
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => {
        cargarFicha();
    }, [id]);

    return (
        <div className="fondo-panel" onClick={onCerrar}>
            <aside
                className="panel ficha"
                role="dialog"
                aria-modal="true"
                aria-labelledby="ficha-titulo"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="ficha-cabeza">
                    <h2 id="ficha-titulo">Ficha técnica</h2>
                    <button className="boton-cerrar" onClick={onCerrar}>Cerrar</button>
                </div>

                {cargando ? (
                    <p className="ficha-estado">Cargando ficha...</p>
                ) : error !== "" ? (
                    <p className="ficha-estado" role="alert">{error}</p>
                ) : ficha !== null && (
                    <>
                        <div className="ficha-dato">
                            <strong>Producto</strong>
                            <span>{ficha.nombre}</span>
                        </div>
                        <div className="ficha-dato">
                            <strong>Fabricante</strong>
                            <span>{ficha.fabricante}</span>
                        </div>
                        <div className="ficha-dato">
                            <strong>Descripción</strong>
                            <span>{ficha.descripcion}</span>
                        </div>
                        <div className="ficha-dato">
                            <strong>Compatibilidad</strong>
                            <ul>
                                {ficha.compatibilidad.map((nave) => (
                                    <li key={nave}>{nave}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="ficha-dato">
                            <strong>Stock</strong>
                            <span>{ficha.stock}</span>
                        </div>

                        {ficha.stock === 0 && <span className="agotado">Agotado</span>}
                        <button
                            className="boton-agregar"
                            onClick={() => onAgregar(producto)}
                            disabled={!producto || ficha.stock === 0}
                        >
                            Agregar al carrito
                        </button>
                    </>
                )}
            </aside>
        </div>
    );
}

export default FichaProducto;
