const pages=[["index.html","Главная"],["about.html","О нас"],["catalog.html","Каталог"],["program.html","О студенте"],["order.html","Заказ"]]; //список страниц адрес файла и подпись
const cur=location.pathname.split("/").pop()||"index.html"; //cur имя файла открй страницы, location.pathname адрес текущей страницы; 
const links=pages.map(p=>`<a href="${p[0]}" class="${p[0]===cur?"current":""}">${p[1]}</a>`).join(""); //links для каждой страницы из списка создаётся ссылка. если имя файла совпадает с cur, ссылке добавляется класс current, и CSS красит её в серый. !подсвечивается текущая страница.
document.getElementById("nav").innerHTML=`<div class="top"><div class="top-in"><div class="logo">Сырниковая</div><button class="burger" id="burger">Меню</button><div class="menu" id="menu">${links}</div></div></div>`;
document.getElementById("burger").onclick=()=>document.getElementById("menu").classList.toggle("open"); //burger.onclick при нажатии на кнопку Меню у меню включается или выключается класс open (classList.toggle) (нужно для телефона там меню сначала спрятано а по нажатию раскрывается)
document.getElementById("foot").innerHTML="© 2026 Сырниковая";
