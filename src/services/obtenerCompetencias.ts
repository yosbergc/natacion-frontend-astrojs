export async function obtenerCompetencias() {
    try {
        const solicitud = await fetch(`${import.meta.env.DOMINIO}/competencias`, {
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