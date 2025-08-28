
const teks = document.getElementById("teks"); 
const button = document.getElementById("submit"); 
const list = document.getElementById("list"); 
let itemedit = null;  

button.addEventListener("click", function(){     
    const konten = teks.value;     
    if (konten !== ""){         
        if (itemedit){             
            const span = itemedit.querySelector("span");             
            span.textContent = konten;
            itemedit = null;             
            button.textContent = "ADD LIST";
            button.style.backgroundColor = "";
            button.style.color = "";
        } else {             
            const li = document.createElement("li");
            
            const spanText = document.createElement("span");             
            spanText.textContent = konten;
            li.appendChild(spanText);             
            
            const buttonContainer = document.createElement("div");
            buttonContainer.classList.add("button-container");
            
            const editbtn = document.createElement("button");
            editbtn.textContent = "Edit";             
            editbtn.classList.add("editbtn");
            buttonContainer.appendChild(editbtn);
            
            const deletebtn = document.createElement("button");
            deletebtn.textContent = "Delete";
            deletebtn.classList.add("deletebtn");
            buttonContainer.appendChild(deletebtn);
            
            li.appendChild(buttonContainer);
            list.appendChild(li);
            
            editbtn.addEventListener("click", function(){                 
                teks.value = spanText.textContent;                 
                button.textContent = "Update List";
                button.style.backgroundColor = "yellow";                 
                button.style.color = "black";                 
                itemedit = li;
            });
            
            deletebtn.addEventListener("click", function(){
                if (confirm("Ingin menghapus?")) {
                    if (itemedit === li) {
                        itemedit = null;
                        button.textContent = "ADD LIST";
                        button.style.backgroundColor = "";
                        button.style.color = "";
                        teks.value = "";
                    }
                    list.removeChild(li);
                }
            });
        }         
        teks.value = "";          
    } else {         
        alert("sing genah cak");     
    } 
});