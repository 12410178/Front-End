import ambilDataUser from "./ambilDataUser.js";

ambilDataUser();


// Pertanyaan 2
//1.Mengapa kita butuh .json() setelah fetch()?
//2.Jika API gagal merespons, bagaimana cara menambahkan error handling?

// Jawaban.
//1.karena kalau kita pakai fetch itu cuma bisa balikan response mentah,bukan langsung data.
//  jadi kalau pakai .json biar supaya response itu di ubah jadi object javaScript yang bisa kita pakai.

//2.kalau masih gagal respon kita bisa kasih error handling,entah kita pakai .catch(kalau chaining then) atau
//  try...catch kalau pakai async/await. jadi kalau ada error,tidak buat program error total.
