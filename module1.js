
//задача 14

const readline = require("node:readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function askQuestion(query) {
  return new Promise((resolve) => rl.question(query, resolve));
}

const matrix1 = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

const matrix2 = [
  [10, 20, 30, 40],
  [50, 60, 70, 80],
  [90, 100, 110, 120],
  [130, 140, 150, 160],
];

async function proceedInputTask() {
  const num1 = await askQuestion("Первое число диапазона: ");
  const num2 = await askQuestion("Второе число диапазона: ");

  let matchingFirstMatrixSum = 0;
  let matchingFirstMatrixAmount = 0;

  for (let i = 0; i < matrix1.length; i++) {
    for (let j = 0; j < matrix1[i].length; j++) {
        let workingOn = matrix1[j][i];
        if (workingOn >= num1 && workingOn <= num2) {
            matchingFirstMatrixSum += workingOn;
            matchingFirstMatrixAmount++;
        }
    }
    console.log(`Количество элементов, удовлетворяющих условию столбца ${i} матрицы 1 - ${matchingFirstMatrixAmount}`)
    console.log(`Сумма элементов столбца ${i} матрицы 1 - ${matchingFirstMatrixSum}`)
    matchingFirstMatrixAmount = 0;
    matchingFirstMatrixSum = 0;
  }

  console.log("\n\n")

  let matchingSecondMatrixSum = 0;
  let matchingSecondMatrixAmount = 0;

  for (let i = 0; i < matrix2.length; i++) {
    for (let j = 0; j < matrix2[i].length; j++) {
        let workingOn = matrix2[j][i];
        if (workingOn >= num1 && workingOn <= num2) {
            matchingSecondMatrixSum += workingOn;
            matchingSecondMatrixAmount++;
        }
    }
    console.log(`Количество элементов, удовлетворяющих условию столбца ${i} матрицы 2 - ${matchingSecondMatrixAmount}`)
    console.log(`Сумма элементов столбца ${i} матрицы 2 - ${matchingSecondMatrixSum}`)
    matchingSecondMatrixAmount = 0;
    matchingSecondMatrixSum = 0;
  }

  rl.close();
}





//задача 4

const charMatrix1 = [
    ['а', 'б', 'в'],
    ['г', 'д', 'е'],
    ['Ё', 'ж', 'З']
];

let charMatrixNoUppercaseNumbers = [];

const charMatrix2 = [
    ['и', 'й', 'к', 'л'],
    ['М', 'Н', 'О', 'п'],
    ['Р', 'С', 'Т', 'у'],
    ['ф', 'ч', 'ц', 'ч']
];

function logStringWithConditions() {
    for (let i = 0; i < charMatrix1.length; i++) {
        for (let j = 0; j < charMatrix1[i].length; j++) {
            const workingOn = charMatrix1[i][j];
            if (workingOn.toUpperCase() === workingOn) {
                break;
            }
            if (j = charMatrix1[i].length - 1) {
                charMatrixNoUppercaseNumbers.push(i)
            }
        }
    }
    console.log(charMatrixNoUppercaseNumbers);
    charMatrixNoUppercaseNumbers=[];
}

function logStringWithConditions2() {
    for (let i = 0; i < charMatrix2.length; i++) {
        for (let j = 0; j < charMatrix2[i].length; j++) {
            const workingOn = charMatrix2[i][j];
            if (workingOn.toUpperCase() === workingOn) {
                break;
            }
            if (j = charMatrix2[i].length - 1) {
                charMatrixNoUppercaseNumbers.push(i)
            }
        }
    }
    console.log(charMatrixNoUppercaseNumbers);
}

async function logTasks() {
    await proceedInputTask();
    console.log("\n")
    logStringWithConditions();
    logStringWithConditions2();
}

logTasks();


