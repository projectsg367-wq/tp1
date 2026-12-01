


const gridtravler = (n,m,memo = {}) =>{
    const key = n +','+ m;
    if(key in memo) return memo[key];
      if(n==1 || m==1) return 1;
    if(n==0 || m==0)return 0;
    memo[key]= gridtravler(n,m-1,memo)+gridtravler(n-1,m,memo);
    return memo[key];
};
console.log(gridtravler(18,18));