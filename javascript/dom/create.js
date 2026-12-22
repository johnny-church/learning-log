const list=document.getElementById("list");
const btn=document.getElementById("btn");
const input=document.getElementById("text")

btn.addEventListener("click",()=>{
    const text=input.value.trim();
    if(text===""){
        console.error("input is empty")
        return;
    }
    console.log(text)
    const li=document.createElement("li")
    li.textContent=text
    list.appendChild(li)
    input.value=""
})

