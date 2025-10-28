let name = "prasanth deventhiran";

let charC = {}

for(let char of name){
    
    if(char !== ' '){
         charC[char] = (charC[char] || 0) + 1
    }
       
}

console.log(charC) // { p: 1, r: 2, a: 3, s: 1, n: 3, t: 2, h: 2, d: 1, e: 2, v: 1, i: 1 }


let name = "prasanth deventhiran".replace(/\s+/g, "");
let charC = {};

for (let char of name) {
  charC[char] = (charC[char] || 0) + 1;
}

let result = Object.entries(charC).map(([ch, count]) => `${ch}${count}`).join("");
console.log(result); // p1r2a3s1n2t2h2d1e2v1i1
