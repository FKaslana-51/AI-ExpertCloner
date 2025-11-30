# AI Expert Cloner 

Aplikasi AI untuk menyerap dan mereplikasi pengetahuan serta pola pikir seorang expert ke dalam bentuk digital interaktif menggunakan OpenRouter LLM.

##  Fitur Utama

- **Manajemen Expert**: Tambahkan expert dengan knowledge base dan pola pikir mereka
- **Chat Interface**: Berinteraksi dengan AI yang mereplikasi cara berpikir expert
- **Multi-Expert System**: Pilih dari berbagai expert yang tersedia
- **Riwayat Percakapan**: Simpan dan lanjutkan pembelajaran dari percakapan sebelumnya
- **Suggested Questions**: Pertanyaan pembuka untuk memudahkan memulai diskusi

##  Cara Menjalankan di Local

### Prerequisites

- Node.js (v18 atau lebih baru)
- npm atau yarn atau pnpm

### Instalasi

1. **Clone atau download project ini**

2. **Install dependencies**
   ```bash
   npm install
   # atau
   yarn install
   # atau
   pnpm install
   ```

3. **Setup API Key**
   
   a. Copy file `.env.example` menjadi `.env`:
   ```bash
   cp .env.example .env
   ```
   
   b. Dapatkan API key dari [OpenRouter](https://openrouter.ai/keys)
   
   c. Buka file `.env` dan isi dengan API key Anda:
   ```
   VITE_OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxx
   ```
   
   **PENTING**: 
   - Pastikan file `.env` sudah dibuat di root project
   - Jangan gunakan spasi sebelum atau sesudah `=`
   - Jangan gunakan tanda kutip di sekitar API key
   - API key harus dimulai dengan `sk-or-v1-`

4. **Jalankan development server**
   ```bash
   npm run dev
   # atau
   yarn dev
   # atau
   pnpm dev
   ```
   
   **Jika dapat error "Cannot read properties of undefined":**
   - Pastikan file `.env` ada di root project
   - Pastikan API key sudah diisi dengan benar
   - **RESTART dev server** setelah mengubah file `.env`

5. **Buka browser**
   
   Aplikasi akan otomatis membuka di `http://localhost:3000`

##  Build untuk Production

```bash
npm run build
# atau
yarn build
# atau
pnpm build
```

File hasil build akan ada di folder `dist/`

##  Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS v4 + shadcn/ui
- **Build Tool**: Vite
- **AI**: OpenRouter API (GPT-3.5 Turbo)
- **Storage**: LocalStorage untuk riwayat percakapan

##  Cara Menggunakan

### 1. Tambah Expert Baru

- Isi nama expert (contoh: Prof. Dr. Budi Santoso)
- Isi bidang keahlian (contoh: Matematika Terapan)
- Tulis deskripsi singkat expert
- **Penting**: Jelaskan knowledge base & pola pikir expert secara detail
  - Gaya mengajar
  - Pendekatan pembelajaran
  - Filosofi pengajaran
  - Contoh-contoh yang sering digunakan
- Tambahkan suggested questions (opsional tapi sangat membantu)

### 2. Chat dengan Expert

- Pilih expert dari daftar
- Klik suggested question atau ketik pertanyaan sendiri
- AI akan menjawab dengan gaya dan pola pikir expert tersebut

### 3. Kelola Riwayat Percakapan

- Klik tombol "Riwayat" untuk melihat percakapan sebelumnya
- Klik percakapan untuk melanjutkan
- Klik tombol "Percakapan Baru" untuk memulai sesi baru

##  Catatan Penting

- API Key OpenRouter disimpan di environment variable (`.env`)
- **JANGAN** commit file `.env` ke Git
- Pastikan Anda memiliki saldo di akun OpenRouter
- Biaya per request tergantung model yang digunakan (saat ini: GPT-3.5 Turbo)

##  Keamanan

- File `.env` sudah ada di `.gitignore`
- API key tidak akan ter-commit ke repository
- Untuk production, pertimbangkan menggunakan backend proxy untuk menyimpan API key

##  License

MIT

##  Kontribusi

Silakan buat issue atau pull request jika menemukan bug atau ingin menambah fitur!


**Happy Learning! 🎓**