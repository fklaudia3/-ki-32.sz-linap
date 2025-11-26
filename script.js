
const correctPassword = "Áki32";

function checkPassword() {
    const val = document.getElementById("password-input").value;
    if (val === correctPassword) {
        document.getElementById("login-screen").style.display = "none";
        document.getElementById("app").style.display = "block";
    } else {
        alert("Hibás jelszó!");
    }
}

let coupons = JSON.parse(localStorage.getItem("coupons")) || [];

function saveCoupons(){ localStorage.setItem("coupons", JSON.stringify(coupons)); }

function renderCoupons(){
    const list=document.getElementById("coupon-list");
    list.innerHTML="";
    coupons.forEach((c,i)=>{
        const div=document.createElement("div");
        div.className="coupon"+(c.used?" used":"");
        div.innerHTML = `
            <h3>${c.title}</h3>
            <button onclick="toggleCoupon(${i})">
                ${c.used?"Beváltva ✔️":"Beváltom"}
            </button>`;
        list.appendChild(div);
    });
}

function toggleCoupon(i){
    coupons[i].used=!coupons[i].used;
    saveCoupons();
    renderCoupons();
}

document.addEventListener("DOMContentLoaded",()=>{
    document.getElementById("add-coupon").addEventListener("click",()=>{
        const title=prompt("Kupon neve:");
        if(!title) return;
        coupons.push({title, used:false});
        saveCoupons();
        renderCoupons();
    });
    renderCoupons();
});

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js");
}
