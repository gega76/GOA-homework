/*1)HTML-ში შექმენით შემდეგი ელემენტები:
- ერთი h1 სათაურით „მოსწავლეების სია“.
- 5 p თეგი, რომლებსაც ექნებათ საერთო კლასი student.
- 3 h2 თეგი, რომლებსაც ექნებათ კლასი grade.
- ერთი div კლასით info, რომელშიც იქნება რამდენიმე HTML თეგი (b, i, p).
JavaScript-ში შეასრულეთ:
1. წამოიღეთ ყველა მოსწავლის p თეგი getElementsByClassName()-ით.
2. for ციკლით გამოიტანეთ თითოეული მოსწავლის ტექსტი კონსოლში.
3. თითოეულ მოსწავლეს მიუწერეთ მისი რიგითი ნომერი (ინდექსის გამოყენებით).
4. querySelectorAll()-ით წამოიღეთ ყველა h2 თეგი და for ციკლით გამოიტანეთ მათი ტექსტები.
5. info კლასის მქონე ელემენტიდან გამოიტანეთ:
   - innerText
   - textContent
   - innerHTML*/


// let p = document.getElementsByClassName("student")
// for(let i = 0; i < p.length;i++){
//     console.log(p[i].innerText, i)
// }

// let h2 = document.querySelectorAll(".grade")

// for(let i of h2){
//     console.log(i.innerText)
// }

// let div = document.querySelectorAll(".info") 

// console.log(div[0].innerText)
// console.log(div[0].textContent)
// console.log(div[0].innerHTML)


/*2)HTML-ში შექმენით:
- h1 — „Online Shop“
- 6 პროდუქტის div, საერთო კლასით product.
- თითოეულ პროდუქტში:
  - h2 — პროდუქტის სახელი.
  - p — პროდუქტის ფასი.
  - p — პროდუქტის კატეგორია.
- ერთი div კლასით discount, რომელშიც იქნება რამდენიმე ჩაშენებული HTML თეგი.
JavaScript-ში შეასრულეთ:
1. querySelectorAll()-ით წამოიღეთ ყველა პროდუქტი.
2. for ციკლით გამოიტანეთ თითოეული პროდუქტის innerText.
3. თითოეული პროდუქტის ინდექსიც გამოიტანეთ.
4. getElementsByTagName()-ით წამოიღეთ ყველა h2 და გამოიტანეთ მათი ტექსტები.
5. getElementsByClassName()-ით წამოიღეთ ყველა product ელემენტი და for ციკლით გამოიტანეთ მათი innerHTML.
6. discount ელემენტზე გამოიყენეთ სამივე თვისება: innerText, textContent, innerHTML. */

// let product = document.querySelectorAll(".product")
// for(let i = 0; i < product.length; i++){
//     console.log(product[i].innerText, i)
// }

// let h2 = document.getElementsByTagName("h2")

// for(let i of h2){
//     console.log(i.innerText)
// }

// let product2 = document.getElementsByClassName("product")

// for(let i of product2){
//     console.log(i.innerHTML)
// }

// let discount = document.querySelectorAll(".discount")

// console.log(discount[0].innerText)
// console.log(discount[0].textContent)
// console.log(discount[0].innerHTML)




/*3)HTML-ში შექმენით:
- ერთი h1 — „ფილმების კატალოგი“.
- 7 ფილმის ბარათი კლასით movie.
- თითოეულ ბარათში:
  - h2 — ფილმის სახელი.
  - p — გამოშვების წელი.
  - p — ჟანრი.
  - p — რეიტინგი.
- ერთი დამატებითი div კლასით description, რომელშიც გამოიყენებთ b, i და u თეგებს.
JavaScript-ში შეასრულეთ:
1. წამოიღეთ ყველა ფილმი querySelectorAll()-ით.
2. for ციკლით გამოიტანეთ თითოეული ფილმის სახელი და მისი ინდექსი.
3. getElementsByTagName()-ით წამოიღეთ ყველა h2 და გამოიტანეთ მათი რაოდენობა და ტექსტები.
4. getElementsByClassName()-ით წამოიღეთ ყველა movie და გამოიტანეთ თითოეული ბარათის სრული HTML კოდი.
5. description ელემენტზე გამოიტანეთ innerText, textContent და innerHTML. */

// let movie = document.querySelectorAll(".movie")
// for(let i = 0;i < movie.length;i++){
//     console.log(movie[i].children[0].innerText, i)
// }

// let h2 = document.getElementsByTagName("h2")
// console.log(h2.length)
// for(let i of h2){
//     console.log(i.innerText)
// }

// let movie2 = document.getElementsByClassName("movie")
// for(let i of movie2){
//     console.log(i)
// }

// let description = document.querySelectorAll(".description")

// console.log(description[0].innerText)
// console.log(description[0].innerHTML)
// console.log(description[0].textContent)


