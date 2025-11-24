export interface Article {
    id: number;
    slug: string;
    title: string;
    date: string;
    image: string;
}

export interface ArticleResponse {
    id: number;
    slug: string;
    title: string;
    updatedAt: string;
    cover: {
        url: string;
    };
}