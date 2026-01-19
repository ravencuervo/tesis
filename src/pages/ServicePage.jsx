import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import './ServicePage.css';

const ServicePage = ({ title, content, imagePlaceholder }) => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="service-page">
            <div className="service-header">
                <div className="container">
                    <a href="/" className="back-link">
                        <ArrowLeft size={20} /> Volver al Inicio
                    </a>
                    <h1>{title}</h1>
                </div>
            </div>

            <div className="container service-content-container">
                <div className="service-main">
                    <p className="service-intro">{content.intro}</p>

                    <div className="service-details">
                        <h2>¿Qué incluye este servicio?</h2>
                        <ul className="details-list">
                            {content.features.map((feature, index) => (
                                <li key={index}>{feature}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="cta-box">
                        <h3>¿Listo para empezar?</h3>
                        <p>Agenda una cita hoy mismo y da el siguiente paso.</p>
                        <a href="/#contact" className="btn btn-primary">Cotizar Servicio</a>
                    </div>
                </div>

                <div className="service-sidebar">
                    <div className="sidebar-card">
                        <h3>Otros Servicios</h3>
                        <ul className="sidebar-links">
                            <li><a href="/asesoria-tesis">Asesoría de Tesis</a></li>
                            <li><a href="/analisis-estadistico">Análisis Estadístico</a></li>
                            <li><a href="/correccion-estilo">Corrección de Estilo</a></li>
                            <li><a href="/articulo-cientifico">Artículo Científico</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServicePage;
