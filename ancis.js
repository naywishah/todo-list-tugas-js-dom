const teks = document.getElementById("teks");
const button = document.getElementById("submit");
const list = document.getElementById("list");

button.addEventListener("click", function(){
    const konten = teks.value;
    if (konten !== ""){
        const li = document.createElement("li");
        li.textContent = konten;
        list.appendChild(li);
        teks.value = "";
    }else {
        alert("sing genah cak")
    }
})