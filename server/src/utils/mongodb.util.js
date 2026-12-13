const { MongoClient } = require("mongodb");

class MongoDB {
    static connect = async (uri) => {
        if (this.client) return this.client;
        if (!this.connectPromise) {
            this.connectPromise = MongoClient.connect(uri, {
                serverSelectionTimeoutMS: 5000,
                connectTimeoutMS: 5000,
            })
                .then((client) => {
                    this.client = client;
                    return client;
                })
                .catch((error) => {
                    this.connectPromise = null;
                    throw error;
                });
        }
        return this.connectPromise;
    };
}

module.exports = MongoDB;