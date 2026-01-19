import ServicePage from './ServicePage';

const Estadistica = () => {
    const content = {
        intro: "Transformamos tus datos en información valiosa. Nuestro equipo de estadísticos domina las herramientas más avanzadas para el procesamiento y análisis de datos cuantitativos y cualitativos, asegurando resultados precisos y confiables.",
        features: [
            "Validación de instrumentos (Alpha de Cronbach, KR-20, etc.).",
            "Creación y gestión de bases de datos.",
            "Pruebas de normalidad y elección de pruebas estadísticas.",
            "Análisis descriptivo e inferencial (Correlación, Regresión, T-Student, ANOVA).",
            "Procesamiento en SPSS, R, Python, Stata o Excel.",
            "Interpretación clara y redacción de resultados según normas APA."
        ]
    };

    return <ServicePage title="Análisis Estadístico" content={content} />;
};

export default Estadistica;
