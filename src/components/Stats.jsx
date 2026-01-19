import { GraduationCap, FileText, CheckCircle, Users } from 'lucide-react';
import './Stats.css';

const Stats = () => {
    const stats = [
        {
            icon: <GraduationCap size={40} />,
            number: "+500",
            label: "Asesorías Realizadas",
            description: "Ayudando a estudiantes a graduarse"
        },
        {
            icon: <FileText size={40} />,
            number: "+500",
            label: "Artículos Publicados",
            description: "Investigación de alto impacto"
        },
        {
            icon: <CheckCircle size={40} />,
            number: "100%",
            label: "Tesis Aprobadas",
            description: "Garantía de calidad académica"
        },
        {
            icon: <Users size={40} />,
            number: "+10",
            label: "Años de Experiencia",
            description: "Solidez y confianza garantizada"
        }
    ];

    return (
        <section className="stats-section">
            <div className="container">
                <div className="stats-grid">
                    {stats.map((stat, index) => (
                        <div key={index} className="stat-card">
                            <div className="stat-icon-wrapper">
                                {stat.icon}
                            </div>
                            <div className="stat-info">
                                <h3 className="stat-number">{stat.number}</h3>
                                <p className="stat-label">{stat.label}</p>
                                <p className="stat-description">{stat.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
