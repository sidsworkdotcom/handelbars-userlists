console.log("js working??")

Handlebars.registerHelper("eq",function(a,b){
 if(a==b){return true}
 return false
})

fetch("users.json").then(r=>r.json())
.then(d=>{
    console.log("data got:",d)

    let t = document.getElementById("user-template").innerHTML

    let c = Handlebars.compile(t)

    let html = c(d)

    document.getElementById("userList").innerHTML = html

}).catch(e=>{
    console.log("err",e)
})
