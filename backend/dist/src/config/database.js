import mongoose from "mongoose";
export async function connectDatabase() {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
        throw new Error("MONGO_URI não configurada!");
    }
    try {
        await mongoose.connect(mongoUri);
        console.log("🍃 MongoDB conectado.");
    }
    catch (error) {
        console.log("❌ Falha ao conectar ao MongoDB", error);
        process.exit(1);
    }
}
