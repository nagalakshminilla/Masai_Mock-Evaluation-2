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