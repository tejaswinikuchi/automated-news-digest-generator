import { NewsApiClient } from "../src/services/NewsApiClient";

jest.mock("../src/services/NewsApiClient");

describe("Main Application", () => {

    test(
        "should return mocked news articles",
        async () => {

            const mockArticles = [
                {
                    title: "Mock Article",
                    url: "https://example.com",
                    source: "Mock Source",
                    category: "technology"
                }
            ];

            (
                NewsApiClient.prototype
                    .fetchNewsForCategory as jest.Mock
            ).mockResolvedValue(
                mockArticles
            );

            const client =
                new NewsApiClient();

            const result =
                await client
                    .fetchNewsForCategory(
                        "technology"
                    );

            expect(result)
                .toHaveLength(1);

            expect(
                result[0].title
            ).toBe(
                "Mock Article"
            );
        }
    );

});