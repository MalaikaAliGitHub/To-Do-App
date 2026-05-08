let inputs= document.getElementById("inp");
let texts=document.querySelector(".text");
let string="";

function Add(){
    if(inputs.value==""){
   alert("Warning! Please Enter the Task");
    }
    else{
        let newElement=document.createElement("ul");
        newElement.innerHTML=`${inputs.value}  <i class="fa-solid fa-trash"></i> ` ;
        texts.appendChild(newElement);
        inputs.value="";

        function remove(){
            newElement.remove();
        }
        newElement.querySelector("i").addEventListener("click",remove)
    }
}