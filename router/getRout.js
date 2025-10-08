const url=require("url");
const {defaultconroll}=require("../controller/defaulteconroller.js")
const oprmethod=(req,res)=>{
const parsedname=url.parse(req.url,false);
    switch (parsedname.pathname) {
        case "/":
            res.writeHead(302,{location:"/index.html"})
            res.end();
            break;
        case"":
        default:
            defaultconroll(req,res);
            break;
    }
}