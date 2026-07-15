import React from 'react';

const ModalPro = ({ item, onClose }) => {
    if (!item) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            {/* Overlay */}
            <div 
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>
            
            {/* Modal Content */}
            <div className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full overflow-hidden flex flex-col md:flex-row transform transition-all scale-100 opacity-100 animate-in fade-in zoom-in duration-200">
                {/* Image Section */}
                <div className="w-full md:w-1/2 bg-slate-50 relative min-h-[250px] md:min-h-full flex items-center justify-center p-4">
                    <img 
                        src={item.thumbnail} 
                        alt={item.title} 
                        className="w-full h-full max-h-80 object-contain drop-shadow-xl"
                    />
                </div>
                
                {/* Info Section */}
                <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col">
                    <button 
                        onClick={onClose}
                        className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full p-2 transition-colors z-10"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    <div className="mb-4 pr-8">
                        <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2 block">
                            {item.category || 'Producto'}
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-black text-slate-800 leading-tight">
                            {item.title}
                        </h3>
                    </div>
                    
                    <p className="text-slate-500 mb-6 flex-grow leading-relaxed text-sm sm:text-base">
                        {item.description}
                    </p>
                    
                    <div className="flex flex-wrap items-center gap-3 mb-8">
                        <span className="bg-amber-100 text-amber-800 border border-amber-200 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                            {item.rating}
                        </span>
                        {item.brand && (
                            <span className="bg-slate-100 text-slate-600 border border-slate-200 px-3 py-1 rounded-full text-sm font-medium">
                                Marca: {item.brand}
                            </span>
                        )}
                        {item.stock > 0 && (
                            <span className="bg-emerald-50 text-emerald-600 border border-emerald-200 px-3 py-1 rounded-full text-sm font-medium">
                                Stock: {item.stock}
                            </span>
                        )}
                    </div>
                    
                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-200">
                        <div className="flex flex-col">
                            <span className="text-sm text-slate-500 font-medium mb-1">Precio Final</span>
                            <span className="text-3xl sm:text-4xl font-black text-emerald-600 tracking-tight">
                                ${item.price}
                            </span>
                        </div>
                        <button 
                            onClick={() => alert(`¡${item.title} añadido al carrito!`)}
                            className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold shadow-lg shadow-emerald-600/20 transition-all transform hover:-translate-y-1 active:scale-95 flex items-center gap-2"
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            Comprar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModalPro;
