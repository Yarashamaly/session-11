
let person = {
    name: "Ali",
    age: 50,
    gender: "Male"
}

// let name = person.name,
//     age = person.age;
let { name: username, age } = person

console.log(person)
console.log(username)
console.log(age)



export let students = ["Ali", "Khaled", "Othman"]

let [leader, , member] = students;

console.log(leader)
console.log(member)

///////////////////////////////
export function sum(a, b, ...c) {
    console.log(c)
    return a + b
}

console.log(sum(5, 8, 3, 4, 5, 8))


//////////////////////////////

var x = 5
export default x;