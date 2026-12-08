const MAX=20;
fetch("data/items.json").then(r=>r.json()).then(list=>{ 
 document.getElementById("sets").innerHTML=list.map((i,k)=>`<div class="item"><img src="${i.image}" alt="${i.title}"><div class="b"><div class="n">${i.title}</div><div class="d">${i.text}</div><div class="p">${i.price} ₽</div><label class="qty" for="set_${k+1}">Заказать <input class="sn" type="number" id="set_${k+1}" name="set_${k+1}" value="${k===0?1:0}" min="0" max="${MAX}"></label></div></div>`).join("");
});
document.getElementById("orderForm").addEventListener("submit",e=>{ // «когда форму отправляют, выполни вот это»
 const nums=[...document.querySelectorAll(".sn")].map(x=>parseInt(x.value)||0);
 if(nums.reduce((a,b)=>a+b,0)===0){ //собирает все числа из количества и складывает их
  e.preventDefault(); //если сумма равна нулю, значит ничего не заказано. e.preventDefault() отменяет отправку, а под кнопкой появляется красная подсказка.
  document.getElementById("msg").textContent="Укажите количество хотя бы у одного набора.";
 }
});
document.getElementById("orderForm").addEventListener("submit",()=>{
 document.getElementById("q").value=document.getElementById("n").value;
});
//те же карточки из items.json, только в каждую добавлено поле «Заказать» для количества. Поле называется set_1, set_2 и так далее (k+1, потому что счёт идёт с нуля). У первой карточки значение 1, у остальных 0 (k===0?1:0). MAX=20 ограничивает количество двадцатью.