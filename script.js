async function fetchData() {
    
    let res=await fetch("https://fakestoreapi.com/products")
    console.log(res);
    let data=await res.json()
    console.log(data);

    data.forEach((ele)=>{
        let div=document.createElement("div")
        document.body.prepend(div)
        div.style.cssText="height:300px;width:200px;box-shadow:0px 5px 10px 0.2px gray;display:inline-block;margin:20px";
        let section=document.createElement("section")
        div.prepend(section)
        section.style.cssText="height:180px;width:200px;background:white;box-shadow:0px 5px 10px 0.2px gray;display:inline-block";
        section.innerHTML=`<img src=${ele.image} alt='hello' style="height:180px;width:200px">`;
        let article=document.createElement("article")
        div.append(article)
        article.style.cssText="height:120px;width:200px;background:gray;box-shadow:0px 5px 10px 0.2px gray;display:inline-block;text-align:center;color:white";
        article.innerHTML=`<h4>${ele.title.slice(0,15)}</h4>`
        }
    )
}
fetchData();