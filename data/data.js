const port=3000;
const contentTypes = {
    ".ico": "image/x-icon",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".gif": "image/gif",
    ".webp": "image/webp",
  
    ".html": "text/html",
    ".css": "text/css",
    ".js": "text/javascript",
    ".json": "application/json",
  };
  const typeinstitutions = ["Дошкольное","Начальное","Среднее","Старшее","Профильное"];
const specialization=["Гуманитарное","Техническое","Естественное","Творческое","Спортивное"];
const trainingformat=["Очное","Заочное","Очно-заочное","Дистанционное"];
const sexcomposition = ["Совместное","Мужское","Женское"];
const nameofstudy=["СШ","Уник","Колледж"];

module.exports={contentTypes,typeinstitutions,specialization,trainingformat,sexcomposition,nameofstudy,port};