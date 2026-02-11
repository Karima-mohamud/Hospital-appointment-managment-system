// stores data 
let appointments = []
// set date to the current date
let dateupdate = new Date().toISOString().split("T")[0]
document.getElementById("date").min = dateupdate
// selecting elements
let form = document.getElementById("form")
form.addEventListener("submit" ,function(e){
    e.preventDefault()
let name = document.getElementById("name").value.trim();
let age = document.getElementById("age").value;
let phone = document.getElementById("phone").value;
let select = document.getElementById("select").value;
let date = document.getElementById("date").value;
let time = document.getElementById("time").value;
let message = document.getElementById("message");
let gender = ""
let genders = document.getElementsByName("gender");
for(let i = 0; i <genders.length ;i++){
    if(genders[i].checked){
        gender = genders[i].value
        break;
    }
}
// input validation
if(name === "" || age ==="" || phone === "" || select === "" || date === "" ||
    time === "" || gender === ""){
        message.style.color = "red"
        message.textContent = "Please fill all the fields"
        return;
    }
// name validation
if(!/^[A-Za-z\s]+$/.test(name)){
     message.style.color = "red"
     message.textContent = "Name must contain only letters"
     return;
}
// age validation
if(age<=0){
    message.style.color = "red"
    message.textContent = "Age must be greater than 0  "
    return;
}
if(isNaN(phone)){
    message.style.color = "red"
    message.textContent = "Phone number must be only numbers"
    return;
}
if(phone.length < 8){
    message.style.color = "red"
    message.textContent = "Phone number is too short"
    return;
}
// prevent dublicate appointment
for(let i =0 ; i < appointments.length ; i++){
    if(appointments[i].date === date && appointments[i].select === select && appointments[i].time === time){
        message.style.color = "red"
        message.textContent = "This appointment is already booked"
        return;
    }
}
// create an object
let properties = {
    name,
    gender,
    age,
    phone,
    select,
    date,
    time,
};
appointments.push(properties)
display()
message.style.color = "green"
message.textContent = "The appointment booked successfully!"
form.reset()
})

// dispaly 
function display(){
    let list =document.getElementById("list")
    list.innerHTML =""
    for(let i =0 ; i< appointments.length ; i++){
        let li = document.createElement("li")
        li.textContent = 
        "name: "+appointments[i].name+" | "+
        "gender: "+appointments[i].gender+" | "+
        "age: "+appointments[i].age+" | "+
        "Phone number: "+appointments[i].phone+" | "+
        "Doctor: "+appointments[i].select+" | "+
        "Date: "+appointments[i].date+" | "+
        "Time: "+appointments[i].time
        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", function(){
                editAppointment(i);
        
    });


        let btn =document.createElement("button")
        btn.textContent = "Delete"
        btn.addEventListener("click",()=>{
            appointments.splice(i,1)
            display()
        })

        li.appendChild(editBtn);
        li.appendChild(btn)
        list.appendChild(li)
    }
}


function editAppointment(index){

    let appointment = appointments[index];

    document.getElementById("name").value = appointment.name;
    document.getElementById("age").value = appointment.age;
    document.getElementById("phone").value = appointment.phone;
    document.getElementById("select").value = appointment.select;
    document.getElementById("date").value = appointment.date;
    document.getElementById("time").value = appointment.time;

    let genders = document.getElementsByName("gender");
    for(let i = 0; i < genders.length; i++){
        if(genders[i].value === appointment.gender){
            genders[i].checked = true;
        }
    }

    appointments.splice(index,1);
    display();
}








