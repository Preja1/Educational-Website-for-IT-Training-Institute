// let fullName = document.getElementById('fname');

//element by form name and field name
let formBox = document.contact_form;
// let fullName = document.contact_form.fname;

let fullName = formBox.fname;
let email = formBox.email;


//event listening method: addEventListener()
formBox.addEventListener("submit", function(e) {
    if(fullName.value == '') {
        // console.log("Fullname is empty.");
        fullName.nextElementSibling.innerText = "Fullname is empty.";
        e.preventDefault(); //stops submission
    }

    if(email.value == '') {
        // console.log("Email is empty.");
        email.nextElementSibling.innerText = "Email is empty.";
        e.preventDefault(); //stops submission
    }
});

/**
 * Email validation
 */
email.addEventListener("keyup", function() {
    /* Regular Expression (REGEX)
        - regexr.com / regex101.com (sites)
        - A pattern string to validation the string or character of form field 
    */
    let emailRegex = /[A-Za-z]+(@)[A-Za-z]+(.com)/g;

    // if(email.value.indexOf('@') == -1) {
    
    if(emailRegex.test(email.value) == false) {
        // this.nextElementSibling.innerText = "One @ symbol is rquired.";
        this.nextElementSibling.innerText = "E-Mail is invalid.";
    } else {
        this.nextElementSibling.innerText = "";
    }
});
// -1 is refers to empty case of the value or character

 
const form = document.getElementById("applyForm");
    const successMsg = document.getElementById("successMsg");

    form.addEventListener("submit", function(e) {
        e.preventDefault(); // prevent page reload
        successMsg.style.display = "block"; // show message
        form.reset(); // optional: clear form
    });