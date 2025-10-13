const reqtoserv = async (reqPath) => {
  const response = await fetch(reqPath); //отправляем запрос по пути вида /smart?maxprice=500&brand=samsung
  console.log(response);
  const data = await response.json(); //получение данные десериализуем
  await crenderSortedAr(data);
}

async function crenderSortedAr(data) {
  const list = document.getElementById("forstudy");
  list.textContent="";
  console.log(data.filteredobj);
  for (const el of data.filteredobj) {
   renderData(el);
  }
}
const renderData = (data) => {
  const temp = document.getElementById("forkye");
  const list = document.getElementById("forstudy");
  const item = temp.content.cloneNode(true);
 item.querySelector("#prid").textContent = data.id;
  item.querySelector("#namest").textContent = data.nameofstudy;
  item.querySelector("#firstimg").src = data.firstforimg;
  item.querySelector("#secondtimg").src = data.secondforimg;
  console.log(item.querySelector("#secondtimg").src)
  item.querySelector("#cost").textContent = data.subscriptioncost;
  item.querySelector("#rateofst").textContent = data.rait;
  item.querySelector("#countreview").textContent = data.review;
  item.querySelector("#typeinstitution").textContent = data.typeinstitution;
  item.querySelector("#special").textContent = data.special;
  item.querySelector("#sexcomp").textContent = data.sexcomp;
  item.querySelector("#trainformat").textContent = data.trainformat;
  list.append(item);
};

document.getElementById("btnforouput").addEventListener("click", async () => {
  const maxrate = document.querySelector("#maxrate").value;
  const minrate = document.querySelector("#minrate").value;
  await reqtoserv(`/stadyplace?maxrate=${maxrate}&minrate=${minrate}`);

  document.title = `maxrate: ${maxrate || Infinity}; minrate=${minrate || "-"}`;
});
