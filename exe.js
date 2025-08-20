const arr = ["a", "b", "c"];
const arr2 = ["d", "f"];
const arr3 = arr.concat(arr2);

console.log(arr3);

const fill = [1, 2, 3, 4];
console.log(fill.fill(0));

const filter = [4, 34, 23, 1];


const shif = [10, 20, 30];

const shift = shif.shift();
const ushift = shif.unshift(5);

console.log(shif);

const flat = [1, [2.3], [4, [5]]];

console.log(flat.flat());

const map = [1, 2, 3, 4];
const mapd = map.map((x) => x * 2);

console.log(mapd);

const posh = [1, 2, 3];
posh.pop();
const push = posh.push(4, 5);
console.log(push, posh);

const iseven = (cur) => cur % 2 === 0;

const ever = [2, 4, 6, 8];

console.log(ever.every(iseven));
console.log(ever.includes(6));

const sort = [50, 2, 32, 11];
sort.sort();
console.log(sort);

const frt = ["apple", "banana", "cherry", "mango"];

const fnx = [5, 12, 8, 130, 44];

const first = fnx.find((el) => el > 10);
console.log(first);

const mix = [
  [1, 2],
  [3, 4],
  [5, 6],
];
const flatn = mix.flat();
const evenn = flatn.filter((mix) => mix % 2 === 0);
const mpd = evenn.map((mix) => mix * 2);

console.log(mpd);
