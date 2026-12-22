import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
    PORT: z.coerce.number().int().positive().default(5000),
    MONGO_URI: z.string().min(1, "MONGO_URI is required"),
    ACCESS_KEY: z.string().min(32, "ACCESS_KEY must be at least 32 characters"),
    REFRESH_KEY: z.string().min(32, "REFRESH_KEY must be at least 32 characters")
});

const env = envSchema.parse(process.env);

export default env;