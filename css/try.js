let names = ["Anna", "Jānis", "Laura"];
names.push("Markus");
console.log(names);

names.push("Markus");
console.log(names);

let pushandpop = ["Anna", "Tom", "Kate"];
pushandpop.push("Alex");
pushandpop.pop();
console.log(pushandpop);

pushandpop.push("Alex", "John");
console.log(pushandpop);
let slicedArray = pushandpop.slice(1, 4);
console.log(slicedArray);

let skills = ["HTML", "CSS", "JavaScript", "Git"];
skills.pop();
console.log(skills);

skills.pop();
console.log(skills);

skills.shift();
console.log(skills);

skills.unshift("Git");
console.log(skills);

skills.reverse();
console.log(skills);

skills.unshift("JavaScript", "HTML");
console.log(skills);
skills.sort();
console.log(skills);

skills.sort().reverse();
console.log(skills);

for (let i = 1; i <= 5; i++) {
  console.log(i);
}
for (let a = 1; a <= 10; a++) {
  console.log(a);
}

for (let i = 5; i >= 1; i--) {
  console.log(i);
}
for (let b = 1; b <= 10; b++) {
  if (b % 2 === 0) {
    console.log(b);
  }
}

for (let c = 10; c >= 1; c--) {
  if (c % 2 !== 0) {
    console.log(c);
  }
}

let skillsArray = ["HTML", "CSS", "JavaScript", "Git"];
skillsArray.forEach(function (skill) {
  console.log(skill);
});

function myFunction() {
  var element = document.body;
  element.classList.toggle("dark-mode");
}
