import fs from "fs";
import path from "path";

interface Config {
    apiKey: string;
    categories: string[];
    outputFile: string;
}

export class ConfigService {

    private static instance: ConfigService;
    private config: Config;

    private constructor() {

        const configPath = path.join(process.cwd(), "config.json");

        const configData = fs.readFileSync(configPath, "utf-8");

        this.config = JSON.parse(configData);
    }

    public static getInstance(): ConfigService {

        if (!ConfigService.instance) {
            ConfigService.instance = new ConfigService();
        }

        return ConfigService.instance;
    }

    public getApiKey(): string {
        return this.config.apiKey;
    }

    public getCategories(): string[] {
        return this.config.categories;
    }

    public getOutputFile(): string {
        return this.config.outputFile;
    }
}