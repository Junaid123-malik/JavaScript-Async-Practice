console.log('This is promises');
let prom1=new Promise((resolve, reject) => {
    
    let a=Math.random()
    console.log(a);
    
    if(a<0.5){
        reject("No random number was supporting you")
    }
    else{
    setTimeout(() => {
        console.log("Yes i am done")
        resolve("juni1")
    },3000);}
})

let prom2=new Promise((resolve, reject) => {
    
    let a=Math.random()
    console.log(a);
    
    if(a<0.5){
        reject("No random number was supporting you")
    }
    else{
    setTimeout(() => {
        console.log("Yes i am done 2")
        resolve("juni2")
    },3000);}
})
let prom3=Promise.all([prom1,prom2])
prom3.then((a) => {
    console.log(a);
}).catch ( (err) => {
    console.log(err);
    
})




