const input=document.getElementById("text")
const list=document.getElementById("list")
const btn=document.getElementById("btn")

btn.addEventListener("click",()=>{
    const text=input.value.trim();
    if(text==="")
    {
        window.alert("please enter something ");
        return;
    }
    console.log(text);

    const li=document.createElement("li");
    const box=document.createElement("input");
    box.type="checkbox";
    const span=document.createElement("span")
    span.textContent=text;

    box.addEventListener("change",()=>
    {
        span.classList.toggle("done")
    })
    
    li.append(box,span);
    list.appendChild(li)
    
    input.value=""
    
})