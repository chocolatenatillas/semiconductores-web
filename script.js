console.log("SEMICONDUCTORES.NET ONLINE ⚡");

document.querySelectorAll(".friend").forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="scale(1.08) rotate(-1deg)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="scale(1)";

});

});