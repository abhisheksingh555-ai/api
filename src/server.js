import app from "./app.js";
import connectdb from "./config/database.js";
import env from "./config/env.js";

async function startServer() {
    try {
        await connectdb();
        app.listen(env.PORT, () => {
            console.log(`Server is running on port ${env.PORT}`);
        });

    } catch (err) {
        console.error("Failed to start server:", err.message);
        process.exit(1);
    }
}

startServer();