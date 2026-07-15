import { useEffect, useState } from "react";
import Cardpro from "../components/Cardpro";
const API = 'https://dummyjson.com/products/category/laptops';

const Laptop = () => {
    const [datos, setDatos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        const getDatos = async () => {
            try {
                const response = await fetch(API, { signal: controller.signal });
                if (!response.ok) {
                    throw new Error(
                        `HTTP error! status: ${response.status}`
                    );
                }
                const data = await response.json();
                setDatos(data.products);
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setError(err.message || 'Error de red o parseo');
                }
            } finally {
                setLoading(false);
            }
        };

        getDatos();

        return () => controller.abort(); // Cleanup de la petición
    }, []);

    if (loading) {
        return (
            <div className="text-center py-10">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-emerald-500 mx-auto"></div>
                <p className="text-emerald-400 mt-4">Cargando productos...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-10 text-red-400 bg-red-500/10 rounded-xl border border-red-500/20">
                <h4 className="font-bold mb-2">Error al cargar</h4>
                <p>{error}</p>
            </div>
        );
    }
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
            <h4 className="text-center py-8 font-black text-3xl text-slate-800">Laptops</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {datos.map((item) => (
                    <Cardpro
                        item={item}
                        key={item.id}
                    />
                ))}
            </div>
        </div>
    )
}

export default Laptop