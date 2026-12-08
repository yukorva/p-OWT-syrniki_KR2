fetch("data/items.json").then(r=>r.json()).then(list=>{ //просит информацию из файла items.json затем преобразует из текста в список
 document.getElementById("list").innerHTML=list.map(i=>`<div class="item"><img src="${i.image}" alt="${i.title}"><div class="b"><div class="n">${i.title}</div><div class="d">${i.text}</div><div class="p">${i.price} ₽</div></div></div>`).join(""); //listmap проходит по списку, для каждого i товара собирается собирается название, фотка, описание, цена join склеивает 8 карточек в в один текст 
});
