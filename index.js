import express from "express";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js" ;

dotenv.config();

const app = express();
app.use(express.json());

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

async function testSupabaseConnection() {
    try {
        const { data, error } = await supabase.auth.getUser();  

        if (error && !error.message.includes("Auth session missing")) {
            console.error("Gagal Terhubung Supabase:", error.message);
            return false;
        }
        console.log("Berhasil Terhubung Supabase (tanpa tabel )");
        return true;    
    } catch (err) {
        console.error("terjadi salah koneksi:", err.message);
        return false;
    }  
}  

app.get("/", (req, res) => {
    res.send("Server express.js Berjalan, Saya Tiara Indah Rahmawati");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
    console.log(`Server berjalan pada http://localhost:${PORT}`);
    await testSupabaseConnection();
});