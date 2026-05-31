let students = [];

function addStudent(){

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;

    if(name === "" || age === ""){
        alert("Please fill all fields");
        return;
    }

    students.push({
        name:name,
        age:age
    });

    displayStudents();

    document.getElementById("name").value="";
    document.getElementById("age").value="";
}

function displayStudents(){

    let list = document.getElementById("studentList");

    list.innerHTML="";

    students.forEach((student,index)=>{

        list.innerHTML += `
        <li>
            ${student.name} (${student.age})
            <button onclick="deleteStudent(${index})">
                Delete
            </button>
        </li>
        `;
    });
}

function deleteStudent(index){
    students.splice(index,1);
    displayStudents();
}