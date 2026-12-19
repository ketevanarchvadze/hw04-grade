// შეფასებები ქულების მიხედვით

let score = 100; //  0, 50, 51, 91, 100 
let grade;

// 1. if / else if / else ჯაჭვი, უმაღლესიდან ქვემოთ
if (score >= 91 && score <= 100) {
  grade = "A";
} else if (score >= 81 && score <= 90) {
  grade = "B";
} else if (score >= 71 && score <= 80) {
  grade = "C";
} else if (score >= 61 && score <= 70) {
  grade = "D";
} else if (score >= 51 && score <= 60) {
  grade = "E";
} else {
  grade = "F";
}

// 2. Ternary ოპერატორი (გამსვლელი ქულა არის 51)
let status = score >= 51 ? "passed" : "not passed";

console.log(`ქულა: ${score} | შეფასება: ${grade} | სტატუსი: ${status}`);

// 3. switch შეფასების ასოზე 
switch (grade) {
  case "A":
    console.log("შესანიშნავი შედეგია!");
    break;
  case "B":
    console.log("ძალიან კარგი შედეგია!");
    break;
  case "C":
    console.log("კარგი შედეგია.");
    break;
  case "D":
    console.log("დამაკმაყოფილებელი შედეგია.");
    break;
  case "E":
    console.log("საკმარისი შედეგია.");
    break;
  case "F":
    console.log("სამწუხაროდ, ვერ ჩააბარე.");
    break;
  default:
    console.log("არასწორი შეფასება.");
}