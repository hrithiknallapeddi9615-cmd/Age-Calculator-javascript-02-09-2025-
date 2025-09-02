function calculateAge() {
    let dob = document.getElementById("dob").value;
    if (dob === "") {
        document.getElementById("result").innerText = "please select age";
        return
    }

    let birthdate = new Date(dob);
    let today = new Date();
    let age = today.getFullYear() - birthdate.getFullYear();
    let month = today.getMonth() - birthdate.getMonth();
    if (month === 0 || (month < 0 && today.getDate() < birthdate.getDate())) {
        age = age - 1;
    }
    document.getElementById("result").innerText = "your age is"+" "+ age + " years" + " " + month + " month/s old";
}