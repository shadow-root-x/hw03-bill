// bill.js - ანგარიშის გაყოფა მეგობრებს შორის
const billText = "87";
const friends = 4;
const wallet = 25;

// 1. ტექსტი რიცხვად
const bill = Number(billText);

// 2. ნაშთი და თითოეულის მთელი წილი
const leftover = bill % friends;
const share = (bill - leftover) / friends;

console.log("Bill:", bill);
console.log("Friends:", friends);
console.log("Each share:", share);
console.log("Leftover:", leftover);

// 3. მეგობრების რაოდენობა ლუწია თუ კენტი
const isEven = friends % 2 === 0;
console.log("Friends count is even:", isEven);

// 4. ორი პირობა &&-ით: საფულეში საკმარისია და ანგარიში 0-ზე მეტია
const canPay = wallet >= share && bill > 0;
console.log("Wallet covers my share and bill > 0:", canPay);

// 5. Number("ten") აბრუნებს NaN-ს (Not a Number), რადგან "ten" ტექსტს
// JavaScript ციფრებად ვერ აღიქვამს, ამიტომ გადაქცევა ვერ ხერხდება
// და შედეგად მიიღება NaN, და არა შეცდომა.
console.log("Number('ten'):", Number("ten"));