function BC(name, email, aadhar, type) {
    this.name = name;
    this.email = email
    this.aadhar = aadhar
    this.type = type
}

// add the method to validate the prototype
Display.prototype.validate = function (BC) {
    console.log("validating");
    if (BC.name.length < 2 || BC.email.length < 5 || BC.aadhar.length < 12) {
        return false
    }
    else {
        return true
    }
}

//clear form
Display.prototype.clear = function () {
    let BcForm = document.getElementById('registerform');
    BcForm.reset()
}

Display.prototype.add = function (BC) {
    tableBody = document.getElementById("tableBody");
    let uilist = `<tr>
    <td>${BC.name}</td>
    <td>${BC.email}</td>
    <td>${BC.aadhar}</td>
    <td>${BC.type}</td>
    </tr> 
    `
    tableBody.innerHTML += uilist
}
Display.prototype.show = function (type, displayMessage) {
    let message = document.getElementById("showmessage")
    message.innerHTML = `<div class="alert alert-${type}" role="alert">
   ${displayMessage}
  </div>`
    setTimeout(function () {
        message.innerHTML = '';

    }, 3000)
}

//main function
let BcForm = document.getElementById('registerform');
BcForm.addEventListener('submit', BcFormSubmit)


function BcFormSubmit(e) {
    console.log("Form is getting submitted")
    let name = document.getElementById('name').value
    let email = document.getElementById('email').value
    let aadhar = document.getElementById('aadhar').value
    let male = document.getElementById('male').value
    let female = document.getElementById('female').value

    let gender = male.checked ? male.value : female.checked ? female.value : '';

    e.preventDefault()
    let data = new BC(name, email, aadhar, gender)
    console.log(data)
    let display = new Display();
    if (display.validate(data)) {
        display.add(data);
        display.clear();
        display.show('success', "Registration is Success")
    }
    else {
        display.show("danger", "Registration is failed please fill out the form properly...")
        display.clear();
    }
}


function Display() {

}