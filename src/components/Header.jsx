import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

const Header = () => {
    const [mobileOpen, setMobileOpen] = useState(false)
    const [activeLink, setActiveLink] = useState(0)
    const [searchQuery, setSearchQuery] = useState('')
    const navigate = useNavigate()

    const handleSearch = (e) => {
        e.preventDefault()
        if (searchQuery.trim()) {
            navigate(`/buscar?q=${encodeURIComponent(searchQuery.trim())}`)
            setSearchQuery('')
            setMobileOpen(false)
        }
    }

    return (
        <nav className="relative bg-gray-900 border-gray-800 ">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex items-center justify-between h-16">
                    <Link to="/" className="flex items-center gap-3 shrink-0" onClick={() => setActiveLink(0)}>
                        <span className="text-xl font-black text-white tracking-tight whitespace-nowrap">Dummy<span className="text-emerald-400">Json</span></span>
                    </Link>

                    <div className="hidden lg:flex items-center gap-2 flex-grow justify-center px-8">
                        <Link to="/" onClick={() => setActiveLink(0)} className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${activeLink === 0 ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800/50'}`}>Inicio</Link>
                        <Link to="/laptop" onClick={() => setActiveLink(1)} className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${activeLink === 1 ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800/50'}`}>Laptop</Link>
                        <Link to="/movil" onClick={() => setActiveLink(2)} className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${activeLink === 2 ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800/50'}`}>Movil</Link>
                        <Link to="/tienda" onClick={() => setActiveLink(3)} className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${activeLink === 3 ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800/50'}`}>Tienda</Link>
                    </div>

                    <div className="flex items-center gap-4">
                        <form onSubmit={handleSearch} className="hidden sm:flex relative">
                            <input 
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Buscar productos..."
                                className="bg-gray-800 text-white placeholder-gray-400 text-sm rounded-full pl-4 pr-10 py-2 border border-gray-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all w-48 lg:w-64"
                            />
                            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-emerald-400 transition-colors">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </button>
                        </form>

                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="lg:hidden p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            
            {/* Menú Móvil */}
            {mobileOpen && (
                <div className="lg:hidden border-t border-gray-800 bg-gray-900 px-4 py-4 space-y-4 shadow-xl">
                    <form onSubmit={handleSearch} className="relative w-full">
                        <input 
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Buscar productos..."
                            className="w-full bg-gray-800 text-white placeholder-gray-400 text-sm rounded-xl pl-4 pr-10 py-3 border border-gray-700 focus:outline-none focus:border-emerald-500 transition-all"
                        />
                        <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-emerald-400">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </button>
                    </form>
                    
                    <div className="space-y-2">
                        <Link to="/" onClick={() => { setActiveLink(0); setMobileOpen(false); }} className={`block px-4 py-3 rounded-xl text-base font-bold transition-colors ${activeLink === 0 ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800/50'}`}>Inicio</Link>
                        <Link to="/laptop" onClick={() => { setActiveLink(1); setMobileOpen(false); }} className={`block px-4 py-3 rounded-xl text-base font-bold transition-colors ${activeLink === 1 ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800/50'}`}>Laptop</Link>
                        <Link to="/movil" onClick={() => { setActiveLink(2); setMobileOpen(false); }} className={`block px-4 py-3 rounded-xl text-base font-bold transition-colors ${activeLink === 2 ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800/50'}`}>Movil</Link>
                        <Link to="/tienda" onClick={() => { setActiveLink(3); setMobileOpen(false); }} className={`block px-4 py-3 rounded-xl text-base font-bold transition-colors ${activeLink === 3 ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800/50'}`}>Tienda</Link>
                    </div>
                </div>
            )}
        </nav>
    )
}

export default Header