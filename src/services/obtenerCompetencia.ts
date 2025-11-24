export async function obtenerCompetencia(documentId: string) {
    try {
        const solicitud = await fetch(`${import.meta.env.DOMINIO}/competencias?filters[documentId][$eq]=${documentId}&populate=*`, {
        headers: {
            Authorization: `Bearer ${import.meta.env.API_KEY}`,
            }
        })
        const data = await solicitud.json()
        return data;
    } catch (error) {
        console.error("Error al obtener las competencias:", error);
    }
}