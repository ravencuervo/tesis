import { ArrowRight, CheckCircle2 } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="hero" className="hero-section">
            <div className="hero-bg-accent"></div>

            <div className="container hero-container">

                {/* Content */}
                <div className="hero-content">
                    <div className="hero-badge">
                        <span className="badge-dot"></span>
                        Asesoría Académica de Alto Nivel
                    </div>

                    <h1 className="hero-title">
                        Impulsa tu carrera con una Tesis de <span>Excelencia</span>
                    </h1>

                    <p className="hero-description">
                        Te acompañamos en cada etapa de tu investigación con un equipo de expertos. Garantizamos calidad, originalidad y éxito en tu sustentación.
                    </p>

                    <div className="hero-actions">
                        <a href="#contact" className="btn btn-primary">
                            Asesoría Gratuita
                            <ArrowRight size={20} />
                        </a>
                        <a href="#services" className="btn btn-outline">
                            Nuestros Servicios
                        </a>
                    </div>

                    <div className="hero-social-proof">
                        <div className="avatars">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="avatar-placeholder">User</div>
                            ))}
                            <div className="avatar-count">+500</div>
                        </div>
                        <p>Estudiantes graduados con éxito</p>
                    </div>
                </div>

                {/* Visual / Banner */}
                <div className="hero-visual">
                    <div className="glass-card">
                        <div className="card-decoration">
                            <svg width="100" height="100" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z" /></svg>
                        </div>

                        <div className="card-content">
                            <div className="card-item">
                                <div className="icon-box check-icon">
                                    <CheckCircle2 size={32} />
                                </div>
                                <div>
                                    <h3>Garantía de Aprobación</h3>
                                    <p>Metodología comprobada</p>
                                </div>
                            </div>

                            <div className="divider"></div>

                            <div className="card-item">
                                <div className="icon-box plagiary-icon">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                                </div>
                                <div>
                                    <h3>0% Plagio</h3>
                                    <p>Informe Turnitin incluido</p>
                                </div>
                            </div>

                            <div className="divider"></div>

                            <div className="progress-box">
                                <div className="progress-header">
                                    <span>Progreso Promedio</span>
                                    <span className="progress-val">100%</span>
                                </div>
                                <div className="progress-bar">
                                    <div className="progress-fill"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Floating Element */}
                    <div className="floating-badge">
                        <div className="status-dot"></div>
                        <span>Asesores en línea</span>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
