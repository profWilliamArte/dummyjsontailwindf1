import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const API = 'https://dummyjson.com/products/';

const Detalle = () => {
    const { id } = useParams();
    const [producto, setProducto] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeImage, setActiveImage] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await fetch(`${API}${id}`);
                if (!response.ok) throw new Error('Error al cargar el producto');
                const data = await response.json();
                setProducto(data);
                if (data.images && data.images.length > 0) {
                    setActiveImage(data.images[0]);
                } else {
                    setActiveImage(data.thumbnail);
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20 min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-emerald-500 mb-4"></div>
                <p className="text-slate-500 font-medium">Cargando detalles profundos del producto...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-2xl mx-auto mt-10 p-6 bg-red-50 border border-red-200 rounded-2xl text-center">
                <h3 className="text-red-500 font-bold text-xl mb-2">¡Oops! Algo salió mal</h3>
                <p className="text-red-400 mb-6">{error}</p>
                <Link to="/" className="inline-block bg-slate-800 text-white px-6 py-2 rounded-xl hover:bg-slate-700 transition-colors">
                    Volver al inicio
                </Link>
            </div>
        );
    }

    if (!producto) return null;

    return (
        <div className="bg-slate-50 min-h-screen pb-12">
            <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
                <Link to={-1} className="inline-flex items-center gap-2 text-slate-500 hover:text-emerald-600 transition-colors mb-6 font-medium">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Volver a la tienda
                </Link>

                <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="flex flex-col lg:flex-row">
                        {/* Image Gallery Section */}
                        <div className="lg:w-1/2 p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col">
                            <div className="relative flex-grow flex items-center justify-center bg-slate-100 rounded-2xl p-4 mb-6 min-h-[300px]">
                                <img 
                                    src={activeImage} 
                                    alt={producto.title} 
                                    className="w-full h-full max-h-[400px] object-contain drop-shadow-xl transition-all duration-300"
                                />
                                <div className="absolute top-4 left-4">
                                    <span className="bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-sm">
                                        {producto.category}
                                    </span>
                                </div>
                            </div>
                            {/* Thumbnails */}
                            {producto.images && producto.images.length > 1 && (
                                <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar">
                                    {producto.images.map((img, index) => (
                                        <button 
                                            key={index} 
                                            onClick={() => setActiveImage(img)}
                                            className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${activeImage === img ? 'border-emerald-500 shadow-md' : 'border-transparent hover:border-slate-300'}`}
                                        >
                                            <img src={img} alt={`Vista ${index + 1}`} className="w-full h-full object-cover bg-slate-50" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                        
                        {/* Main Details Section */}
                        <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col">
                            <div className="flex flex-wrap gap-2 mb-4">
                                {producto.tags && producto.tags.map(tag => (
                                    <span key={tag} className="text-xs font-medium bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md">
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                            
                            <h1 className="text-3xl lg:text-5xl font-black text-slate-800 mb-4 leading-tight">
                                {producto.title}
                            </h1>
                            
                            <div className="flex flex-wrap items-center gap-4 mb-6">
                                <span className="flex items-center gap-1 bg-amber-100 text-amber-800 px-3 py-1.5 rounded-lg text-sm font-bold">
                                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                    {producto.rating}
                                </span>
                                {producto.brand && (
                                    <span className="text-slate-500 font-medium">Marca: <span className="text-slate-700">{producto.brand}</span></span>
                                )}
                                <span className={`font-medium px-3 py-1 rounded-lg text-sm ${producto.availabilityStatus === 'In Stock' || producto.stock > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                                    {producto.availabilityStatus || (producto.stock > 0 ? 'En Stock' : 'Agotado')}
                                </span>
                            </div>

                            <p className="text-slate-600 text-lg leading-relaxed mb-8">
                                {producto.description}
                            </p>

                            {/* Extra Info Grid */}
                            <div className="grid grid-cols-2 gap-4 mb-8">
                                {producto.shippingInformation && (
                                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-start gap-3">
                                        <svg className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
                                        <div>
                                            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Envío</p>
                                            <p className="text-sm text-slate-700 font-medium">{producto.shippingInformation}</p>
                                        </div>
                                    </div>
                                )}
                                {producto.warrantyInformation && (
                                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-start gap-3">
                                        <svg className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                                        <div>
                                            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Garantía</p>
                                            <p className="text-sm text-slate-700 font-medium">{producto.warrantyInformation}</p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="bg-slate-900 rounded-2xl p-6 md:p-8 mt-auto shadow-xl shadow-slate-900/10">
                                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-6">
                                    <div>
                                        <p className="text-sm text-slate-400 mb-2 font-medium">Precio final</p>
                                        <div className="flex items-end gap-4">
                                            <span className="text-5xl font-black text-white tracking-tighter">
                                                ${producto.price}
                                            </span>
                                            {producto.discountPercentage > 0 && (
                                                <span className="text-lg text-emerald-400 font-bold mb-1.5">
                                                    -{producto.discountPercentage}% OFF
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <button className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-900 text-lg font-bold py-4 rounded-xl shadow-lg transition-all transform active:scale-95 flex justify-center items-center gap-3">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                    </svg>
                                    Añadir al carrito
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Reviews Section */}
                    {producto.reviews && producto.reviews.length > 0 && (
                        <div className="border-t border-slate-200 p-8 lg:p-12 bg-slate-50/50">
                            <h3 className="text-2xl font-bold text-slate-800 mb-8">Opiniones de clientes</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {producto.reviews.map((review, idx) => (
                                    <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                                        <div className="flex items-center gap-2 mb-3">
                                            {[...Array(5)].map((_, i) => (
                                                <svg key={i} className={`w-4 h-4 ${i < review.rating ? 'text-amber-400' : 'text-slate-200'} fill-current`} viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                            ))}
                                        </div>
                                        <h4 className="font-bold text-slate-700 mb-1">{review.reviewerName}</h4>
                                        <p className="text-sm text-slate-500 italic">"{review.comment}"</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Detalle;