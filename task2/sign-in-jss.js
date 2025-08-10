document.addEventListener("DOMContentLoaded", function(){
    const signupbut= document.getElementById("Sign");
    signupbut.addEventListener("click",function(){
        window.location.href="sign-up.html"
    })
    const signinbut= document.getElementById("Signin");
    signinbut.addEventListener("click", function(e){
    e.preventDefault();
    const email= document.getElementById("email").value.trim();
    const password= document.getElementById("password").value;
    let users =JSON.parse(localStorage.getItem("users"))||[];
    const valid = users.find(user=> user.email===email &&user.password=== password);
    if (valid){
    window.location.href= "task.html";
    }
    else{
        alert("invalid username or password");
    }    
    });
});