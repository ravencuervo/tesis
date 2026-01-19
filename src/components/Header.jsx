import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Header.css';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Inicio', href: '/' },
        { name: 'Servicios', href: '/#services' },
        { name: 'Cotizar', href: '/cotizar' },
        { name: 'Nosotros', href: '/#about' },
        { name: 'Contacto', href: '/#contact' },
    ];

    return (
        <header className={`header ${scrolled ? 'scrolled' : ''}`}>
            <div className="container header-container">
                <a href="#" className="logo">
                    Tesis<span>Pro</span>
                </a>

                {/* Desktop Nav */}
                <nav className={`nav ${menuOpen ? 'open' : ''}`}>
                    <ul className="nav-list">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    className="nav-link"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <div className="mobile-cta">
                        <a href="#contact" className="btn btn-primary" onClick={() => setMenuOpen(false)}>
                            Agendar Cita
                        </a>
                    </div>
                </nav>

                <div className="desktop-cta">
                    <a href="#contact" className="btn btn-primary">
                        Agendar Cita
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="menu-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>
        </header>
    );
};

export default Header;
