import ServicePage from './ServicePage';

const Articulo = () => {
    const content = {
        intro: "Visibiliza tu investigación en la comunidad científica. Te ayudamos a adaptar tu tesis o investigación al formato de artículo científico (paper) para su publicación en revistas indexadas de alto impacto.",
        features: [
            "Adaptación de tesis a formato IMRyD (Introducción, Métodos, Resultados y Discusión).",
            "Selección de revistas objetivo (Scopus, Web of Science, Latindex).",
            "Redacción y traducción del resumen (Abstract).",
            "Gestión de referencias bibliográficas con Mendeley o Zotero.",
            "Acompañamiento en el proceso de revisión por pares (peer review).",
            "Respuesta a observaciones de los revisores."
        ]
    };

    return <ServicePage title="Artículo Científico" content={content} />;
};

export default Articulo;
