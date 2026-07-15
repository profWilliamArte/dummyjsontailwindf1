import React from 'react';
import { Link } from 'react-router-dom';

const Inicio = () => {
    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
            
            {/* Hero Section */}
            <div className="text-center mb-16">
                <span className="bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-widest mb-4 inline-block shadow-sm">
                    Taller Práctico React
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-800 mb-6 leading-tight tracking-tight">
                    Proyecto E-commerce <br className="hidden md:block" />
                    <span className="text-emerald-500">DummyJSON + Tailwind</span>
                </h1>
                <p className="text-lg md:text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed">
                    ¡Bienvenidos! Hemos completado con éxito la <strong className="text-slate-700">Fase 1</strong> de nuestro proyecto. En esta etapa, hemos construido la base fundamental de nuestra aplicación de tienda en línea utilizando buenas prácticas modernas.
                </p>
            </div>

            {/* Scope Section */}
            <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 md:p-12 mb-12">
                <h2 className="text-3xl font-black text-slate-800 mb-8 flex items-center gap-3">
                    <svg className="w-8 h-8 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                    Alcance de la Fase 1
                </h2>
                
                <div className="grid md:grid-cols-2 gap-8">
                    <div>
                        <h3 className="text-xl font-bold text-slate-700 mb-4 border-b border-slate-100 pb-2">Conceptos Aplicados</h3>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-2 text-slate-600">
                                <span className="text-emerald-500 font-bold">✓</span> <strong>React Router DOM:</strong> Navegación entre páginas sin recargar (SPA).
                            </li>
                            <li className="flex items-start gap-2 text-slate-600">
                                <span className="text-emerald-500 font-bold">✓</span> <strong>Fetch API:</strong> Consumo asíncrono de datos desde <em>dummyjson.com</em>.
                            </li>
                            <li className="flex items-start gap-2 text-slate-600">
                                <span className="text-emerald-500 font-bold">✓</span> <strong>Hooks React:</strong> Uso intensivo de <code>useState</code> y <code>useEffect</code>.
                            </li>
                            <li className="flex items-start gap-2 text-slate-600">
                                <span className="text-emerald-500 font-bold">✓</span> <strong>React Portals:</strong> Manejo avanzado de z-index para modales.
                            </li>
                            <li className="flex items-start gap-2 text-slate-600">
                                <span className="text-emerald-500 font-bold">✓</span> <strong>Rutas Dinámicas:</strong> Captura de parámetros (ID) y queries (Búsqueda).
                            </li>
                        </ul>
                    </div>
                    
                    <div>
                        <h3 className="text-xl font-bold text-slate-700 mb-4 border-b border-slate-100 pb-2">Componentes Creados</h3>
                        <div className="space-y-4">
                            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                                <strong className="text-slate-800 block mb-1">Header & Footer</strong>
                                <p className="text-sm text-slate-500">Definen el <em>Layout</em> global. El Header incluye navegación responsiva y un formulario de búsqueda integrado.</p>
                            </div>
                            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                                <strong className="text-slate-800 block mb-1">Cardpro & ModalPro</strong>
                                <p className="text-sm text-slate-500">Componentes reutilizables de UI. <code>Cardpro</code> muestra el resumen del producto y activa <code>ModalPro</code> mediante un Portal para vistas rápidas.</p>
                            </div>
                            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                                <strong className="text-slate-800 block mb-1">Páginas Dinámicas (Detalle / Busqueda)</strong>
                                <p className="text-sm text-slate-500">Vistas completas que reaccionan a la URL, realizando nuevas llamadas a la API para mostrar información detallada o resultados filtrados.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Phase 2 Preview */}
            <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-emerald-500/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl"></div>
                
                <h3 className="text-2xl md:text-3xl font-black text-white mb-4 relative z-10">
                    ¿Qué viene en la Fase 2? 🚀
                </h3>
                <p className="text-slate-400 max-w-2xl mx-auto mb-8 relative z-10 text-lg">
                    La estructura base ya está lista. En la próxima etapa llevaremos la aplicación al siguiente nivel, convirtiéndola en una experiencia mucho más completa.
                </p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
                    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-4 rounded-2xl">
                        <span className="text-3xl block mb-2">🛍️</span>
                        <strong className="text-slate-200 block text-sm">Página Tienda Completa</strong>
                    </div>
                    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-4 rounded-2xl">
                        <span className="text-3xl block mb-2">🌓</span>
                        <strong className="text-slate-200 block text-sm">Temas Claro / Oscuro</strong>
                    </div>
                    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-4 rounded-2xl">
                        <span className="text-3xl block mb-2">📄</span>
                        <strong className="text-slate-200 block text-sm">Paginación de Productos</strong>
                    </div>
                    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-4 rounded-2xl">
                        <span className="text-3xl block mb-2">🛒</span>
                        <strong className="text-slate-200 block text-sm">Estado Global (Carrito)</strong>
                    </div>
                </div>
                
                <div className="mt-10 relative z-10">
                    <Link to="/laptop" className="inline-block bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold px-8 py-3 rounded-xl transition-transform transform active:scale-95 shadow-lg shadow-emerald-500/20">
                        Explorar Categoría Laptops
                    </Link>
                </div>
            </div>

        </div>
    )
}

export default Inicio;