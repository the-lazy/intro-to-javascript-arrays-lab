// ex. 1 

const foods = []

console.log('Exercise 1 result:', foods)

// ex. 2

foods.unshift('pizza','cheeseburger')

console.log("Exercise 2 result:",foods)

// ex. 3

foods.unshift("taco")

console.log("Exercise 3 result:",foods)

// ex. 4

const favFood = []

favFood.unshift(foods[1])

console.log("Exercise 4 result:",favFood)

// ex. 5

foods.splice(2,0,'tofu')

console.log('Exercise 5 result:', foods)

// ex. 6

foods.splice(1,1,'sushi','cupcake')

console.log('Exercise 6 result:', foods)

// ex. 7 

const yummy =foods.slice(1,3)

console.log('Exercise 7 result:', yummy)

// ex. 8
const sayIdx = foods.indexOf('tofu')

console.log('Exercise 8 result:', sayIdx)

// ex. 9

const allFoods = foods.join('->')

console.log('Exercise 9 result:', allFoods)

// ex. 10

const hasSoup =foods.includes('soup')

console.log('Exercise 10 result:', hasSoup)

// ex. 11

const nums = [100, 5, 23, 15, 21 ,72 ,9 ,45 ,66, 7, 81 ,90]

const odds = []

for (i=0; i<12; i++) {
    if (nums[i]%2 === 1) {
        odds.push(nums[i])
    }

}
console.log('Exercise 11 result:', odds)

// ex. 12

const fizz =[]
const buzz =[]
const fizzbuzz =[]
for (i=0; i<12; i++) {
    if (nums[i]%5===0 && nums[i]%3===0) {
        fizz.push(nums[i])
        buzz.push(nums[i])
        fizzbuzz.push(nums[i])
    }
    else if (nums[i]%5===0) {
        buzz.push(nums[i])
    }
    else if (nums[i]%3===0) {
        fizz.push(nums[i])
    }
}

console.log('Exercise 12 results:')
console.log(' fizz:', fizz)
console.log(' buzz:', buzz)
console.log(' fizzbuzz:', fizzbuzz)

// ex. 13

const numArrays = [
    [100, 5, 23],
    [15, 21, 72, 9],
    [45, 66],
    [7, 81, 90]
]

const  numList = []

numList.push(numArrays[numArrays.length -1])

console.log('Exercise 13 result:', numList)

// ex. 14

let num = 0
let num1 = []
num1 = numArrays[2] 
num = num1[1]
console.log('Exercise 14 result:',num)

// ex. 15
let total =0
 for(i=0; i<4; i++) {
    for (j=0; j<4; j++) {
        num1 = numArrays[i]
        if (typeof num1[j] ==="number") {
        num = num1[j]
        total = total + num}
    }
 }
 
 console.log("Exercise 15 result:", total)