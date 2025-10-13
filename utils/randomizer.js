const { typeinstitutions, specialization, trainingformat, sexcomposition, nameofstudy } = require("../data/data.js")
let count=0;
const randomint=(min,max)=>{
    return min + Math.floor(Math.random() * (max - min + 1));
};
const randomfloat=(min,max)=>{
    return (min +(Math.random()*(max - min + 0.1))).toFixed(2);
}

const generaterandomobj = () => {
    let obj = {
        id: count++,
        nameofstudy:`${nameofstudy[randomint(0,nameofstudy.length-1)]} ${randomint(1,1000)}`,
        firstforimg:`img/${randomint(1,5)}.jpg`,
        secondforimg:`img/${randomint(1,5)}.jpg`,
        subscriptioncost:randomint(0,1300),
        rait:randomfloat(0,5.13),
        review:randomint(0,100),
        typeinstitution:typeinstitutions[randomint(0,typeinstitutions.length-1)],
        special:specialization[randomint(0,specialization.length-1)],
        sexcomp:sexcomposition[randomint(0,sexcomposition.length-1)],
        trainformat:trainingformat[randomint(0,trainingformat.length-1)]
    }
    return obj;
}
const objstady=Array.from({length:randomint(5,10)},generaterandomobj);
module.exports={randomint,randomfloat,objstady}