/*4)HTML-ში შექმენით:
- h1 — „ჩემი ბიბლიოთეკა“.
- 8 წიგნის ბარათი კლასით book.
- თითოეულ წიგნს ჰქონდეს:
  - h2 — წიგნის სახელი.
  - p — ავტორი.
  - p — გვერდების რაოდენობა.
- დამატებით შექმენით 2 div:
  - library-info
  - library-rules
JavaScript-ში შეასრულეთ:
1. getElementsByClassName()-ით წამოიღეთ ყველა წიგნი.
2. for ციკლით გამოიტანეთ თითოეული წიგნის ინდექსი და innerText.
3. querySelectorAll()-ით წამოიღეთ ყველა წიგნის h2.
4. for ციკლით გამოიტანეთ თითოეული წიგნის სათაური.
5. getElementsByTagName()-ით წამოიღეთ ყველა p თეგი და გამოიტანეთ მათი ინდექსები და ტექსტები.
6. library-info ელემენტზე გამოიყენეთ innerHTML.
7. library-rules ელემენტზე გამოიყენეთ innerText და textContent და შეადარეთ შედეგები. */

// let book = document.getElementsByClassName("book")
// for(let i = 0; i < book.length; i++){
//     console.log(book[i].innerHTML, i)
// }

// let h2 = document.querySelectorAll(".head2")
// for(let i of h2){
//     console.log(i.innerText)
// }

// console.log("==============================")

// let p = document.getElementsByTagName("p")

// for(let i = 0; i < p.length; i++){
//     console.log(p[i].innerText, i)
// }

// console.log("===============================")

// let libraryinfo = document.getElementsByClassName("library-info")
// console.log(libraryinfo[0].innerHTML)

// console.log("================================")

// let libraryrule = document.getElementsByClassName("library-rules")

// console.log(libraryrule[0].textContent)
// console.log(libraryrule[0].innerText)



/*5)შექმენით HTML გვერდი „სპორტული კლუბის“ შესახებ.

გვერდზე უნდა იყოს:
- 1 მთავარი h1.
- 4 სხვადასხვა სპორტის h2.
- 8 სპორტსმენის p თეგი კლასით athlete.
- 4 div კლასით team.
- თითოეულ team-ში უნდა იყოს h3, p, b და i თეგები.
JavaScript-ში:
1. ყველა სპორტსმენი წამოიღეთ querySelectorAll()-ით.
2. for ციკლით გამოიტანეთ ყველა სპორტსმენის ტექსტი და ინდექსი.
3. ყველა გუნდი წამოიღეთ getElementsByClassName()-ით.
4. for ციკლით გამოიტანეთ თითოეული გუნდის innerHTML.
5. ყველა h2 წამოიღეთ getElementsByTagName()-ით.
6. გამოიტანეთ რამდენი h2 ელემენტია და თითოეულის ტექსტი.
7. querySelector()-ით წამოიღეთ პირველი გუნდი და გამოიტანეთ მისი innerText, textContent და innerHTML.
8. გამოიყენეთ Array.from() <--მოიძიეთ /////  და მიღებულ მასივზე map()-ით შექმენით სპორტსმენების სახელების ახალი მასივი. */

// let athletes = document.querySelectorAll(".athlete")

// for(let i = 0; i < athletes.length; i++){
//     console.log(athletes[i].innerText, i)
// }

// let team = document.getElementsByClassName("team")

// for(let i of team){
//     console.log(i.innerHTML)
// }

// let h2 = document.getElementsByTagName("h2")

// console.log(h2.length)

// for(let i of h2){
//     console.log(i.innerText)
// }

// let team1 = document.querySelector(".team")

// console.log(team1.innerText)
// console.log(team1.innerHTML)
// console.log(team1.textContent)

// let newl = Array.from(athletes)

// let names = newl.map(i=>i.textContent)

// console.log(names)



/*6)HTML-ში შექმენით:
- ერთი h1 — „University Students“.
- 8 სტუდენტის div კლასით student.
- თითოეულ სტუდენტს ჰქონდეს:
  - h2 — სახელი და გვარი.
  - p — ასაკი.
  - p — ქულა.
  - p — ფაკულტეტი.
- ერთი div კლასით statistics, რომელშიც იქნება რამდენიმე HTML თეგი.
JavaScript-ში შეასრულეთ:
1. querySelectorAll()-ით წამოიღეთ ყველა სტუდენტი.
2. forEach()-ით გამოიტანეთ თითოეული სტუდენტის სახელი და ინდექსი.
3. map()-ით შექმენით სტუდენტების სახელების ახალი მასივი.
4. filter()-ით მიიღეთ მხოლოდ ის სტუდენტები, რომელთა ქულაც 80-ზე მეტია.
5. find()-ით იპოვეთ სტუდენტი, რომლის ქულაც 95-ია.
6. findIndex()-ით იპოვეთ სტუდენტი, რომლის ასაკიც 20-ია.
7. some()-ით შეამოწმეთ, არის თუ არა სტუდენტი, რომელსაც 100 ქულა აქვს.
8. every()-ით შეამოწმეთ, ყველა სტუდენტის ქულა მეტია თუ არა 50-ზე.
9. if/else-ის გამოყენებით თითოეულ სტუდენტს მიანიჭეთ შეფასება:
   - 90-ზე მეტი — Excellent.
   - 70-ზე მეტი — Good.
   - სხვა შემთხვევაში — Needs Improvement.
10. statistics ელემენტიდან გამოიტანეთ innerText, textContent და innerHTML. */

