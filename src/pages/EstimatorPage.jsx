import { useEffect } from 'react';
import PriceEstimator from '../components/PriceEstimator';
import { Calculator } from 'lucide-react';
import './ServicePage.css'; // Reutilizamos estilos básicos de página

const EstimatorPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="service-page">
            <div className="service-header">
                <div className="container">
                    <div className="header-badge">
                        <Calculator size={32} />
                    </div>
                    <h1>Calculadora de Inversión</h1>
                    <p style={{ color: 'rgba(255,255,255,0.9)', marginTop: '10px', fontSize: '1.2rem' }}>
                        Personaliza tu plan y obtén un estimado inmediato
                    </p>
                </div>
            </div>

            <PriceEstimator />
        </div>
    );
};

export default EstimatorPage;
