const {objstady}=require("../utils/randomizer")
    const filterstrok=(minrate,maxrate,sort=true)=>{
        let filteredobj=[...objstady];
        if (minrate) filteredobj=filteredobj.filter((a)=>a.rait>minrate);
        if(maxrate) filteredobj=filteredobj.filter((a)=>a.rait<maxrate);
        if (sort) filteredobj=filteredobj.sort((a,b)=>a.rait-b.rait);
        return filteredobj;
    }
module.exports={filterstrok};