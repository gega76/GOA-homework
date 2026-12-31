/*2)HTML-ში შექმენით 7 p თეგი, რომლებშიც ეწერება პროდუქტების სახელები და ფასები.

მაგალითად:
- Laptop - 2500
- Mouse - 80
- Keyboard - 150
- Phone - 1800
- Headphones - 250
- USB - 30
- Monitor - 900
JavaScript-ში:
1. წამოიღეთ ყველა p თეგი და გადააქციეთ Array-დ.
2. გამოიყენეთ forEach():
   - თუ პროდუქტის ფასია 1000 ლარზე მეტი, ფონის ფერი გახადეთ ღია ლურჯი.
   - თუ ფასი 100-დან 1000 ლარამდეა, ფონის ფერი გახადეთ ღია ყვითელი.
   - თუ ფასი 100 ლარზე ნაკლებია, ფონის ფერი გახადეთ ღია ნაცრისფერი.
3. თუ პროდუქტის ფასია 2000 ლარზე მეტი, ტექსტის ზომა გახადეთ 22px.
4. თუ პროდუქტის სახელია Laptop ან Phone, ტექსტი გახადეთ სქელი.
5. ყველა პროდუქტს გაუწერეთ padding: 15px.
6. თუ პროდუქტის ფასი 50 ლარზე ნაკლებია, გაუწერეთ border: 2px dashed red. */


/*3)HTML-ში შექმენით 7 p თეგი, რომლებშიც ეწერება ცხოველების სახელები:

Lion, Cat, Elephant, Dog, Tiger, Rabbit, Wolf.

JavaScript-ში:
1. წამოიღეთ ყველა p თეგი getElementsByTagName()-ით.
2. გადააქციეთ Array-დ.
3. გამოიყენეთ forEach():
   - თუ ცხოველის სახელია Lion ან Tiger, ტექსტის ფერი გახადეთ ნარინჯისფერი.
   - თუ სახელი 5 სიმბოლოზე მეტია, ტექსტის ზომა გახადეთ 25px.
   - თუ სახელი იწყება ასო C-ზე, ფონის ფერი გახადეთ ღია ყვითელი.
4. ყველა ელემენტს გაუწერეთ padding: 10px.
5. ყველა ელემენტს გაუწერეთ margin: 5px. */


let p2 = document.getElementsByTagName("p")

let ara = Array.from(p2)

ara.forEach(item => {
   item.style.cssText= `
      padding: 10px;
      margin: 5px
   `
   if(item.textContent == "Lion" || item.textContent == "Tiger"){
      item.style.color = "orange"
   }
   
   if(item.textContent.length > 5){
      item.style.fontSize = "25px"
   }
   
   if(item.textContent.startsWith("C")){
      item.style.background = "lightyellow"
   }
   
})

/*4)HTML-ში შექმენით 7 p თეგი:
- Monday - Sunny
- Tuesday - Rainy
- Wednesday - Cloudy
- Thursday - Sunny
- Friday - Snowy
- Saturday - Rainy
- Sunday - Sunny
JavaScript-ში:
1. წამოიღეთ ყველა p თეგი და გადააქციეთ Array-დ.
2. გამოიყენეთ forEach():
   - თუ ტექსტი შეიცავს სიტყვას Sunny, ფონის ფერი გახადეთ ყვითელი.
   - თუ შეიცავს Rainy, ფონის ფერი გახადეთ ღია ლურჯი.
   - თუ შეიცავს Snowy, ტექსტის ფერი გახადეთ ლურჯი.
   - თუ შეიცავს Cloudy, გაუწერეთ border: 2px solid gray.
3. ყველა ელემენტს გაუწერეთ padding: 12px.
4. თუ კვირის დღეა Sunday, ტექსტის ზომა გახადეთ 24px. */


// let p = document.getElementsByTagName("p")

// let plist = Array.from(p)

// plist.forEach(i=>{
//     i.style.cssText = `
//       padding: 12px
//     `
    

//     if(i.textContent.includes("Sunny")){
//         i.style.backgroundColor = "yellow"
//     }else if(i.textContent.includes("Rainy")){
//         i.style.backgroundColor = "aqua"
//     }else if(i.textContent.includes("Snowy")){
//         i.style.color = "blue"
//     }else if(i.textContent.includes("Cloudy")){
//         i.style.border = "2px solid gray"
//     }

//     if(i.textContent.includes("Sunday")){
//         i.style.fontSize = "24px"
//     }
// })


