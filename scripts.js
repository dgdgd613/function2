let rame = 100;

rame = rame * 7;

console.log(rame);

rame = rame - 3;

console.log(rame);

if (rame % 3 === 0) {
  console.log(0);
} else if (rame % 3 === 1) {
  console.log(1);
} else if (rame % 3 === 2) {
  console.log(2);
}

const btn1 = document.querySelector(".btn1");

const p1 = document.querySelector(".p1");

btn1.addEventListener("click", () => {
  p1.textContent = "hello";
  btn1.style.color = "red";
  btn1.style.backgroundColor = "black";
});

const btn2 = document.querySelector(".btn2");

const p2 = document.querySelector(".p2");

let count = 100;

btn2.addEventListener("click", () => {
  count *= 100;
  p2.innerText = count;
});

const btn3 = document.querySelector(".btn3");

const p3 = document.querySelector(".p3");

let count1 = 7;

btn3.addEventListener("click", () => {
  count1 += 7;
  p3.innerText = count1;
});

let age = 50;

if (age < 18) {
  console.log("ბავშვი");
} else if (age <= 64) {
  console.log("ზრდასრული");
} else if (age > 64) {
  console.log("მოხუცი");
}

function myFunk() {
  let num1 = "hello";
  console.log(num1);

  num1 = 100;
  console.log(num1);

  let name = "david";

  console.log(name);
}

myFunk();
myFunk();

function showFullName() {
  let myname = "david1111";
  console.log(myname);
}

showFullName();

function showNumbers() {
  let number1 = 1;
  console.log(number1);

  let number2 = 2;
  console.log(number2);

  let number3 = 3;
  console.log(number3);
}

showNumbers();

testFunc();
testFunc();
testFunc();
testFunc();
testFunc();
testFunc();
testFunc();

function testFunc() {
  let num11 = 100;
  console.log(num11);

  let num22 = 200;
  console.log(num22);

  let num33 = num11 + num22;

  console.log(num33);

  let num44 = num11 * num22;

  console.log(num44);

  let num55 = num11 - num22;

  console.log(num55);

  let num66 = num11 + num22;

  console.log(num66);

  let num300 = 100;

  console.log(num11 % 3);

  console.log(num22 % 4);
}
