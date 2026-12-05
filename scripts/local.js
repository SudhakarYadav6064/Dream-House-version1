const { MongoMemoryServer } = require("mongodb-memory-server");

// MongoDB only publishes 7.0.3 or newer for Debian 12, which is what Render runs.
const MONGO_VERSION = process.env.MONGOMS_VERSION || "7.0.14";

(async () => {
    const mongod = await MongoMemoryServer.create({ binary: { version: MONGO_VERSION } });
    process.env.MONGO_URI = mongod.getUri();
    await require("./seed").seed();
    const server = await require("../index").start();
    const shutdown = async () => {
        server.close();
        await mongod.stop();
        process.exit(0);
    };
    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
})().catch((err) => {
    console.error(err);
    process.exit(1);
});
