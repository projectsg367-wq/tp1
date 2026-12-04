const canconstruct = (target,wordbank,memo={})=>{
    if(target in memo) return memo[target];
    if(target === '') return true;
    for(let word of wordbank){
        if(target.indexOf(word) === 0){
            const suffix = target.slice(word.length);
            canconstruct(suffix,wordbank,memo);
            if(canconstruct(suffix,wordbank)===''){
                memo[target]=true;
                return true;
            }
        }
    } 
    memo[target]=false;
    return memo[target];  
}