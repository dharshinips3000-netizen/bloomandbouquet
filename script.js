function showForm() {

    document.myform.style.display = "block";

}

function showProfile() {

    let name = document.myform.name.value;
    let phone = document.myform.phone.value;
    let address = document.myform.address.value;

    if (name == "" || phone == "" || address == "") {

        alert("Please fill all details");

    }

    else {

        alert("Welcome " + name + "! Profile created successfully.");

        document.myform.style.display = "none";

    }

}
