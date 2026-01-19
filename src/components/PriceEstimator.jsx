import { useState } from 'react';
import { Calculator, CheckCircle2, Tag } from 'lucide-react';
import './PriceEstimator.css';

const PriceEstimator = () => {
    const [selectedServices, setSelectedServices] = useState({});
    const [isFirstTime, setIsFirstTime] = useState(false);

    const services = [
        {
            id: 'asesoria-tesis',
            name: 'Asesoría de Tesis',
            basePrice: 800,
            options: [
                { id: 'plan-tesis', name: 'Plan de Tesis', price: 300 },
                { id: 'marco-teorico', name: 'Marco Teórico', price: 400 },
                { id: 'metodologia', name: 'Metodología', price: 350 },
                { id: 'revision-completa', name: 'Revisión Completa', price: 600 }
            ]
        },
        {
            id: 'analisis-estadistico',
            name: 'Análisis Estadístico',
            basePrice: 500,
            options: [
                { id: 'descriptivo', name: 'Análisis Descriptivo', price: 200 },
                { id: 'inferencial', name: 'Análisis Inferencial', price: 350 },
                { id: 'spss', name: 'Procesamiento en SPSS', price: 250 },
                { id: 'interpretacion', name: 'Interpretación de Resultados', price: 300 }
            ]
        },
        {
            id: 'correccion-estilo',
            name: 'Corrección de Estilo',
            basePrice: 300,
            options: [
                { id: 'ortografia', name: 'Ortografía y Gramática', price: 150 },
                { id: 'formato-apa', name: 'Formato APA/Vancouver', price: 200 },
                { id: 'coherencia', name: 'Coherencia y Cohesión', price: 180 },
                { id: 'referencias', name: 'Revisión de Referencias', price: 120 }
            ]
        },
        {
            id: 'articulo-cientifico',
            name: 'Artículo Científico',
            basePrice: 700,
            options: [
                { id: 'redaccion', name: 'Redacción Completa', price: 500 },
                { id: 'traduccion', name: 'Traducción al Inglés', price: 400 },
                { id: 'revision-pares', name: 'Preparación para Revisión por Pares', price: 300 },
                { id: 'publicacion', name: 'Asesoría para Publicación', price: 250 }
            ]
        }
    ];

    const handleServiceToggle = (serviceId) => {
        setSelectedServices(prev => {
            const newState = { ...prev };
            if (newState[serviceId]) {
                delete newState[serviceId];
            } else {
                newState[serviceId] = [];
            }
            return newState;
        });
    };

    const handleOptionToggle = (serviceId, optionId) => {
        setSelectedServices(prev => {
            const newState = { ...prev };
            if (!newState[serviceId]) {
                newState[serviceId] = [];
            }

            const optionIndex = newState[serviceId].indexOf(optionId);
            if (optionIndex > -1) {
                newState[serviceId] = newState[serviceId].filter(id => id !== optionId);
            } else {
                newState[serviceId] = [...newState[serviceId], optionId];
            }

            return newState;
        });
    };

    const calculateTotal = () => {
        let total = 0;

        Object.keys(selectedServices).forEach(serviceId => {
            const service = services.find(s => s.id === serviceId);
            if (service && selectedServices[serviceId].length > 0) {
                // Add base price
                total += service.basePrice;

                // Add selected options
                selectedServices[serviceId].forEach(optionId => {
                    const option = service.options.find(o => o.id === optionId);
                    if (option) {
                        total += option.price;
                    }
                });
            }
        });

        return total;
    };

    const subtotal = calculateTotal();
    const discount = isFirstTime ? subtotal * 0.15 : 0; // 15% descuento por primera vez
    const total = subtotal - discount;

    return (
        <section id="estimador" className="price-estimator">
            <div className="container">
                <div className="section-header">
                    <Calculator className="section-icon" size={40} />
                    <h2>Estimador de Precios</h2>
                    <p>Selecciona los servicios que necesitas y obtén una cotización estimada</p>
                </div>

                <div className="estimator-content">
                    <div className="services-selection">
                        {services.map(service => (
                            <div key={service.id} className="service-card">
                                <div className="service-header">
                                    <label className="service-checkbox">
                                        <input
                                            type="checkbox"
                                            checked={!!selectedServices[service.id]}
                                            onChange={() => handleServiceToggle(service.id)}
                                        />
                                        <span className="service-name">{service.name}</span>
                                        <span className="service-base-price">Base: S/ {service.basePrice}</span>
                                    </label>
                                </div>

                                {selectedServices[service.id] && (
                                    <div className="service-options">
                                        <p className="options-label">Selecciona las opciones que necesitas:</p>
                                        {service.options.map(option => (
                                            <label key={option.id} className="option-checkbox">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedServices[service.id].includes(option.id)}
                                                    onChange={() => handleOptionToggle(service.id, option.id)}
                                                />
                                                <span className="option-name">{option.name}</span>
                                                <span className="option-price">+ S/ {option.price}</span>
                                            </label>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="price-summary">
                        <div className="summary-card">
                            <h3>Resumen de Cotización</h3>

                            <div className="first-time-discount">
                                <label className="discount-checkbox">
                                    <input
                                        type="checkbox"
                                        checked={isFirstTime}
                                        onChange={(e) => setIsFirstTime(e.target.checked)}
                                    />
                                    <Tag size={18} />
                                    <span>¿Es tu primera vez? (15% descuento)</span>
                                </label>
                            </div>

                            <div className="price-breakdown">
                                <div className="price-row">
                                    <span>Subtotal:</span>
                                    <span>S/ {subtotal.toFixed(2)}</span>
                                </div>

                                {isFirstTime && discount > 0 && (
                                    <div className="price-row discount-row">
                                        <span>Descuento (15%):</span>
                                        <span>- S/ {discount.toFixed(2)}</span>
                                    </div>
                                )}

                                <div className="price-row total-row">
                                    <span>Total Estimado:</span>
                                    <span>S/ {total.toFixed(2)}</span>
                                </div>
                            </div>

                            {total > 0 && (
                                <div className="summary-note">
                                    <CheckCircle2 size={20} />
                                    <p>Este es un precio estimado. El costo final puede variar según la complejidad y extensión del trabajo.</p>
                                </div>
                            )}

                            <a href="#contact" className="btn btn-primary btn-full">
                                Solicitar Cotización Formal
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PriceEstimator;
