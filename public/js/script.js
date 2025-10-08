const reqSmart = async (reqPath) => {
  //   const response = await fetch(reqPath, {
  //     method: "GET",     //можно не писать. fetch по умолчанию отправляет GET
  //   });

  const response = await fetch(reqPath); //отправляем запрос по пути вида /smart?maxprice=500&brand=samsung
  const data = await response.json(); //получение данные десериализуем

  console.log(data);
  await renderData(data);
};

const renderData = async (data) => {
  document.body.classList.add("fadeOut");

  const { smartphones, currencyObj } = data; //деконструктуризация -- извлекаем по ключам данные -- теперь они отдельные контанты
  const renderedData = smartphones
    .map(
      (item) =>
        `<div class="col-md-4 mb-3">
  <div class="card">
    <div
      class="card-body d-flex flex-column align-items-stretch justify-content-center"
    >
      <img src="\\img\\smartphones\\${item.src}" alt="smart" />
      <h5 class="card-title">${item.name}</h5>
      <p class="card-text dollar-color"><span style="color: #${currencyObj.hexCode};">${item.price}${currencyObj.symbol}</span></p>
    </div>
  </div>
</div>`
    )
    .join("");

  setTimeout(() => {
    document.querySelector("title").textContent = "Catalog";
    document.querySelector("#container #content").innerHTML = renderedData;

    document.body.classList.remove("fadeOut");
  }, 1500);
};

const reqSmartWithParam = async () => {
  const maxPrice = document.querySelector("#maxPriceInput").value;
  const subname = document.querySelector("#subnameInput").value;
  await reqSmart(`/smart?brand=${subname}&maxprice=${maxPrice}`);

  document.title = `maxprice: ${maxPrice || Infinity}; brand=${subname || "-"}`;
};
