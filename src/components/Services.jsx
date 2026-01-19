import { GraduationCap, BarChart3, PenTool, FileText, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Services.css';

const servicesData = [
    {
        title: "Asesoría de Tesis",
        description: "Te guiamos paso a paso en el desarrollo de tu tesis, asegurando coherencia metodológica y teórica.",
        icon: GraduationCap,
        iconClass: "icon-blue",
        link: "/asesoria-tesis"
    },
    {
        title: "Análisis Estadístico",
        description: "Procesamiento experto de datos con SPSS, R, Python o Stata. Resultados claros y precisos.",
        icon: BarChart3,
        iconClass: "icon-accent",
        link: "/analisis-estadistico"
    },
    {
        title: "Corrección de Estilo",
        description: "Revisión exhaustiva de ortografía, gramática y normas APA/Vancouver. Tu tesis impecable.",
        icon: PenTool,
        iconClass: "icon-green",
        link: "/correccion-estilo"
    },
    {
        title: "Artículo Científico",
        description: "Convertimos tu tesis en un paper publicable en revistas indexadas (Scopus, WoS).",
        icon: FileText,
        iconClass: "icon-purple",
        link: "/articulo-cientifico"
    }
];

const Services = () => {
    return (
        <section id="services" className="section bg-white">
            <div className="container">
                <div className="section-header text-center">
                    <span className="subtitle">Nuestros Servicios</span>
                    <h2>Soluciones Integrales para tu <span>Éxito Académico</span></h2>
                </div>

                <div className="services-grid">
                    {servicesData.map((service, index) => (
                        <div className="service-card" key={index}>
                            <div className={`service-icon-box ${service.iconClass}`}>
                                <service.icon size={32} />
                            </div>

                            <h3>{service.title}</h3>
                            <p>{service.description}</p>

                            <Link to={service.link} className="service-link">
                                Saber más <ArrowRight size={16} />
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
