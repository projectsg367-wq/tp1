const bestsum = (targetsum,numbers,memo={}) =>{
    if(targetsum in memo)return memo[targetsum];
    if(targetsum === 0)return [];
    if(targetsum<0)return null;
    let shortestcombiation = null;
    for(let number of numbers ){
        const remainder=targetsum-number;
        const remainderresult = howsum(remainder,numbers,memo);
        if(remainderresult !== null){
            const combination=[ ...remainderresult,number];
            if(shortestcombiation === null || shortestcombiation.length<combination.length){
                shortestcombiation=combination;
            }
            return memo[targetsum];
        }
    }
    memo[targetsum] = shortestcombiation;
    return memo[targetsum];


};