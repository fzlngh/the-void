# The Void

Lokal: npm install && npm run dev  (http://localhost:3000)

Deploy ke Vercel:
1. Push folder ini ke GitHub.
2. Vercel > Add New > Project > pilih repo > Deploy.
3. (Opsional, untuk penghitung global) Tambahkan Upstash Redis dari Vercel Marketplace,
   hubungkan ke project, lalu Redeploy. Tanpa ini penghitung disembunyikan.

Privasi: teks pesan tidak pernah meninggalkan browser. Jika Redis aktif, alamat IP
disimpan maksimal 60 detik untuk pembatasan penghitung. Vercel punya log akses sendiri.
