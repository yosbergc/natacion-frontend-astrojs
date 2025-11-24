import type { Article, ArticleResponse } from "../types";

export async function getArticles() {
    const respuesta: Article[] = [];

    try {
    const solicitud = await fetch(`${import.meta.env.DOMINIO}/articles?populate=cover`, {
    headers: {
        Authorization: `Bearer ${import.meta.env.API_KEY}`,
        },
    })
    const data = await solicitud.json()
    if (data?.data && data.data.length > 0) {
        data.data.forEach((article: ArticleResponse) => {
        respuesta.push({
            id: article.id,
            slug: article.slug,
            title: article.title,
            date: article.updatedAt,
            image: article.cover.url
            });
        });
    return respuesta;
}
} catch (error) {
    console.error("Error fetching articles:", error);
}
}