const { MongoMemoryServer } = require("mongodb-memory-server");

(async () => {
    const mongod = await MongoMemoryServer.create();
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
