// =========================
// OPEN ORDER MODAL
// =========================

function openOrder(product){

document.getElementById("productName").value = product;

document.getElementById("orderModal").style.display = "flex";

}

// =========================
// CLOSE MODAL
// =========================

function closeOrder(){

document.getElementById("orderModal").style.display = "none";

}

// =========================
// CLOSE WHEN CLICK OUTSIDE
// =========================

window.onclick = function(e){

const modal = document.getElementById("orderModal");

if(e.target === modal){

modal.style.display = "none";

}

}

// =========================
// SEARCH PRODUCTS
// =========================function normalize(text){
function normalizeText(text){

return text
.toLowerCase()
.replace(/[\u064B-\u065F]/g,'') // يشيل التشكيل العربي
.replace(/\s+/g,'')             // يشيل المسافات
.replace(/[^a-z0-9\u0600-\u06FF]/g,''); // يشيل الرموز

}

function searchProducts(){

let input = document.getElementById("searchInput");

if(!input) return;

let query = normalizeText(input.value);

let cards = document.querySelectorAll(".product-card");

// لو البحث فاضي يرجع كل المنتجات
if(query === ""){
cards.forEach(c=>c.style.display="block");
return;
}

cards.forEach(card=>{

let text = normalizeText(card.innerText);

let score = 0;

// 🔥 تطابق كامل
if(text.includes(query)) score += 3;

// 🔥 تطابق بداية الكلمة
if(text.startsWith(query)) score += 2;

// 🔥 تطابق جزئي
if(text.indexOf(query) !== -1) score += 1;

// 👇 نتيجة العرض
if(score > 0){
card.style.display = "block";
card.style.order = -score; // ترتيب ذكي
card.style.transform = "scale(1.02)";
}else{
card.style.display = "none";
}

});

}

// =========================
// FILTER CATEGORY
// =========================

function filterProducts(){

let value =
document.getElementById("filterCategory").value;

let cards =
document.querySelectorAll(".product-card");

cards.forEach(card=>{

if(
value === "all" ||
card.dataset.category === value
){

card.style.display = "block";

}else{

card.style.display = "none";

}

});

}

// =========================
// SEND ORDER
// =========================

async function sendOrder(){

const product =
document.getElementById("productName").value;

const name =
document.getElementById("customerName").value;

const phone =
document.getElementById("customerPhone").value;

const address =
document.getElementById("customerAddress").value;

const notes =
document.getElementById("customerNotes").value;

// =========================
// VALIDATION
// =========================

if(
name.trim()==="" ||
phone.trim()==="" ||
address.trim()===""
){

alert("من فضلك املأ جميع البيانات");

return;

}

// =========================
// WHATSAPP MESSAGE
// =========================

const message =

`طلب جديد من الموقع

اسم المنتج:
${product}

الاسم:
${name}

رقم الهاتف:
${phone}

العنوان:
${address}

ملاحظات:
${notes}`;

const whatsappURL =

`https://wa.me/201101589104?text=${encodeURIComponent(message)}`;

// =========================
// SEND TO FORMSPREE
// =========================

try{

await fetch(
"https://formspree.io/f/xlgkpkwv",
{
method:"POST",

headers:{
"Content-Type":"application/json",
"Accept":"application/json"
},

body:JSON.stringify({

product:product,

name:name,

phone:phone,

address:address,

notes:notes

})

}
);

}catch(error){

console.log(error);

}

// =========================
// OPEN WHATSAPP
// =========================

window.open(
whatsappURL,
"_blank"
);

// =========================
// SUCCESS MESSAGE
// =========================

alert(
"تم إرسال الطلب بنجاح"
);

// =========================
// RESET FORM
// =========================

document.getElementById(
"customerName"
).value = "";

document.getElementById(
"customerPhone"
).value = "";

document.getElementById(
"customerAddress"
).value = "";

document.getElementById(
"customerNotes"
).value = "";

closeOrder();

}

// =========================
// AUTO CLOSE ALERT ESC
// =========================

document.addEventListener(
"keydown",
function(e){

if(e.key === "Escape"){

closeOrder();

}

}
);

// =========================
// SIMPLE ANIMATION
// =========================

window.addEventListener(
"scroll",
()=>{

const cards =
document.querySelectorAll(
".product-card,.feature-card"
);

cards.forEach(card=>{

const top =
card.getBoundingClientRect().top;

if(top < window.innerHeight - 100){

card.classList.add("show");

}

function normalize(text){

return text
.toLowerCase()
.replace(/[\u064B-\u065F]/g,'')
.replace(/\s+/g,'')
.replace(/[^a-z0-9\u0600-\u06FF]/g,'')
.trim();

}

function globalSearch(){

let input = document.getElementById("globalSearchInput");

if(!input) return;

let query = normalize(input.value);

// لو فاضي رجّع كل حاجة
if(query === ""){
document.querySelectorAll(".product-card").forEach(c=>{
c.style.display="block";
});
return;
}

// ندور في كل الصفحات المفتوحة
let cards = document.querySelectorAll(".product-card");

cards.forEach(card=>{

let text = normalize(card.innerText);

if(text.includes(query)){
card.style.display = "block";

// نروح للقسم اللي فيه المنتج
card.scrollIntoView({
behavior:"smooth",
block:"center"
});

card.style.border = "2px solid #008cff";

}else{
card.style.display = "none";
card.style.border = "none";
}

});

}

});

}
);