// let students = document.querySelectorAll(".student")

// students.forEach((item,index) =>{
//     console.log(index,item.querySelector("h2").textContent)
// })

// let realList = Array.from(students)

// let names = realList.map((item)=>{
//     return item.querySelector("h2").textContent
// })

// console.log(names)

// let moreThan80 = realList.filter(item =>{
//     let score = Number(item.querySelectorAll("p")[1].textContent)

//     return score > 80
// })

// console.log(moreThan80)

// let score95 = realList.find(item =>{
//     let score = Number(item.querySelectorAll("p")[1].textContent)

//     return score === 95
// })

// console.log(score95)


// let age = realList.findIndex(item => {
//     let age = Number(item.querySelectorAll("p")[0].textContent)

//     return age === 20
// })

// console.log(age)

// let score100 = realList.some(item =>{
//     let score = Number(item.querySelectorAll("p")[1].textContent)

//     return score === 100
// })

// console.log(score100)


// let morethan50 = realList.every(item =>{
//     let score = Number(item.querySelectorAll("p")[1].textContent)


//     return score > 50
// })

// console.log(morethan50)

// students.forEach(item =>{
//     let score = Number(item.querySelectorAll("p")[1].textContent)

//     if(score > 90){
//         item.innerHTML += "<p>Excellent</p>"
//     }else if(score > 70){
//         item.innerHTML += "<p>good</p>"
//     }else{
//         item.innerHTML += "<p>needs improvement</p>"
//     }
// })






/*7)HTML-ში შექმენით:
- h1 — „My Online Shop“.
- 10 პროდუქტის ბარათი კლასით product.
- თითოეულ პროდუქტში:
  - h2 — პროდუქტის სახელი.
  - p — ფასი.
  - p — კატეგორია.
  - p — რაოდენობა საწყობში.
- ერთი div კლასით shop-info.
JavaScript-ში შეასრულეთ:
1. getElementsByClassName()-ით წამოიღეთ ყველა პროდუქტი.
2. for ციკლით გამოიტანეთ თითოეული პროდუქტის ინდექსი და innerText.
3. Array.from()-ით გადააქციეთ წამოღებული ელემენტები მასივად.
4. map()-ით შექმენით ახალი მასივი, რომელშიც იქნება მხოლოდ პროდუქტების სახელები.
5. filter()-ით მიიღეთ პროდუქტები, რომელთა ფასიც 100 ლარზე ნაკლებია.
6. find()-ით იპოვეთ პროდუქტი სახელად Laptop.
7. reduce()-ით გამოთვალეთ ყველა პროდუქტის ფასების ჯამი.
8. some()-ით შეამოწმეთ, არის თუ არა პროდუქტი, რომლის საწყობშიც რაოდენობა 0-ია.
9. if/else-ით თითოეული პროდუქტის საწყობის მდგომარეობა განსაზღვრეთ:
   - 10-ზე მეტი — ბევრი მარაგია.
   - 1-დან 10-მდე — მარაგი ცოტაა.
   - 0 — ამოწურულია.
10. shop-info ელემენტზე გამოიყენეთ innerHTML და ჩასვით ახალი HTML სტრუქტურა, რომელშიც გამოჩნდება მაღაზიის სახელი და პროდუქტების რაოდენობა. */


// let product = document.getElementsByClassName("product")

// for(let i = 0;i < product.length; i++){
//   console.log(product[i].innerText, i)
// }

// let productl = Array.from(product)

// let mapped = productl.map(item => {
//   return item.querySelector("h2").textContent
// })

// let filtered = productl.filter(item => item.querySelector("p").textContent > 100)

// let fined = productl.find(item => item.querySelector("h2").textContent = "Laptop")

// let onlyvalue = productl.map(item => item.querySelector("p").textContent)


// let reduced = onlyvalue.reduce((acc, curr)=>{
//   return Number(acc) + Number(curr)
// })

// let somed = productl.some(item =>{
//   return item.querySelectorAll("p")[2].textContent == 0
// })

