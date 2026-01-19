import { useState } from 'react';
import { Send, MapPin, Mail, Phone } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: 'asesoria',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Gracias por tu mensaje. Nos pondremos en contacto pronto.');
        setFormData({ name: '', email: '', phone: '', service: 'asesoria', message: '' });
    };

    return (
        <section id="contact" className="section contact-section">
            <div className="container">
                <div className="contact-grid">

                    {/* Contact Info */}
                    <div className="contact-text">
                        <span className="subtitle">Contáctanos</span>
                        <h2>Hablemos de tu <span className="accent-text">Proyecto</span></h2>
                        <p className="contact-desc">
                            Déjanos tus datos y un especialista te contactará para brindarte una asesoría personalizada.
                        </p>

                        <div className="contact-details">
                            {[
                                { icon: MapPin, title: "Ubicación", text: "Av. Universitaria 1234, Lima" },
                                { icon: Mail, title: "Email", text: "contacto@tesispro.com" },
                                { icon: Phone, title: "Teléfono", text: "+51 987 654 321" },
                            ].map((item, i) => (
                                <div key={i} className="detail-item">
                                    <div className="detail-icon">
                                        <item.icon size={24} />
                                    </div>
                                    <div>
                                        <h4>{item.title}</h4>
                                        <p>{item.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Form */}
                    <div className="contact-card">
                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Nombre Completo</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Juan Pérez"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="juan@email.com"
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Teléfono</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+51 999 999 999"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Servicio de Interés</label>
                                    <select
                                        name="service"
                                        value={formData.service}
                                        onChange={handleChange}
                                    >
                                        <option value="asesoria">Asesoría de Tesis</option>
                                        <option value="estadistica">Análisis Estadístico</option>
                                        <option value="correccion">Corrección de Estilo</option>
                                        <option value="articulo">Artículo Científico</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Mensaje</label>
                                <textarea
                                    name="message"
                                    rows="4"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Cuéntanos sobre tu proyecto..."
                                ></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary full-width">
                                <Send size={18} />
                                Enviar Mensaje
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
