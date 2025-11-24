export async function getSingleArticle(slug: string) {
    return fetch(`${import.meta.env.DOMINIO}/articles?filters[slug][$eq]=${slug}&populate=*`, {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${import.meta.env.API_KEY}`
        }}
        ).then(res => res.json())
        .then(data => data);
}
