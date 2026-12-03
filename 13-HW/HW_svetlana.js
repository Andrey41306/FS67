const printArray = arr => {
    let temp = "";
    for(let i=0;i<arr.length;i++){
        temp += arr[i];
        if(i < arr.length-1){
            temp += ", ";
        }

    }
    console.log('=================');
    console.log(temp);
    console.log('=================');
}


const reverseArray = arr =>{
    for (let i = 0,j=arr.length-1; i<j; i++,j--){
        //let temp 
        console.log(arr[i]);
         
    }
}

arr = [1,2,3,4,5];
printArray(arr);
reverseArray(arr);
