let numbers=[2,3,4,7,8];
function filter(arr,callback){
    let result=[];
    for(let i=0;i<arr.length;i++){
        if(callback(arr[i])){
            result.push(arr[i]);
        }
    }
    return result;
}   
function isEven(num){
    return num%2===0;
}   
function isGreaterThan5(num){
    return num>5;
}
console.log(filter(numbers,isEven));
console.log(filter(numbers,isGreaterThan5));

