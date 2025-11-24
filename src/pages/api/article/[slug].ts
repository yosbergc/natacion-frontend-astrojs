import type { APIRoute } from "astro";
export const prerender = false;
import { getSingleArticle } from '../../../services/getSingleArticle';

const cache: { data: Object, timestamp: number } = { data: {}, timestamp: 0 };
const CACHE_DURATION = parseInt(import.meta.env.CACHE_TIME);

export const GET: APIRoute = async ({ params }) => {
    const now = Date.now();
    const { slug } = params;

    if (cache.data && (now - cache.timestamp) < CACHE_DURATION) {
        return new Response(
            JSON.stringify({
                data: cache.data.data
            })
        );
    }

    const article = await getSingleArticle(slug as string)
    cache.data = article;
    cache.timestamp = now;

    return new Response(
        JSON.stringify({
            data: article.data
        })
    );
};