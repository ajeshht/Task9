3.
let accounts = [
    {
        acno: 1000, ac_type: 'savings', balance: 45000, transaction: [
            {
                to: 1001, amount: 5000, msg: 'ebill', mode: 'gpay'
            },
            {
                to: 1002, amount: 2000, msg: 'emi', mode: 'neft'
            },
            {
                to: 1003, amount: 1000, msg: 'recharge', mode: 'phonePay'
            },
        ]

    },
    {
        acno: 1001, ac_type: 'current', balance: 30000, transaction: [
            {
                to: 1000, amount: 1000, msg: 'grossary', mode: 'gpay'
            },
            {
                to: 1002, amount: 7000, msg: 'gift', mode: 'phonePay'
            },
            {
                to: 1003, amount: 10000, msg: 'emi', mode: 'neft'
            },
        ]

    },
    {
        acno: 1002, ac_type: 'fixed', balance: 100000, transaction: [
            {
                to: 1000, amount: 5000, msg: 'ebill', mode: 'gpay'
            },
            {
                to: 1001, amount: 2000, msg: 'emi', mode: 'neft'
            },
            {
                to: 1003, amount: 1000, msg: 'recharge', mode: 'phonePay'
            },
        ]

    },
    {
        acno: 1003, ac_type: 'savings', balance: 30000, transaction: [
            {
                to: 1001, amount: 5000, msg: 'ebill', mode: 'gpay'
            },
            {
                to: 1002, amount: 2000, msg: 'emi', mode: 'neft'
            },
            {
                to: 1000, amount: 1000, msg: 'recharge', mode: 'phonePay'
            },
        ]
    }]

console.log('------Q1--------');
// 1.print total number of accounts

console.log("Total Number of Accounts:", accounts.length)

console.log('------Q2--------');
// 2.print acount number whose account type is savings
console.log('Savings Accounts:');
accounts.filter(d =>
    d.ac_type == 'savings'
).forEach(d => {
    console.log(`Account No:${d.acno}`)
}
)

console.log('------Q3--------');
// 3.print balance of account number 1000
console.log(`Balance of Account 1000 :${accounts.find(d=>d.acno=1000).balance}`);

console.log('------Q4--------');
// 4.print all gpay transactions

accounts.forEach(d=>d.transaction.filter(a=>a.mode=="gpay").forEach(c=>console.log(c)))

console.log('------Q5--------');
// 5.print all transactions whose amount>5000
accounts.forEach(d=>d.transaction.filter(c=>c['amount']>5000).forEach(c=>console.log(c)))

console.log('------Q6--------');
// 6.print credit transaction of account 1002
accounts.forEach(d=>d.transaction.filter(c=>c.to==1002).forEach(a=>console.log(a)
))


console.log('------Q7--------');
// 7.print total credit amount to the account 1002

console.log(`Total Credit ammout to the account 1002 : ${accounts.map(d=>d.transaction.filter(c=>c.to==1002)).flat().reduce((init,sum)=>init+sum.amount,0)}`);



console.log('------Q8--------');
// 8.print debit transaction of account 1002
accounts.find(d=>d.acno==1002).transaction.forEach(e=>console.log(e)
)

console.log('------Q9--------');
// 9.print total debit amount from the account 1002
console.log(`Total debit amount from the account 1002: ${accounts.find(d=>d.acno==1002).transaction.reduce((initial,total)=>initial+total.amount,0)}`);

console.log('------Q10--------');
// 10.print transaction history of 1002
const debits = accounts.find(d=>d.acno==1002).transaction
const credits = accounts.map(d=>d.transaction.filter(c=>c.to==1002)).flat()
const history = [...debits,...credits]
console.log("Transaction History of 1002",history)

console.log('------Q11--------');
// 11.current balance of 1002
const credit_amount = accounts.map(d=>d.transaction.filter(c=>c.to==1002)).flat().reduce((sum,t)=>sum+t.amount,0)
const debit_amount = accounts.find(d=>d.acno==1002).transaction.reduce((total,t)=>total+t.amount,0)
const balance = accounts.find(d=>d.acno==1002).balance
console.log(`Current balance of 1002 = ${balance+credit_amount-debit_amount}`)

console.log('------Q12--------');
// 12.print highest  balance account details
console.log(`Highest balance account: ${accounts.reduce((max,acc)=>acc.balance>max.balance?acc:max).acno}`);

