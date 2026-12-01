const howsum = (targetsum,numbers,memo={}) =>{
    if(targetsum in memo)return memo[targetsum];
    if(targetsum === 0)return [];
    if(targetsum<0)return null;
    for(let number of numbers ){
        const remainder=targetsum-number;
        const remainderresult = howsum(remainder,numbers,memo);
        if(remainderresult !== null){
            memo[targetsum]= [ ...remainderresult,number];
            return memo[targetsum];
        }
    }
    memo[targetsum]= null;
    return memo[targetsum];


};