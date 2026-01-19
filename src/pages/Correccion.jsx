import ServicePage from './ServicePage';

const Correccion = () => {
    const content = {
        intro: "La claridad y la corrección gramatical son fundamentales en un trabajo académico. Nuestro servicio de corrección de estilo garantiza que tu tesis cumpla con los más altos estándares lingüísticos y de formato exigidos por tu universidad.",
        features: [
            "Corrección ortográfica, gramatical y sintáctica.",
            "Mejora de la cohesión y coherencia del texto.",
            "Adecuación del vocabulario académico.",
            "Formato y citación según normas APA 7ma Edición, Vancouver, ISO o IEEE.",
            "Revisión de numeración de tablas, figuras y anexos.",
            "Informe final de correcciones realizadas."
        ]
    };

    return <ServicePage title="Corrección de Estilo" content={content} />;
};

export default Correccion;
