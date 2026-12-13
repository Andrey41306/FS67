console.log(typeof alert);


const arr = [undefined,null,true,false,"123","abc"," ","",[],1,Infinity,NaN];
for(i=0;i<arr.length;i++){
    console.log(arr[i],'=',Number.isFinite(arr[i]));
}