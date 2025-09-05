//JavaScript

sumNumbers(1,2)

multiply(1,2)

let num = 67
num = 78
num = 24

const num2 = 67
num2 = 23

if (num2 > 50) {
    let num5 = 67
    // ****
    // ****
}

// Числовой тип - 76 76.765
// Строковый тип - "Привет" 'Привет' `Привет`
// Логичекий тип True False


let name = "Имя"

`
${num}
Привет
2
`

// null - пустое значение (None)
// undefined - переменная не определена

let bio
console.log(bio) // undefined

// Object - объектный тип

let student = {
    age: 25,
    "age num": 54,
    name: "Андрей",
    isStudent: true,
    marks: {
        math: 5,
        nio: 4,
    }
}

console.log(student.marks)
console.log(student["age num"])
student.age = 32
student.university = "Университет"

console.log(typeof 67)      //number
console.log(typeof '67')    //string
console.log(typeof true)    //boolean
console.log(typeof undefined)//undefined
console.log(typeof null)     //Object

// Объявление функции в JS
function sumNumbers(num1, num2) {
    let sum = num1 + num2
    return sum
}

// Объявление функции через переменную
const multiply = function(num1, num2) {
    let mull = num1 * num2
    return mull
}

// Создание стрелочной функции
const multiply2 = (num, num1, num2) => {
    let mull = num * num1 * num2
    return mull
}

const scale = x => x * x

scale(5) // 25

const hi = () => { console.log("Hi") }

hi()

let phone = "+79625469898"

if (typeof phone === String) {
    // ***
} else {
    // ***
}

let num6 = 65
let num7 = "65"
console.log(Number(num6) + Number(num7)) // 130

// == Сравнивает значения без учета типа данных
// 65 == "65" - true

// === Сравнивает значения с учетом типа данных
// 65 === "65" - false

// !=   !==

































































