import {
    deduplicateArticles
} from "../src/utils/deduplicate";

describe("Deduplication", () => {

    test(
        "should remove duplicate articles",
        () => {

            const articles = [
                {
                    title: "A",
                    url: "http://example.com",
                    source: "Test",
                    category: "technology"
                },
                {
                    title: "B",
                    url: "https://www.example.com/",
                    source: "Test",
                    category: "business"
                },
                {
                    title: "C",
                    url: "https://another.com",
                    source: "Test",
                    category: "science"
                }
            ];

            const result =
                deduplicateArticles(
                    articles
                );

            expect(result.length)
                .toBe(2);

            expect(result[0].title)
                .toBe("A");

            expect(result[1].title)
                .toBe("C");
        }
    );

});