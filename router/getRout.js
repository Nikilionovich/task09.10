const url=require("url");
const {defaultconroll}=require("../controller/defaulteconroller.js")
const {stadycontroller}=require("../controller/stadyplace.js")
const oprmethod=(req,res)=>{
const parsedname=url.parse(req.url,false);
    switch (parsedname.pathname) {
          case "/":
            res.writeHead(302,{location:"/index.html"})
            res.end();
            break;
        case"/stadyplace":
stadycontroller(req,res);
break;
        default:
            defaultconroll(req,res);
            break;
    }
}
module.exports=oprmethod;