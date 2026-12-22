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
    
    li.appendChild(box)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          
    li.append(text);
    li.appendChild(remove)
    list.appendChild(li)
})