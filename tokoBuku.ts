// 1. Daftar buku berdasarkan kategori

const books = [
    { id: 1, judul: 'TS Dasar', kategori: 'Pemrograman', harga: 150_000, stok: 10 },
    { id: 2, judul: 'NestJS Lanjutan', kategori: 'Web', harga: 200_000, stok: 5 },
    { id: 3, judul: 'Data Structures', kategori: 'Ilmu Komputer', harga: 180_000, stok: 8 },
];

function byCategory(category: string) {
    return books.filter(book => book.kategori === category);
}

console.log("\n--- Daftar Buku Berdasarkan Kategori ---");
console.log(byCategory("Web"));
// Output: Akan menampilkan array yang berisi buku-buku dengan kategori "Web"

// 2. Total nilai gudang

const totalValue = books.map(book => book.stok * book.harga);
const totalwarehouseValue = totalValue.reduce((accumulator, currentvalue) => accumulator + currentvalue, 0);

console.log("\n--- Total Nilai Gudang ---")
console.log(`Total nilai gudang adalah Rp${totalwarehouseValue}`);
// Output: Akan menampilkan total nilai dari seluruh buku di gudang

// 3. Tambahkan stok untuk penjualan terbesar

// Menggunakan sort() untuk menemukan buku dengan stok terbesar
const sortedBooks = [...books].sort((a, b) => b.stok - a.stok);
const bestSeller = sortedBooks[0];

// Menggunakan find()
console.log("\n--- Update Stok Buku Terlaris ---")
if (bestSeller) {
    bestSeller.stok += 10;
    console.log("Stok buku dengan penjualan terbesar berhasil ditambahkan.");
    console.log(bestSeller);
} else {
    console.log("Tidak ada buku yang ditemukan.")
}

// 4. Konversi ke format ringkas
const shortFormat = books.map(book => {
    return `Judul - Rp${book.harga} (Stok: ${book.stok})`;
});

console.log("\n--- Konversi ke Format Ringkas ---")
console.log(shortFormat.join('\n'));
// Output: Akan menampilkan array string dengan format ringkas

// 5. Manampilkan semua judul buku
console.log("\n--- Daftar Judul Buku: ---");
books.forEach(book => {
    console.log(`- ${book.judul}`);
});
// Output: Akan menampilkan daftar judul buku yang ada