const countconstruct = (target,wordbank,memo={}) =>{
    if(traget in memo) return memo[target];
    if(target ==='')return 1;
    let counter =0;
    for (let word of wordbank){
        if(target.indexof(word)===0){
            const numway = countconstruct(target.slice(word.length),wordbank,memo);
            counter += numway;
        }


    }
    memo[target]=counter

    return counter;




}