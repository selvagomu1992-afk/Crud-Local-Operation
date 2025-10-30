function validationform(){
   var Name=document.getElementById("name").value;
   var Age=document.getElementById("age").value;
   var Address=document.getElementById("address").value;
   var Email=document.getElementById("email").value;

   if(Name==""){
      alert("Name Is Required");
      return false;
   }

   if(Age==""){
      alertt("Age Is Required");
      return false;
   }
   else if(Age < 1){
      alert("Age Must Zero or More Then Zero")
   }

   if(Address==""){
      alertt("Address Is Required");
      return false;
   }

   if(Email==""){
      alertt("Email Is Required");
      return false;
   }
   else if(!Email.includes("@")){
      alertt("Invalid email address");
      return false;
   }
   return true;
}

function showData(){
   var peopleList;
   if(localStorage.getItem("peopleList") == null){
      peopleList = [];
   }
   else{
      peopleList = JSON.parse(localStorage.getItem("peopleList"));
   }
   var html="";

   peopleList.forEach(function(element,index){
      html += "<tr>";
      html += "<td>" + element.Name + "</td>";
      html += "<td>" + element.Age + "</td>";
      html += "<td>" + element.Address + "</td>";
      html += "<td>" + element.Email + "</td>";
      html += '<td><button onclick="deleteData('+index+')"class="btn btn-danger">Delete</button><button onclick="updateData('+index+')"class="btn btn-warning m-2">Edit</button></td>';
              
      html += "<tr>";             
   });
   document.querySelector("#crudTable tbody").innerHTML = html;
}
// Load all data when document or 
document.onload = showData();


function AddData(){
   if(validationform() == true){
   var Name=document.getElementById("name").value;
   var Age=document.getElementById("age").value;
   var Address=document.getElementById("address").value;
   var Email=document.getElementById("email").value;

   var peopleList;
   if(localStorage.getItem("peopleList") == null){
      peopleList = [];
   }
   else{
      peopleList = JSON.parse(localStorage.getItem("peopleList"))
   }
   peopleList.push({
      Name : Name,
      Age : Age,
      Address : Address,
      Email : Email,

   });
   localStorage.setItem("peopleList", JSON.stringify(peopleList));
   showData();
   document.getElementById("name").value="";
   document.getElementById("age").value="";
   document.getElementById("address").value="";
   document.getElementById("email").value="";
   }
}

// Function Detele Data
function deleteData(index){
   var peopleList;
   if(localStorage.getItem("peopleList") == null){
      peopleList = [];
   }
   else{
      peopleList = JSON.parse(localStorage.getItem("peopleList"));
   }
   peopleList.splice(index, 1);
   localStorage.setItem("peopleList",JSON.stringify(peopleList));
   showData();
}

// Function Update/Edit Data Local Srorage

function updateData(index){
   document.getElementById("submit").style.display = "none";
   document.getElementById("update").style.display = "block";
   var peopleList;
   if(localStorage.getItem("peopleList") == null){
      peopleList = [];
   }
   else{
      peopleList = JSON.parse(localStorage.getItem("peopleList"));
   }
   document.getElementById("name").value = peopleList[index].Name;
   document.getElementById("age").value = peopleList[index].Age;
   document.getElementById("address").value = peopleList[index].Address;
   document.getElementById("email").value = peopleList[index].Email;

   document.querySelector("#update").onclick = function(){
      if(validationform()==true){
         peopleList[index].Name = document.getElementById("name").value;
         peopleList[index].Age = document.getElementById("age").value;
         peopleList[index].Address = document.getElementById("address").value;
         peopleList[index].Email = document.getElementById("email").value;

         localStorage.setItem("peopleList",JSON.stringify(peopleList));
         showData();
         document.getElementById("name").value="";
         document.getElementById("age").value="";
          document.getElementById("address").value="";
         document.getElementById("email").value="";

         document.getElementById("submit").style.display = "block";
   document.getElementById("update").style.display = "none";
      }
   }
}
