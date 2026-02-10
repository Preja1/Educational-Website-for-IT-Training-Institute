// let fullName = document.getElementById('fname');

//element by form name and field name
const formBox = document.contact_form;

if (formBox) {
    // let fullName = document.contact_form.fname;
    const fullName = formBox.fname;
    const email = formBox.email;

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
        let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        // if(email.value.indexOf('@') == -1) {
        
        if(emailRegex.test(email.value) == false) {
            // this.nextElementSibling.innerText = "One @ symbol is rquired.";
            this.nextElementSibling.innerText = "E-Mail is invalid.";
        } else {
            this.nextElementSibling.innerText = "";
        }
    });
}
// -1 is refers to empty case of the value or character

 

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("applyForm");
    const successMsg = document.getElementById("successMsg");
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        if (!form.checkValidity()) {
            return;
        }
        successMsg.style.display = "block";

        // reset after user sees it
        setTimeout(() => {
            successMsg.style.display = "none";
            form.reset();
        }, 5000);

    });
});