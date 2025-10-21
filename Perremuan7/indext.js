// // Java script conditional & Loop
 
// //1. JavaScript conditional
// let suhu = 30;
// if (suhu >= 38){
//     console.log("Suhu di luar panas");
// } else{
//     console.log("Suhu di luar normal");
// }
// console.log("Selesai");

// // if -else if - else
// // jika umur 0 - 5 tampilkan balita
// //jika umur 6 - 11 tamapilkan anak anak 
// //jika umur 12 - 17 tampilkan remaja
// // jika umur 18 - 23 tampilkan anak muda
// // jika umur 24 - 40 tampilkan dewasa
// //jika umur 42 ke atas tampilkan orang tua

// let umur = 2;
// if (umur  >= 0 && umur <= 5){
//     console.log("umur termasuk kategori balita");
// } else if (umur >= 6 && umur <= 11){
//     console.log("umur termasuk kategori anak-anak");
// } else if (umur >= 12 && umur <= 17){
//     console.log("umur termasuk kategori remaja"); 
// } else if ( umur >= 18 && umur <= 23){
//     console.log("umur termasuk kategori anak muda");
// } else if ( umur >= 24 && umur <= 40){
//     console.log("umur termasuk kategori dewasa");
// } else if ( umur >= 41){
//     console.log("umur termasuk kategoriorang tua");
// } else {
//     console.log("tidak dalam range")
// }

// // switch - case
// let hari = 5;
// switch(umur){
//     case 0:
//         console.log("Hari minggu");
//         break;
//     case 1:
//         console.log("Hari senin");
//         break
//      case 2:
//         console.log("Hari selasa");
//         break;
//      case 3:
//         console.log("Hari rabu");
//         break;
//      case 4:
//         console.log("Hari kamis");
//         break;
//      case 5:
//         console.log("Hari jumat");
//         break;
//      case 6:
//         console.log("Hari sabtu");
//         break;

// }

//2. JavaScript perulangan(loop)
//1. for loop
for (let i = 0; i<10; i++){
    console.log(i);
}

//2.while loop
// let i = 1;
// while (i <= 10){
//     console.log (i);
//     i++;
// }

//3. do-while loop
//4.array built-in method
let numbers = [1, 2, 3, 4, 5];
console.log(numbers);//tampilkan sekaligus
// menampilkan isi array satu per satu
for(let i = 0; i > numbers.length; i++){
    console.log(numbers[i]);
}

//1. forEach()
numbers.forEach(function(value){
    console.log(value);
});

//2.map() // bisa return
numbers.map(function(value){
    console.log(value);
});

let output = numbers.map(function(value){
    return value + 2;
    console.log(output);
})
// filter()
let filter = numbers.filter(function(value){
    return value < 2;
    console.log(filter);
})

//4. find()
let find = numbers.find(function(value){
    return value < 2;
    console.log(find);
})
