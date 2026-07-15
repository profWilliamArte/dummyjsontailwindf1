import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Cardpro from '../components/Cardpro';

const API_SEARCH = 'https://dummyjson.com/products/search?q=';

const Busqueda = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') || '';
    
    const [resultados, setResultados] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!query) {
            setResultados([]);
            setLoading(false);
            return;
        }

        const controller = new AbortController();
        setLoading(true);

        const fetchResults = async () => {
            try {
                const response = await fetch(`${API_SEARCH}${encodeURIComponent(query)}`, { signal: controller.signal });
                if (!response.ok) throw new Error('Error en la búsqueda');
                const data = await response.json();
                setResultados(data.products);
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setError(err.message);
                }
            } finally {
                setLoading(false);
            }
        };

        fetchResults();

        return () => controller.abort();
    }, [query]);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 pt-8">
            <h2 className="text-3xl font-black text-slate-800 mb-2">
                Resultados de búsqueda
            </h2>
            <p className="text-slate-500 mb-8 text-lg">
                Has buscado: <span className="font-bold text-emerald-600">"{query}"</span>
            </p>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-emerald-500 mb-4"></div>
                    <p className="text-slate-500 font-medium">Buscando productos...</p>
                </div>
            ) : error ? (
                <div className="text-center py-10 text-red-500 bg-red-50 rounded-xl border border-red-200">
                    <h4 className="font-bold mb-2 text-xl">¡Oops! Hubo un problema</h4>
                    <p>{error}</p>
                </div>
            ) : resultados.length === 0 ? (
                <div className="text-center py-20 bg-slate-50 rounded-3xl border border-slate-200">
                    <svg className="w-16 h-16 text-slate-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="text-2xl font-bold text-slate-700 mb-2">No encontramos nada</h3>
                    <p className="text-slate-500">No hay productos que coincidan con "{query}". Intenta usar otras palabras clave.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {resultados.map((item) => (
                        <Cardpro item={item} key={item.id} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Busqueda;
