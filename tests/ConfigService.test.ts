import { ConfigService } from "../src/services/ConfigService";

describe("ConfigService Singleton", () => {

    test("should always return the same instance", () => {

        const instance1 = ConfigService.getInstance();
        const instance2 = ConfigService.getInstance();

        expect(instance1).toBe(instance2);

    });

});