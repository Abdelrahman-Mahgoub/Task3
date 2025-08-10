document.addEventListener("DOMContentLoaded", function(){
    const form = document.querySelector("form")
    form.addEventListener("submit" , function(e){
        e.preventDefault();
        const username= document.getElementById("username").value.trim();
        const email= document.getElementById("email").value.trim();
        const password= document.getElementById("password").value;
        let users= JSON.parse(localStorage.getItem("users")) ||[];
        const existemail= users.find(user => user.email === email);
        const existusername =  users.find(user => user.username === username);
        if (existemail){
            alert("This email is already taken")
        }
        else if (existusername){
            alert("This username is already taken")    
        }
        else{
            users.push({username , email , password});
            localStorage.setItem("users", JSON.stringify(users));
            window.location.href="signin.html";
        }  

    });
});