/*5)HTML-ში შექმენით 8 p თეგი შემდეგი ტექსტებით:
- Harry Potter - Fantasy
- Sherlock Holmes - Detective
- The Hobbit - Fantasy
- Dracula - Horror
- Tom Sawyer - Adventure
- Frankenstein - Horror
- Robinson Crusoe - Adventure
- Murder on the Orient Express - Detective
JavaScript-ში:
1. წამოიღეთ ყველა p თეგი და გადააქციეთ Array-დ.
2. გამოიყენეთ forEach():
   - თუ ტექსტი შეიცავს Fantasy, ფონის ფერი გახადეთ იისფერი.
   - თუ შეიცავს Horror, ტექსტის ფერი გახადეთ წითელი.
   - თუ შეიცავს Detective, გაუწერეთ border: 2px solid black.
   - თუ შეიცავს Adventure, ფონის ფერი გახადეთ ღია მწვანე.
3. თუ წიგნის სათაური 15 სიმბოლოზე მეტია, ტექსტის ზომა გახადეთ 20px.
4. ყველა ელემენტს გაუწერეთ padding: 15px და borderRadius: 8px. */

// let p = document.getElementsByTagName("p")
// let ara = Array.from(p)

// ara.forEach(item => {
//    item.style.cssText = `
//       padding: 15px;
//       borderRadius: 8px
//    `
//    if(item.textContent.includes("Fantasy")){
//       item.style.background = "purple"
//    }else if(item.textContent.includes("Horror")){
//       item.style.color = "red"
//    }else if(item.textContent.includes("Detective")){
//       item.style.cssText = `
//          border: 2px solid black
//       `
//    }else if(item.textContent.includes("Adventure")){
//       item.style.background = "lightgreen"
//    }


//    if(item.textContent.length > 15){
//       item.style.fontSize = "20px"
//    }
// })


/*6)HTML-ში შექმენით 8 p თეგი:
- BMW - Germany
- Toyota - Japan
- Ferrari - Italy
- Mercedes - Germany
- Hyundai - South Korea
- Porsche - Germany
- Honda - Japan
- Lamborghini - Italy
JavaScript-ში:
1. წამოიღეთ ყველა p თეგი და გადააქციეთ Array-დ.
2. გამოიყენეთ forEach():
   - თუ ტექსტი შეიცავს Germany, ფონის ფერი გახადეთ ღია ნაცრისფერი.
   - თუ შეიცავს Japan, ფონის ფერი გახადეთ ღია წითელი.
   - თუ შეიცავს Italy, ფონის ფერი გახადეთ ღია მწვანე.
   - თუ შეიცავს South Korea, ტექსტის ფერი გახადეთ ლურჯი.
3. თუ მანქანის სახელი 5 სიმბოლოზე ნაკლებია, ტექსტის ზომა გახადეთ 24px.
4. თუ ტექსტი შეიცავს Italy-ს, გაუწერეთ border: 2px dashed green.
5. ყველა ელემენტს გაუწერეთ padding: 12px და margin: 8px. */


// let p = document.getElementsByTagName("p")

// let ara = Array.from(p)

// ara.forEach(i=>{
//     i.style.cssText = `
//       padding: 12px 
//       margin: 8px
//     `

//     if(i.textContent.includes("Germany")){
//         i.style.backgroundColor = "grey"
//     }else if(i.textContent.includes("Japan")){
//         i.style.backgroundColor = "red"
//     }else if(i.textContent.includes("Italy")){
//         i.style.border = "2px dashed green"
//         i.style.backgroundColor = "green"
//     }else if(i.textContent.includes("South Korea")){
//         i.style.color = "blue"
//     }

//     if(i.textContent.length < 5){
//         i.style.fontSize = "24px"
//     }
// })


/*7)HTML-ში შექმენით 8 p თეგი:
- Shadow_77
- DragonMaster
- Alex200
- ProGamer
- NightWolf
- SpeedKing
- Gamer_123
- Legend
JavaScript-ში:
1. წამოიღეთ ყველა p და გადააქციეთ Array-დ.
2. forEach()-ის გამოყენებით:
   - თუ სახელი 10 სიმბოლოზე გრძელია, ტექსტის ზომა გახადეთ 22px.
   - თუ სახელი იწყება A-თი, ტექსტის ფერი გახადეთ ლურჯი.
   - თუ სახელი მთავრდება რიცხვით, ფონის ფერი გახადეთ ყვითელი.
   - თუ სახელი ზუსტად 6 სიმბოლოსგან შედგება, გაუწერეთ border: 2px solid green.
3. ყველა ელემენტს გაუწერეთ padding: 12px.
4. თუ სახელი იწყება დიდი ასოთი S, ტექსტი გახადეთ სქელი. */

// let p = document.getElementsByTagName("p")

// let ara = Array.from(p)

// ara.forEach(item => {
//    item.style.cssText = `
//       padding: 12px
//    `
//    if(item.textContent.length = 6){
//       item.style.cssText = `
//          border: 2px solid green
//       `
//    }
//    if(item.textContent.length > 10){
//       item.style.fontSize = "22px"
//    }

//    if(item.textContent.startsWith("A")){
//       item.style.color = "blue"
//    }

