// Array Exercise
//Aray awal
let people = ["Gray","Mary","Devon","James"];
console.log("aray awal:", people);
//1.for-loop
for(let i = 0; i < people.length; i++){
    console.log("for loop:",people[i]);
};
//2.forEach()
people.forEach(function(person){
    console.log("forEach:", person);
});
//3.Remove Grey - Hapus elemen pertama 
people.shift();
console.log(people);
//4.Remove james - Hapus element terakhir
people.pop();
console.log(people);
//5.add Matt
people.unshift("Matt");
console.log(people);
//6.Add your Name to the end of the array
people.push("Leticia");
console.log(people);
//7.Using a for-loop, iterate through this array and after console.log-ing "Mary", exit from the loop
for(let i = 0; i < people.length; i++){
    console.log("Loop:", people[i]);
    if (people[i] === "Mary") break;
}
//8.Write the command to make a copy of the array using slice. The copy should NOT include "Mary" or "Matt".
let newPeople = people.slice(2);
console.log(newPeople);
//9.Splice
people.splice(2, 1, "Elizabeth", "Artie");
console.log(people);
//10.Contact with "Bob"
let withBob = people.concat("Bob");
console.log(withBob);


//Oject Exercise
let programming = {
    languages: ["JavaScript", "Python", "Ruby"],
    isChallenging: true,
    isRewarding: true,
    difficulty: 8,
    jokes: "http://stackoverflow.com/questions/234075/what-is-your-best-programmer-joke"
};

console.log("Object awal:");
console.log(programming);

//1.add the language "Go"
programming.languages.push("Go");
console.log(programming.languages);
//2. change the difficulty to the value of 7.
programming["difficulty"] = 7;
console.log(programming.difficulty);
//3.Delete
delete programming.jokes;
console.log(programming);
//4.isFun
programming.isFun = true;
console.log(programming);
//5.Map Languanges
let updatedLanguanges = programming.languages.map((lang, index) => {
    return index + " - " + lang;
});
console.log(updatedLanguanges);
//6.Dot Notation
console.log(programming.languages[0]);
console.log(programming["isRewarding"]);
//7.Bracket Notation
console.log(programming["languages"][1]);
console.log(programming["isChallenging"]);

programming.job = "programmer";
console.log(programming);

delete programming.isRewarding;
console.log(programming);




