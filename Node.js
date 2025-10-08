const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");
const port=3000;
const app = http.createServer(router).listen(port,()=>{console.log(`Рабатает на порте${port}`)});
  