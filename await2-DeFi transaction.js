let wallet = {
    address: "0xABC123",
    balance: 3000
};

let transaction = {
    amount: 2000,
    fee: 100
};

let {address,balance} = wallet
let {amount,fee} = transaction

async function processTransaction() {
    try{// твой код
    
    
        let checkbalance = new Promise((resolve,reject)=>{
        setTimeout(()=>{
        if(balance >= amount+fee){
            resolve("Balance check passed")
        }
        else{
            reject("Insufficient balance")
        }
        },2000)
        
    })
    
        let check = await checkbalance
        console.log(check)

        let checkTransaction = new Promise((resolv,rejec)=>{
            setTimeout(()=>{
                resolv("Transaction send...")
            },2000)
        })
        let checkTran = await checkTransaction;
        console.log(checkTran)
        console.log("Transaction completed!")

    }
    catch(error){
        console.log(error)
    }    

}

processTransaction();