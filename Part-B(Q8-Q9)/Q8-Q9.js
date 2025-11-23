// Q8
let nums = [10, 3, 7, 20, 13, 2]
let squares = nums.map(num => num*num)
console.log("Squares:", squares)

let primes = nums.filter(num => {
    if (num < 2) return false
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false
    }
    return true
});
console.log("Prime numbers:", primes)

let sum = nums.reduce((total, num) => total + num, 0)
console.log("Sum:", sum)

let descending = nums.sort((a, b) => b - a)
console.log("Descending order:", descending)
console.log("")

// Q9

function displayCar() {
    console.log("This is a Car - Four-wheeled vehicle, suitable for 4-5 people")
}

function displayTruck() {
    console.log("This is a Truck - Used for transporting goods, larger size")
}

function displayBike() {
    console.log("This is a Bike - Two-wheeled vehicle, fuel efficient")
}

function vehicleInfo(vehicleCategory, callbackFn) {
    console.log(`Vehicle Category: ${vehicleCategory}`)
    callbackFn()
}

vehicleInfo("Car", displayCar)
vehicleInfo("Truck", displayTruck)
vehicleInfo("Bike", displayBike)