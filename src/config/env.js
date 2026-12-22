import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
    PORT: z.coerce.number().default(5000),
    MONGO_URI: z.string().min(1, "MONGO_URI is required"),
});

const env = envSchema.parse(process.env);

export default env;