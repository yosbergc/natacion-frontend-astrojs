import type { APIRoute } from "astro";
export const prerender = false;
import { obtenerCompetencia } from "../../../services/obtenerCompetencia";
const cache: { data: Object, timestamp: number } = { data: {}, timestamp: 0 };
const CACHE_DURATION = parseInt(import.meta.env.CACHE_TIME);

export const GET: APIRoute = async ({ params }) => {
    const now = Date.now();
    const { competenciaId } = params;

    if (cache.data && (now - cache.timestamp) < CACHE_DURATION) {
        return new Response(
            JSON.stringify(cache.data)
        );
    }

    const article = await obtenerCompetencia(competenciaId as string)
    cache.data = article;
    cache.timestamp = now;
    return new Response(
        JSON.stringify({
            article
        })
    );
};