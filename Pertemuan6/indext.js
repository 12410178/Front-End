// Array and object in javasscript
// cara deklarasi Array
//Cara 1 array Litral
let student = ["leticia","astrid","jhon","jane","jack"];
let jhon = ["jhon", 30, true,[30, 40]] // bisa beda tipe data
//Cara ke 2.kata kunci "New"
let employess = new Array ("jhon","bob","jane","jack");
console.log(student);
student[1] = "Edgar";
console.log(student[1]);
console.log(student);

console.log(student[student.length - 1]);
//didalam array ada array juga bisa 

//Array Method
let array = [1, 2, 3, "Hello", false, true];
//1. toString()
console.log(array.toString());
//2.join()
console.log(array.join(" "));
console.log(array.join("_"));
console.log(array.join("#"));
//3.pop() - mengapus element terakhir
array.pop();
console.log(array);
// 4. push()
array.push("Selamat pagi");
console.log(array);
//5. shift() - hapus elemen di pertama
array.shift();
console.log(array);
//6.unshift() - tambah elemen pertama
array.unshift("selamat pagi");
console.log(array);
//7.splice
array.splice(3, 0, 4, 5);
console.log(array);
//8.slice - potong
let numbers = array.slice(1, 5);
console.log(numbers);
//9.concat() - menggabbungkan array/concatination
let num1 = [1, 2, 3];
let num2 = [4, 5, 6];
let num3 = [7, 8, 9];
let combineNum = num1.concat(num2 , num3);
console.log(combineNum);

//object 
//cara deklarasi object 
let jhonObj ={
    fullName : "jhon doe",
    age: 30,
    isActive: true,
    grade: [90, 80, 100],
    address: {
        street: "Jl arnold momonutu",
        city: "Minahasa utara",
        province: "Sulawesi Utara"
    },
    sayhello: function (){
        console.log("Hello world");
    }
};
console.log(jhonObj);

//cara akses element objek
//cara 1. Dot notation
console.log(jhonObj.fullName);
jhonObj.sayhello();
console.log(jhonObj.address.street);
console.log(jhonObj.grade[1]);
//cara2. Bracket Notation
console.log(jhonObj["fullName"]);
console.log(jhonObj["Grade"]);// array index
console.log(jhonObj["address"]["street"]);// nested object
jhonObj["sayhello"](); //function

jhonObj.job = "programmer"; 
console.log(jhonObj);

delete jhonObj.isActive;
console.log(jhonObj);


