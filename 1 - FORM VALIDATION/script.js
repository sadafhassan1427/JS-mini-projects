function clearErrors(){
    errors = document.getElementsByClassName('formerror');
    for(let item of errors){
        item.innerHTML = "";
    }
}

function seterror(id, error){
    // sets error inside tag of id
    element = document.getElementById(id);
    element.getElementsByClassName('formerror')[0].innerHTML = error;
}

function validateForm(){
    var returnval = true;

    // perform validation and if validation fails, set the value of returnval to false
    var name = document.forms['myForm']["fname"].value;

    if (name.length < 5){
        seterror("name", "*Length of name is too short");
        returnval = false;
    }

    if (name.length == 0){
        seterror("name", "*Length of name cannot be zero!");
        returnval = false;
    }

    var email = document.forms['myForm']["femail"].value;

    if (email.length > 30){
        seterror("email", "*Email length is too long");
        returnval = false;
    }

    var phone = document.forms['myForm']["fphone"].value;

    if (phone.length != 10){
        seterror("phone", "*Phone number should be of 10 digits!");
        returnval = false;
    }

    var password = document.forms['myForm']["fpass"].value;

    if (password.length == 0){
        seterror("password", "*Password cannot be empty!");
        returnval = false;
    }
    else if (password.length < 6){
        seterror("password", "*Password should be atleast 6 characters long!");
        returnval = false;
    }
    else if (!password.match(/[!@#$%^&*(),.?":{}|<>]/)) {
        seterror("password", "*Password must contain a special character!");
        returnval = false;
    }
    else if (!password.match(/[0-9]/)) {
        seterror("password", "*Password must contain a number!");
        returnval = false;
    }

    var confirm_password = document.forms['myForm']["fconfirmpassword"].value; 

    if (confirm_password != password){
        seterror("confirm_password", "*Passwords do not match!");
        returnval = false;
    }

    return returnval;
}