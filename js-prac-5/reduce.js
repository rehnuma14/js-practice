let num=[1,2,3,4,5,6,7,8,9];

let f= num.reduce((el,r)=>
{
    return el+r;
});

console.log(f);


let ma= [7,8,6,5,4,9,3,2,1];

let max= ma.reduce((max,el)=>{
    if(max>el){
        return max;
    }else{
        return el;
    }
});

console.log("The max number is:"+max);


//using spread
console.log("Min of the array is: "+Math.min(...ma));


let o=[1,3,5,7];
let e=[2,4,6,8];
console.log(...o,...e);

//rest
function s(...ma){
    let summ=0;
    for(let i=0;i<ma.length;i++){
        summ+=ma[i];
    }
    return summ;
    }

    console.log(s(...ma));
