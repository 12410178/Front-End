//Bagian 2 – Fetch
// function ambilDataUser() {
//   return fetch("https://jsonplaceholder.typicode.com/users")
//     .then((response) => response.json())
//     .then((users) => {
//       users.forEach(({ username, email }) => {
//         console.log(`Username: ${username}, Email: ${email}`);
//       });
//     })
//     .catch((error) => console.error("Error:", error));
// }

// export default ambilDataUser;


//Bagian 3 – Async Await
async function ambilDataUser() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();

    users.forEach(({ name }) => {
      console.log(`Nama Lengkap: ${name}`);
    });
  } catch (error) {
    console.error("Terjadi kesalahan:", error);
  }
}

export default ambilDataUser;

// Pertanyaan 3
//1.Apa perbedaan pendekatan Promise chaining dengan async/await?

// Jawaban 
// kalau then/catch lebih ribet untuk digunakan karena harus buat rantai .then
// then/catch lebih cocok kalau stepnya sedikit
// sedangkan kalau async/await lebih rapi dan mudah di baca tidak seperti pakai kode biasa.
// tapi kalau banyak atau berantai  simplenya gubakan async/await.
