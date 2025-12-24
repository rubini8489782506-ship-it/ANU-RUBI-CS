function changeText() {
    document.getElementById("title").innerText="Text Changed sucessfully!";
}

function changeColor() {
  document.getElementById("title").style.color="blue"
}

let students=["anu","sowmi","rosini","ranjitha"];

let u1=document.getElementById("studentList");

students.forEach(function(name) {
    let li=document.createElement("li");
    li.innerText=name;
    u1.appendChild(li);
});

               