import ServicePage from './ServicePage';

const Asesoria = () => {
    const content = {
        intro: "Nuestro servicio de Asesoría de Tesis te acompaña en cada etapa de tu investigación. Desde la concepción de la idea hasta la sustentación final, nuestros expertos metodológicos y temáticos trabajan contigo para garantizar un trabajo académico riguroso y original.",
        features: [
            "Elección y delimitación del tema de investigación.",
            "Elaboración del Proyecto o Plan de Tesis.",
            "Desarrollo del Marco Teórico con fuentes actualizadas.",
            "Diseño Metodológico (Población, Muestra, Instrumentos).",
            "Redacción de resultados, discusión y conclusiones.",
            "Preparación para la sustentación y defensa oral."
        ]
    };

    return <ServicePage title="Asesoría de Tesis" content={content} />;
};

export default Asesoria;