// for(let i of productl){
//   if(i.querySelectorAll("p")[2].textContent > 10){
//     console.log("ბევრი მარაგია")
//   }else if(i.querySelectorAll("p")[2].textContent <= 10 && i.querySelectorAll("p")[2].textContent >= 1){
//     console.log("მარაგი ცოტაა")
//   }else{
//     console.log("ამოწურულია")
//   }
// }

// let shopinfo = document.getElementsByClassName("shop-info")

// let map = productl.map(item => Number(item.querySelectorAll("p")[2].textContent))
// let sum = 0
// for(let i of map){
//   sum += i
// }

// shopinfo[0].innerHTML = `
// <div>
//   <h1>OnlineShop</h1>
//   <p>${sum}</p>
// </div>`

// console.log(shopinfo)




/*8)HTML-ში შექმენით:
- მთავარი h1 — „Animal Shelter“.
- 10 ცხოველის ბარათი კლასით animal.
- თითოეულ ბარათში:
  - h2 — ცხოველის სახელი.
  - p — ასაკი.
  - p — სახეობა.
  - p — ფასი.
  - p — აყვანის სტატუსი.
- ერთი div კლასით shelter-info.
JavaScript-ში შეასრულეთ:
1. querySelectorAll()-ით წამოიღეთ ყველა ცხოველი.
2. forEach()-ით გამოიტანეთ თითოეული ცხოველის ინფორმაცია და ინდექსი.
3. map()-ით შექმენით ცხოველების სახელების მასივი.
4. filter()-ით მიიღეთ მხოლოდ ძაღლები.
5. find()-ით იპოვეთ ცხოველი სახელად Max.
6. findIndex()-ით იპოვეთ პირველი კატა.
7. some()-ით შეამოწმეთ, არის თუ არა 5 წელზე უფროსი ცხოველი.
8. every()-ით შეამოწმეთ, ყველა ცხოველის ფასი 0-ზე მეტია თუ არა.
9. reduce()-ით გამოთვალეთ ყველა ცხოველის ფასების ჯამი.
10. if/else-ით განსაზღვრეთ თითოეული ცხოველის ასაკობრივი კატეგორია:
    - 1 წლამდე — Baby.
    - 1-დან 5 წლამდე — Young.
    - 5 წელზე მეტი — Adult.
11. Ternary Operator-ით განსაზღვრეთ აყვანილია თუ არა ცხოველი.
12. innerHTML-ის გამოყენებით shelter-info-ში ჩასვით თავშესაფრის სტატისტიკა:
    - ცხოველების საერთო რაოდენობა.
    - ძაღლების რაოდენობა.
    - კატების რაოდენობა.
    - ფასების ჯამი.
13. innerText-ით გამოიტანეთ თავშესაფრის მთავარი სათაური.
14. textContent-ით გამოიტანეთ shelter-info ელემენტის სრული ტექსტი. */

// let animals = document.querySelectorAll(".animal")

// animals.forEach((i,index)=>{
//   console.log(i.textContent, index)
// })

// let animalslist = Array.from(animals)

// let names = animalslist.map(i=>i.querySelector("h2").textContent)

// console.log(names)

// let onlydogs = animalslist.filter(i=>i.querySelectorAll("p")[1].textContent == "Dog")

// console.log(onlydogs)

// let max = names.find(i=>i=="Max")

// console.log(max)

// let firstcat = animalslist.findIndex(i=>i.querySelectorAll("p")[1].textContent == "Cat")

// console.log(firstcat)

// let olderthan5 = animalslist.some(i=>i.querySelector("p").textContent > 5)

// console.log(olderthan5)

// let morethan0 = animalslist.every(i=>i.querySelectorAll("p")[2].textContent > 0)

// console.log(morethan0)

// let price = animalslist.map(i=>i.querySelectorAll("p")[2].textContent)

// let sum = price.reduce((acc,curr)=>{
//     return Number(acc) + Number(curr)
// },0)

// console.log(sum)

// for(let i of animalslist){
//   if(i.querySelector("p").textContent < 1){
//       console.log("Baby")
//   }else if(i.querySelector("p").textContent > 1 && i.querySelector("p").textContent < 5){
//       console.log("Young")
//   }else{
//       console.log("Adult")
//   }

//   i.querySelectorAll("p")[3].textContent == "Adopted" ? console.log("Adopted") : console.log("Available")
// }

// let shelter = document.getElementsByClassName("shelter-info")

// let onlycats = animalslist.filter(i=>i.querySelectorAll("p")[1].textContent == "Cat")

// shelter[0].innerHTML = `
// <div>
//   <p>${animalslist.length}</p>
//   <p>${onlydogs.length}</p>
//   <p>${onlycats.length}</p>
//   <p>${sum}</p>
// </div>
// `
// let header = document.querySelector("h1")

// console.log(header.innerText)

// console.log(shelter[0].textContent)