//    if("0123456789".includes(item.textContent.slice(-1))){
//       item.style.background = "yellow"
//    }


//    if(item.textContent.startsWith("S")){
//       item.style.fontWeight = "bold"
//    }
// })

/*8)HTML-ში შექმენით 8 p თეგი:
- TOP SECRET
- hello agent
- DO NOT OPEN
- classified
- FINAL MESSAGE
- unknown sender
- PRIVATE FILE
- keep hidden
JavaScript-ში:
1. წამოიღეთ ყველა p და გადააქციეთ Array-დ.
2. გამოიყენეთ forEach():
   - თუ ტექსტი მთლიანად დიდი ასოებითაა დაწერილი, ტექსტის ფერი გახადეთ წითელი.
   - თუ ტექსტი მთლიანად პატარა ასოებითაა დაწერილი, ფონის ფერი გახადეთ ღია ნაცრისფერი.
   - თუ ტექსტი 12 სიმბოლოზე გრძელია, ტექსტის ზომა გახადეთ 22px.
   - თუ ტექსტი იწყება D-თი, გაუწერეთ border: 2px dashed red.
3. ყველა ელემენტს გაუწერეთ padding: 15px და margin: 8px. */


// let p = document.getElementsByTagName("p")

// let ara = Array.from(p)

// ara.forEach(i=>{
//     i.style.cssText = `
//       padding: 15px
//       margin: 8px
//     `
    
//     if(i.textContent == i.textContent.toUpperCase()){
//         i.style.color = "red"
//     }else if(i.textContent == i.textContent.toLowerCase()){
//         i.style.backgroundColor = "grey"
//     }else if(i.textContent.length > 12){
//         i.style.fontSize = "22px"
//     }else if(i.textContent.startsWith("D")){
//         i.style.border = "2px dashed red"
//     }
// })

/*9)HTML-ში შექმენით 8 p თეგი:
- Oxygen: 85%
- Fuel: 20%
- Energy: 95%
- Water: 40%
- Temperature: 75%
- Communication: 10%
- Food: 60%
- Battery: 100%
JavaScript-ში:
1. წამოიღეთ ყველა p და გადააქციეთ Array-დ.
2. გამოიყენეთ forEach():
   - თუ მაჩვენებელი 80-ზე მეტია, ფონის ფერი გახადეთ მწვანე.
   - თუ მაჩვენებელი 50-დან 80-მდეა, ფონის ფერი გახადეთ ყვითელი.
   - თუ მაჩვენებელი 50-ზე ნაკლებია, ფონის ფერი გახადეთ წითელი.
3. თუ მაჩვენებელი 100%-ია, ტექსტის ზომა გახადეთ 24px.
4. თუ მაჩვენებელი 20%-ია ან ნაკლებია, გაუწერეთ border: 3px solid darkred.
5. ყველა ელემენტს გაუწერეთ padding: 12px.
 */



/*10)HTML-ში შექმენით 10 p თეგი, რომლებშიც ეწერება სხვადასხვა მონაწილის სახელი:
- Alex
- Maria
- Giorgi
- Nika
- Luka
- Ana
- David
- Emma
- Sandro
- Sophia
JavaScript-ში შეასრულეთ:
1. წამოიღეთ ყველა p თეგი getElementsByTagName()-ით.
2. გადააქციეთ Array-დ Array.from()-ის გამოყენებით.
3. გამოიყენეთ forEach() და თითოეულ მონაწილეს შემთხვევით მიანიჭეთ ქულა 1-დან 100-მდე Math.random()-ის გამოყენებით.
4. თითოეული მონაწილის სახელთან გამოიტანეთ მინიჭებული ქულა. მაგალითად: Alex - 85 points.
5. ქულების მიხედვით შეუცვალეთ ელემენტებს სტილი:
   - თუ ქულა 80-ზე მეტია, ფონის ფერი გახადეთ მწვანე.
   - თუ ქულა 50-დან 80-მდეა, ფონის ფერი გახადეთ ყვითელი.
   - თუ ქულა 50-ზე ნაკლებია, ფონის ფერი გახადეთ ღია წითელი.
6. თუ მონაწილეს 90 ან მეტი ქულა შეხვდა, ტექსტის ზომა გახადეთ 24px.
7. თუ მონაწილის სახელი 4 სიმბოლოზე ნაკლებია, ტექსტი გახადეთ სქელი (fontWeight).
8. თუ მონაწილის ქულა 30-ზე ნაკლებია, გაუწერეთ border: 2px dashed red.
9. ყველა ელემენტს გაუწერეთ:
   - padding: 15px
   - margin: 10px
   - borderRadius: 10px
დამატებითი პირობა:

10. თუ მონაწილეს 95-ზე მეტი ქულა შეხვდა და მისი სახელი 5 სიმბოლოზე გრძელია, ტექსტის ფერი გახადეთ მუქი ლურჯი. */
