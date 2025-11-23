// Q1
let arr1=[10,20,30]
let arr2=[40,50]
let combined=[...arr1, ...arr2]
console.log(combined)

//Q2    
let person={ name:"Naga Lakshmi",age:23 }
let extra={ city: "Meenavilluru"}
let profile = {...person, ...extra}
console.log(profile)

//Q3
function sumAll(...num){
    let total=0
    for (let i of num) {
        total +=i
    }
    return total
}
console.log(sumAll(1, 2, 3, 4))

//Q4
let numbers = [10, 20, 30, 40, 50]
let [a, ...remaining] = numbers
console.log(a)
console.log(remaining)

//Q5
let user={
    name:"Naga Lakshmi",
    address:{
        city: "Meenavilluru",
        pin: 534134,    
        geo:{ 
            lat: 11.22, 
            lng: 77.33
        }
    }
};

let { 
    address: { 
        city, 
        geo: {lat, lng}
    } 
} = user;

console.log(city)
console.log(lat)
console.log(lng)

//Q6
function multiply(a, b) {
    return a * b;
}

const multiply = (a, b) => a * b;
console.log(multiply(5, 6));

//Q7 

let emp = {
    name: "Prakash",
    details: {
        department: "IT",
        profile: { role: "Developer" }
    }
};

let role = emp?.details?.profile?.role

console.log(role)