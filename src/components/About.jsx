import { Users, Award, Clock } from 'lucide-react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="section about-section">
            <div className="container about-container">

                <div className="about-visual">
                    <div className="image-frame">
                        <div className="placeholder-image">
                            <Users size={64} className="icon-faded" />
                            <p>TEAM PHOTO</p>
                        </div>

                        <div className="stats-bar">
                            <div className="stat">
                                <p className="stat-val">+10</p>
                                <p className="stat-label">Años Exp.</p>
                            </div>
                            <div className="stat-divider"></div>
                            <div className="stat">
                                <p className="stat-val">98%</p>
                                <p className="stat-label">Aprobados</p>
                            </div>
                            <div className="stat-divider"></div>
                            <div className="stat">
                                <p className="stat-val">24/7</p>
                                <p className="stat-label">Soporte</p>
                            </div>
                        </div>
                    </div>

                    <div className="frame-decoration"></div>
                </div>

                <div className="about-content">
                    <span className="subtitle">Sobre Nosotros</span>
                    <h2>Comprometidos con tu <span className="accent-text">Futuro Profesional</span></h2>
                    <p className="description">
                        En TesisPro, no solo corregimos documentos; formamos investigadores. Nuestro equipo multidisciplinario está compuesto por doctores y magísteres que entienden la rigurosidad académica pero también la importancia de un acompañamiento humano y empático.
                    </p>

                    <ul className="values-list">
                        {[
                            { text: "Asesoría 100% personalizada y flexible", icon: Users },
                            { text: "Garantía total de originalidad y calidad", icon: Award },
                            { text: "Cumplimiento estricto de plazos", icon: Clock },
                        ].map((item, i) => (
                            <li key={i} className="value-item">
                                <div className="value-icon">
                                    <item.icon size={18} />
                                </div>
                                {item.text}
                            </li>
                        ))}
                    </ul>

                    <a href="#contact" className="btn btn-outline">Conoce a tus asesores</a>
                </div>
            </div>
        </section>
    );
};

export default About;
