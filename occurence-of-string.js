let name = "prasanth deventhiran";

let charC = {}

for(let char of name){
    
    if(char !== ' '){
         charC[char] = (charC[char] || 0) + 1
    }
       
}

console.log(charC)
