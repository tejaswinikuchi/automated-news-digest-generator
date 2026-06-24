import axios from "axios";
import { ConfigService } from "./ConfigService";

export interface Article {
    title: string;
    url: string;
    source: string;
    category: string;
}

export class NewsApiClient {

    private readonly apiKey: string;

    constructor() {
        const config = ConfigService.getInstance();
        this.apiKey = config.getApiKey();
    }

    public async fetchNewsForCategory(
        category: string
    ): Promise<Article[]> {

        try {

            const response = await axios.get(
                "https://gnews.io/api/v4/top-headlines",
                {
                    params: {
                        category,
                        lang: "en",
                        max: 10,
                        apikey: this.apiKey
                    }
                }
            );

            const articles = response.data.articles || [];

            return articles.map((article: any) => ({
                title: article.title,
                url: article.url,
                source: article.source?.name || "Unknown",
                category
            }));

        } catch (error) {

            console.error(
                `Failed to fetch ${category} news`,
                error
            );

            return [];
        }
    }
}