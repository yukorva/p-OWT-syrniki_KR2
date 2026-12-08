const person=(p,role)=>`<div class="row"><img class="photo" src="${p.photo}" alt="${p.name}"><div class="info"><div class="nm">${p.name}</div><div>${role}</div><div>Почта: <a href="mailto:${p.email}">${p.email}</a></div><div class="links">${p.links.map(l=>`<a href="${l.url}">${l.title}</a>`).join("")}</div></div></div>`;
fetch("data/program.json").then(r=>r.json()).then(d=>{
 document.getElementById("prog").innerHTML=`<div>${d.program.text}</div><div class="links"><a href="${d.program.url}">Сайт образовательной программы</a></div>`;
 document.getElementById("stud").innerHTML=person(d.student,"Студент");
 document.getElementById("head").innerHTML=person(d.head,"Руководитель образовательной программы");
 document.getElementById("mgr").innerHTML=person(d.manager,"Менеджер образовательной программы"); //вставка рез в нужные места
});
// «В JSON лежат данные, а JavaScript читает их через fetch, для каждой записи собирает кусок страницы через map и вставляет его в нужное место через innerHTML. Меню общее и подсвечивает текущую страницу, а при отправке заказа скрипт проверяет, что выбран хотя бы один набор».