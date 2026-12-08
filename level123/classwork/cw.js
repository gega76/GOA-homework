/*1)შექმენი class სახელად BankAcc

კონსტრუქტორში უნდა გქონდეთ მომხმარებლის სახელი და აქაუნთის ნომერი

1. შექმენით Private Property #balance, რომლის საწყისი მნიშვნელობა იქნება 1000.
2. შექმენით Getter balance, რომელიც დააბრუნებს ანგარიშზე არსებულ თანხას.
   - თუ თანხა 0 ია დააბრუნოს "broke"
   - სხვა შემთხვევაშ დააბრუნოს თანხა
3. შექმენით Setter balance, რომელიც მიიღებს ახალ თანხას, მაგრამ:
   - თუ თანხა 0-ზე ნაკლებია, დაბეჭდოს "Invalid balance!".
   - სხვა შემთხვევაში განაახლოს ანგარიშის ბალანსი.
4. შექმენით მეთოდი deposit(amount), რომელიც ანგარიშზე დაამატებს თანხას.
5. შექმენით მეთოდი withdraw(amount), რომელიც ანგარიშიდან თანხას გამოიტანს, მაგრამ თუ ანგარიშზე საკმარისი თანხა არ არის, დაბეჭდოს "Not enough money!".
6. შექმენით მეთოდი showAccountInfo(), რომელიც დაბეჭდავს:
   - მფლობელის სახელს;
   - ანგარიშის ნომერს;
   - მიმდინარე ბალანსს.
შექმენით ორი ანგარიში და ორივე ანგარიშზე გამოიძახეთ ყველა მეთოდი რაც ამ კლასს გააჩნია */

// class BankAcc{
//     #balance = 1000
//     constructor(name,number){
//         this.name = name
//         this.number = number
//     }
//     get changebalance(){
//         if(this.#balance == 0){
//             return "broke"
//         }else{
//             return this.#balance
//         }
//     }
//     set changebalance(money){
//         if(money < 0){
//             console.log("Invalid balance!")
//         }else{
//             this.#balance = money
//         }
//     }
//     deposit(amount){
//         this.#balance += amount
//     }
//     withdraw(amount){
//         if(this.#balance - amount < 0){
//             this.#balance -= amount
//         }else{
//             console.log("Not enough money!")
//         }
//     }
//     showAccountInfo(){
//         console.log(this.name,this.number,this.#balance)
//     }
// }

// let balance1 = new BankAcc("Gega","599213143")
// let balance2 = new BankAcc("Rezi","596202123")

// console.log(balance1.changebalance)
// console.log(balance2.changebalance)

// balance1.changebalance = 500
// balance2.changebalance = 250

// balance1.deposit(200)
// balance2.deposit(700)

// balance1.withdraw(100)
// balance2.withdraw(80)

// balance1.showAccountInfo()
// balance2.showAccountInfo()

// console.log(balance1.changebalance)
// console.log(balance2.changebalance)