import type { APIRoute } from "astro";
import { getArticles } from "../../services/getArticles";
import type { Article } from "../../types";

const cache: { data: Article | Object, timestamp: number } = { data: {}, timestamp: 0 };
const CACHE_DURATION = parseInt(import.meta.env.CACHE_TIME);

export const GET: APIRoute = async () => {
    const now = Date.now();

    if (cache.data && (now - cache.timestamp) < CACHE_DURATION) {
        return new Response(
            JSON.stringify(cache.data)
        );
    }

    const article = await getArticles()
    cache.data = article;
    cache.timestamp = now;
    return new Response(
        JSON.stringify({
            article
        })
    );
};