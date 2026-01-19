import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="site-footer">
            <div className="container">
                <div className="footer-grid">

                    <div className="footer-brand-col">
                        <h2 className="footer-logo">
                            Tesis<span>Pro</span>
                        </h2>
                        <p className="footer-bio">
                            Tu aliado estratégico para el éxito académico y profesional. Especialistas en metodologías de investigación y redacción científica.
                        </p>
                    </div>

                    <div className="footer-links-col">
                        <h3>Enlaces Rápidos</h3>
                        <ul>
                            <li><a href="#hero">Inicio</a></li>
                            <li><a href="#services">Servicios</a></li>
                            <li><a href="#about">Nosotros</a></li>
                            <li><a href="#contact">Contacto</a></li>
                        </ul>
                    </div>

                    <div className="footer-contact-col">
                        <h3>Contacto</h3>
                        <ul>
                            <li>info@tesispro.com</li>
                            <li>+51 987 654 321</li>
                            <li>Av. Universitaria 1234, Lima</li>
                        </ul>
                    </div>

                    <div className="footer-social-col">
                        <h3>Síguenos</h3>
                        <div className="social-icons">
                            <a href="#"><Facebook size={20} /></a>
                            <a href="#"><Twitter size={20} /></a>
                            <a href="#"><Instagram size={20} /></a>
                            <a href="#"><Linkedin size={20} /></a>
                        </div>
                    </div>
                </div>

                <div className="footer-copyright">
                    <p>&copy; {new Date().getFullYear()} TesisPro. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
