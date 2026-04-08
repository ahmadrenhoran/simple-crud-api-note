import pg from 'pg';
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from '../generated/prisma/client.ts';
import dotenv from 'dotenv';

// Muat variabel lingkungan
dotenv.config();

const connectionString = process.env.DATABASE_URL;

// 1. Buat instance Pool dari library 'pg' terlebih dahulu
export const pool = new pg.Pool({
  connectionString: connectionString,
});


const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({ adapter });

export { prisma };

export const connectDB = async () => {
  try {
    await prisma.$connect();
    console.log("✅ Database Terhubung menggunakan pg Pool Adapter!");
  } catch (e) {
    console.error("❌ Gagal Konek:", e.message);
  }
};