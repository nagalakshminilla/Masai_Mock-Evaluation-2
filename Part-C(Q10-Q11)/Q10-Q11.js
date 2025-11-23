//Q10
function counter() {
    let count = 0
    return function() {
        count++
        return count
    };
}

const c=counter()
console.log(c())
console.log(c())
console.log(c())
console.log()

// Q11

function createWallet() {
    let balance=0
    return {
        addMoney: function(amount) {
            if (amount > 0) {
                balance += amount
                console.log(`Added $${amount} to wallet`)
            } else {
                console.log("Please enter a positive amount");
            }
        },

        checkBalance: function() {
            console.log(`Current balance: $${balance}`);
            return balance;
        }
    };
}

let myWallet = createWallet();
myWallet.addMoney(500);
myWallet.addMoney(200);
myWallet.checkBalance();