import "dotenv/config";
import bcrypt from "bcryptjs";
import { connectDatabase } from "../config/database.js";
import { User } from "../models/user.model.js";

async function seedAdmin() {
    try {
        await connectDatabase();

        const email = "admin@sentinelops.local";

        const existingAdmin = await User.findOne({ email });

        if (existingAdmin) {
            console.log("⚠️ Administrador já existe.");
            process.exit(0);
        }

        const password = await bcrypt.hash(
            "SentinelOps123",
            12
        );

        await User.create({
            name: "Administrador SentinelOps",
            email,
            password,
            role: "ADMIN",
            active: true
        });

        console.log("✅ Administrador criado com sucesso.");

        process.exit(0);
    } catch (error) {
        console.error("❌ Erro ao criar administrador:", error);
        process.exit(1);
    }
}

seedAdmin();