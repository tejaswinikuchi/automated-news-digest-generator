import { Article } from "../services/NewsApiClient";

export class HTMLBuilder {

    private html: string[];

    constructor() {

        this.html = [];

        this.html.push(`
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Daily News Digest</title>
</head>
<body>
        `);
    }

    public addHeader(
        title: string
    ): void {

        this.html.push(
            `<h1>${title}</h1>`
        );
    }

    public addSection(
        category: string,
        articles: Article[]
    ): void {

        this.html.push(
            `<h2>${category}</h2>`
        );

        this.html.push("<ul>");

        for (const article of articles) {

            this.html.push(`
<li>
    <a href="${article.url}">
        ${article.title}
    </a>
</li>
            `);
        }

        this.html.push("</ul>");
    }

    public addFooter(): void {

        this.html.push(`
<hr>
<p>
Generated on:
${new Date().toLocaleString()}
</p>
        `);
    }

    public build(): string {

        this.html.push(`
</body>
</html>
        `);

        return this.html.join("\n");
    }
}