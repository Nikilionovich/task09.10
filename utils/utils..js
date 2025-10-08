const { typeinstitutions, specialization, trainingformat, sexcomposition, nameofstudy } = require("../data/data.js")
const {randomint}=require("../utils/randomizer.js");
const generaterandomobj = () => {
    let obj = {
        id: "",
        nameofstudy:nameofstudy[randomint(0,nameofstudy.length-1)],
        firstforimg:`../public/img/${randomint()}.jpg`,
        secondforimg:`../public/img/${randomint()}.jpg`,
        

    }
}
module.exports = {}