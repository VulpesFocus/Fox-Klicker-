let upgrades = JSON.parse(localStorage.getItem("upgrades")) || 
[
    {name: "Klick", cost: 30, klick: 1, owned: 0},
    {name: "AutoKlicker", cost: 5000, cps: 0},
]

let UrName = JSON.parse(localStorage.getItem("Names")) || "Fuchs"; 
let Cookie = JSON.parse(localStorage.getItem("Foxes")) || 0; 

document.getElementById("btn").addEventListener("click", function()
{
    Cookie += upgrades[0].klick; 
    Speichern();  
}); 

const timerId = setInterval(() => 
{
    Cookie += upgrades[1].cps; 
    Speichern(); 
}, 1000);

document.getElementById("PlusOne").addEventListener("click", function()
{
    if (Cookie >= upgrades[0].cost)
    {
        Cookie -= upgrades[0].cost; 
        upgrades[0].klick *= 2; 
        upgrades[0].cost *= 3; 
        Speichern();  
    }
    else 
    {
        alert("Zu wegen Füchse!"); 
    }
}); 

document.getElementById("AutoKlick").addEventListener("click", function()
{
    if (Cookie >= upgrades[1].cost)
    {
        Cookie -= upgrades[1].cost; 
        upgrades[1].cps += 1; 
        upgrades[1].cost *= 3; 
        Speichern(); 
    }
    else 
    {
        alert("Zu wegen Füchse!"); 
    }
});

document.getElementById("whobakery").addEventListener("click", function()
{
    UrName = prompt("Wie ist dein name?"); 

    if (UrName == null || UrName.trim() == "")
    {
        alert("Ungültige eingabe");  
        Speichern();
        UrName = "Fuchs";  
        return; 
    }
    else
    {
        Speichern(); 
    } 
}); 

function RefreshUI()
{
    document.getElementById("cookieNum").textContent = Cookie;
    document.getElementById("user").textContent = UrName+"'s" + " " + "Bäckerei"; 
    document.getElementById("2x").textContent = "2X Klick - Kosten " + upgrades[0].cost; 
    document.getElementById("ak").textContent = "+"+upgrades[1].cps + " Füchse/Sekunde - Kosten " + upgrades[1].cost; 
} 

function Speichern()
{
    localStorage.setItem("upgrades", JSON.stringify(upgrades));
    localStorage.setItem("Foxes", JSON.stringify(Cookie));
    localStorage.setItem("Names", JSON.stringify(UrName)); 
    RefreshUI(); 
}

document.getElementById("newTry").addEventListener("click", function()
{
    if(confirm("Bist du sicher weil sonst alle dein fortschritt zurückgesetzt wird?"))
    {
        localStorage.removeItem("upgrades");
        localStorage.removeItem("Foxes");
        localStorage.removeItem("Names");

        UrName = "Fuchs"
        upgrades = JSON.parse(localStorage.getItem("upgrades")) || 
        [
            {name: "Klick", cost: 30, klick: 1, owned: 0},
            {name: "AutoKlicker", cost: 5000, cps: 0},
        ]
        Cookie = 0; 
        Speichern(); 
    }   
}); 
