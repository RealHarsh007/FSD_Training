//create a new profile
const mypromise = new Promise((resolve,reject) => { 
//simulate an aysnc operation (e.g API call File read)
setTimeout(()=>{
const success=Math.random()>0.5;
if(success)
    {
        resolve(`Operation completed Successfully`);
    }    
    else
    {
        reject(new Error(`Operation Failed`));
    }
},1000);//simulte delay
});

mypromise
    .then(result =>console.log(`success`,result))
    .catch(error =>console.error('Error',error.message));


