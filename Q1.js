// 1. find first reccurssive character from the given pattern 

let pattern="ABCBD"

let found = {}
for(let i=0;i<pattern.length;i++){
    if(found.hasOwnProperty(pattern[i])){
        console.log(`First Recursive Character is ${pattern[i]}`);
        break
    }else{
        found[`${pattern[i]}`] = 1
    }
    
}

