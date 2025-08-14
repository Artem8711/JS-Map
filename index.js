const arr = [
   [1, 'first'],
   [3, 'third']
];

const numMap = new Map(arr);

const size = numMap.size;

numMap.set(2, 'second');
numMap.delete(1);

const found = numMap.get(3);

const hasTwo = numMap.has(2);

const keys = Array.from(numMap.keys());
const values = Array.from(numMap.values());

function replaceOrdinals(text) {
   return text.replace(/\b\d+\b/g, (match) => {
      const num = Number(match);
      return numMap.get(num) || match;
   });
}

const input =
   'This year I will enter the 1 grade. I have two brothers. I am the 3 child of my parents.';
const output = replaceOrdinals(input);

console.log(size);
console.log(found);
console.log(hasTwo);
