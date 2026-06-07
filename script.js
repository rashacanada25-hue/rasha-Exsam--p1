function findCountSequence(arr,target)
{ 
if (!Array.isArray(arr)||arr.length<2){ 
    throw new Error("Input must be an array");
}
 let count=0;

for(let i=0;i<arr.length;i++){
   let currentCount=arr[i];
   
    for(let j=i+1;j<arr.length;j++){
    currentCount+=arr[j];
    if(currentCount===target){
        count++;
    }
    if(currentCount>target){ 
        break;
    }
}
}

return count;

}
 
try{
    const arr=[1,2,3,4,5,1];
    const target=6;
    const result=findCountSequencen(arr,target);
    console.log(result);
}
catch(error){
    console.error(error.message);
}



