let  a = [2,3,4,[4,5],5,6,7,[5,4]]

console.log(a)

let b = []

a.map((ele, i) => {
    
    // console.log(Number(ele))
    if(Number(ele)){
          console.log(Number(ele))
        b.push(ele)
    } else  {
        ele.map((e) => b.push(e))
    }
})
