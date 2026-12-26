function changetheme(){
    theme=localStorage.getItem("theme")
   if(theme=="dark"){
    localStorage.setItem("theme" ,"light")
    document.body.className="light"
}
else{
    localStorage.setItem("theme","dark")
    document.body.classname="dark"
}

}