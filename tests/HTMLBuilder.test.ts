import { HTMLBuilder } from "../src/builders/HTMLBuilder";

describe("HTML Builder", () => {

    test(
        "should build HTML document correctly",
        () => {

            const builder =
                new HTMLBuilder();

            builder.addHeader(
                "Daily News Digest"
            );

            builder.addSection(
                "Technology",
                [
                    {
                        title: "Article 1",
                        url: "https://example.com",
                        source: "Test",
                        category: "technology"
                    }
                ]
            );

            builder.addFooter();

            const html =
                builder.build();

            expect(html)
                .toContain("<h1>");

            expect(html)
                .toContain("<h2>");

            expect(html)
                .toContain("<ul>");

            expect(html)
                .toContain("<li>");
        }
    );

});