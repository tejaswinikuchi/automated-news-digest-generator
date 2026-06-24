import fs from "fs";
import path from "path";

import { ConfigService } from "./services/ConfigService";
import {
    NewsApiClient,
    Article
} from "./services/NewsApiClient";

import {
    deduplicateArticles
} from "./utils/deduplicate";

import {
    HTMLBuilder
} from "./builders/HTMLBuilder";

async function main() {

    const config =
        ConfigService.getInstance();

    const apiClient =
        new NewsApiClient();

    const categoryMap:
        Record<string, Article[]> = {};

    let allArticles: Article[] = [];

    for (
        const category
        of config.getCategories()
    ) {

        console.log(
            `Fetching ${category} news...`
        );

        const articles =
            await apiClient
                .fetchNewsForCategory(
                    category
                );

        categoryMap[category] =
            articles;

        allArticles.push(
            ...articles
        );
    }

    console.log(
        `Total articles fetched: ${allArticles.length}`
    );

    const uniqueArticles =
        deduplicateArticles(
            allArticles
        );

    console.log(
        `Unique articles: ${uniqueArticles.length}`
    );

    const builder =
        new HTMLBuilder();

    builder.addHeader(
        "Daily News Digest"
    );

    for (
        const category
        of config.getCategories()
    ) {

        builder.addSection(
            category,
            categoryMap[category] || []
        );
    }

    builder.addFooter();

    const html =
        builder.build();

    const outputPath =
        path.join(
            process.cwd(),
            config.getOutputFile()
        );

    fs.mkdirSync(
        path.dirname(outputPath),
        { recursive: true }
    );

    fs.writeFileSync(
        outputPath,
        html,
        "utf-8"
    );

    console.log(
        `Digest saved to ${outputPath}`
    );
}

main();