// Tugas
// buatlah program untuk menghitung BMI dengan menggunakan IIFE & Calllback function 
//(with parameter & return value). Bisa dilihat di mini exercise sebelumnya

// ini jika menggunakan IIFE
let bmi = (function(berat, tinggi){
    return berat / (tinggi * tinggi)
})(53, 1.50)

console.log("bmi anda adalah : " + bmi)
console.log(bmi >= 25 ? "Kelebihan berat badan" : "Berat badan anda normal")

//ini jika menggunakan Callback function
function hitungbmi(berat, tinggi , callback){
    let bmi = berat / (tinggi * tinggi)
    return callback(bmi)
}

function hasilbmi(bmi){
    return bmi >= 25 ? "Kelebihan berat badan" : "Berat badan anda normal"
}

let bmi1 = 53 / (1.50 * 1.50)
let output = hitungbmi (53, 1.50, hasilbmi)
console.log("Bmi anda adalah:" + bmi1)
console.log(output)




