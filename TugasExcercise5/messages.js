import helloWorld from "./helloWorld.js";

async function messages() {
  let msg = await helloWorld();
  console.log(msg);
}

messages();

// Pertanyaan 
//1.Mengapa kita perlu menambahkan await di dalam messages?
//2.Apa yang terjadi jika await dihapus?
//3.Mengapa kita perlu menggunakan export dan import di sini?

// Jawaban
//1.karena kalau helloWorl() itu untuk balikan promise,bukan langsung texs saja.
//   jadi kalau pakai await,kita bisa suruh kode tunggu sampai promise sampai selesai
//   baru hasil dari helloworld bisa di simpan ke message.

//2.kalau di hapus awaitnya isi dari message bukan lagi string tapi masih promise
//  jadi pas kita console yang keluar bukan hello world tetapi lain.

//3.perlu,karena export dipakai supaya fungsi dari satu file bisa di panggil di file lain juga
//  dan di file lain kita bisa import bisa pakai fungsi tersebut karena kalau tidak
//  filenya jalan masing2 saja,nggak bisa saling tukar fungsinya

