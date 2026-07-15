import React, { useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import ModalPro from "./ModalPro";

const Cardpro = ({ item }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <div className="group relative bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-1 hover:border-emerald-500/30 transition-all duration-300 flex flex-col">
                <div className="relative overflow-hidden aspect-video">
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent z-10"></div>
                    <img
                        src={item.thumbnail}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 ease-out"
                        alt={item.title}
                    />
                    <div className="absolute top-3 right-3 z-20">
                        <span className="bg-white/90 backdrop-blur-md text-slate-800 border border-slate-200/50 px-2.5 py-1 rounded-full text-xs font-bold shadow-sm flex items-center gap-1">
                            <svg className="w-3 h-3 text-amber-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                            {item.rating}
                        </span>
                    </div>
                </div>
                
                <div className="p-5 flex flex-col flex-grow relative z-20">
                    <h5 className="text-slate-800 font-bold text-lg mb-2 line-clamp-1 group-hover:text-emerald-600 transition-colors duration-300">
                        {item.title}
                    </h5>
                    <p className="text-slate-500 text-sm mb-5 flex-grow line-clamp-2 leading-relaxed">
                        {item.description}
                    </p>
                    
                    <div className="flex justify-between items-end mt-auto pt-4 border-t border-slate-100">
                        <div className="flex flex-col">
                            <span className="text-xs text-slate-400 mb-1">Precio</span>
                            <span className="font-black text-emerald-600 text-2xl tracking-tight">
                                ${item.price}
                            </span>
                        </div>
                        <div className="flex gap-2">
                            <button 
                                onClick={() => setIsModalOpen(true)}
                                className="bg-emerald-50 hover:bg-emerald-100 text-emerald-600 border border-emerald-200 px-3 py-2 rounded-xl text-sm font-semibold transition-all duration-300 transform active:scale-95 shadow-sm"
                            >
                                Modal
                            </button>
                            <Link 
                                to={`/detalle/${item.id}`}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 rounded-xl text-sm font-semibold transition-all duration-300 transform active:scale-95 shadow-sm hover:shadow-md flex items-center"
                            >
                                Detalle
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            
            {isModalOpen && createPortal(
                <ModalPro item={item} onClose={() => setIsModalOpen(false)} />,
                document.body
            )}
        </>
    )
}

export default Cardpro;