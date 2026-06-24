import { Article } from "../services/NewsApiClient";

export function normalizeUrl(
    url: string
): string {

    return url
        .toLowerCase()
        .replace(/^https?:\/\//, "")
        .replace(/^www\./, "")
        .replace(/\/$/, "");
}

export function deduplicateArticles(
    articles: Article[]
): Article[] {

    const seenUrls = new Set<string>();

    const uniqueArticles: Article[] = [];

    for (const article of articles) {

        const normalizedUrl =
            normalizeUrl(article.url);

        if (!seenUrls.has(normalizedUrl)) {

            seenUrls.add(normalizedUrl);

            uniqueArticles.push(article);
        }
    }

    return uniqueArticles;
}