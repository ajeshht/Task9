// 2. Display number count 
let arr=[10,20,0,40,20,30,50,30,20,10,60,70,40,50,60,70,80,20]
let found = {}

for(let i = 0;i<arr.length;i++){
    if(found.hasOwnProperty(arr[i])){
        found[arr[i]] +=1
    }else{
        found[arr[i]] = 1
    }
    
}
for(let k in found){
    console.log(`Number:${k}-Count:${found[k]}`);
    
}
