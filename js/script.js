var fullNameInput = document.getElementById("fullName");
var phoneInput = document.getElementById("phone");
var emailInput = document.getElementById("email");
var addressInput = document.getElementById("address");
var groupInput = document.getElementById("group");
var notesInput = document.getElementById("notes");
var photoInput = document.getElementById("change-photo");
var contactFavInput = document.getElementById("favorite");
var contactEmergInput = document.getElementById("emergency");
var contactList = [];
var contactFavList = [];
var contactEmergList = [];

if(localStorage.getItem('contactList')){
  contactList = JSON.parse(localStorage.getItem('contactList'));
  displayContactList();
  getFavItems();
  getEmergItems();
  if(contactFavList.length>0){
    displayFavItems();
  }
  else{
    document.getElementById('favoriteList').innerHTML=` <p>No favorites yet</p>`
  }
  if(contactEmergList.length>0){
    displayEmergItems();
  }
  else{
    document.getElementById('emergencylist').innerHTML=`<p>No emergency contacts</p>`

  }
  
  console.log(contactFavList)
  console.log(contactEmergList)
}
else{
  document.getElementById('row').innerHTML=`
     <div class="text-center">
                  <div class="img-nocontact">
                    <i class="fa-solid fa-address-book"></i>
                  </div>
                  <p class="mb-0">No contacts found</p>
                  <p class="get-started">Click "Add Contact" to get started</p>
                </div>
  `
}





// document.getElementById('btnAddContact').addEventListener('click', function() {
  // document.getElementById('addBtn').classList.remove('d-none');
  // document.getElementById('updateBtn').classList.add('d-none');
  // var contactModal = new bootstrap.Modal(document.getElementById('contactModal'));
  // contactModal.show();
 
// });

function AddContact(){
 
  var userContact = {
    userName : fullNameInput.value,
    userPhone : phoneInput.value,
    userEmail : emailInput.value,
    userAdress : addressInput.value,
    userGroup : groupInput.value,
    userNotes : notesInput.value,
    // userPhoto : photoInput.value,
    userFav: contactFavInput.value,
    userEmerg: contactEmergInput.value,
  }
  if(validateInput(fullNameInput.id,fullNameInput.value) && validateInput(phoneInput.id,phoneInput.value) && validateInput(emailInput.id,emailInput.value)){
    if(userContact.userFav){
      contactFavList.push(userContact);
    }
    if(userContact.userEmerg){
      contactEmergList.push(userContact);
    }
    contactList.push(userContact);
    localStorage.setItem('contactList',JSON.stringify(contactList));
    displayContactList(); 
    displayFavItems();
    displayEmergItems(); 
    clearForm();
    const modalEl = document.getElementById('contactModal');
    const modalInstance =
    bootstrap.Modal.getInstance(modalEl) ||
    new bootstrap.Modal(modalEl);

    modalInstance.hide();

    //  var contactModal = new bootstrap.Modal(document.getElementById('contactModal'));
    // contactModal.close();
  }
  
  // console.log(contactList)
  // console.log(contactEmergList)
}


function displayContactList(){
  var cartona =``;
  for(var i=0; i<contactList.length ; i++){
    cartona += `
       <div class="col-sm-6">
                    <div class="card contact-card shadow-sm rounded-4">
                  
                      <!-- Header -->
                      <div class="card-body d-flex gap-3 align-items-start">
                        <!-- Avatar -->
                        <div class="avatar">
                          <!-- لو فيه صورة -->
                          <!-- <img src="img/avatar.jpg" class="rounded-circle" /> -->
                  
                          <!-- لو مفيش صورة -->
                          <div class="avatar-letter">${contactList[i].userName.trim().charAt(0).toUpperCase()}</div>
                        </div>
                  
                        <!-- Info -->
                        <div class="flex-grow-1">
                          <h5 class="mb-1 fw-semibold">${contactList[i].userName}</h5>
                  
                          <div class="d-flex align-items-center gap-2 text-muted small">
                            <i class="fa-solid fa-phone text-primary"></i>
                            <span>${contactList[i].userPhone}</span>
                          </div>
                  
                          <div class="d-flex align-items-center gap-2 small mt-1">
                            <i class="fa-solid fa-envelope text-warning"></i>
                            <span>${contactList[i].userEmail}</span>
                          </div>
                  
                          <div class="d-flex align-items-center gap-2 small mt-1">
                            <i class="fa-solid fa-location-dot text-success"></i>
                            <span>${contactList[i].userAdress}</span>
                          </div>
                  
                          <span class="badge bg-light text-dark mt-2">${contactList[i].userGroup}</span>
                        </div>
                      </div>
                  
                      <!-- Footer -->
                      <div class="card-footer bg-white border-0 d-flex justify-content-between px-3 pb-3">
                  
                        <div class="d-flex gap-2">
                          <button class="btn btn-light btn-sm">
                            <i class="fa-solid fa-phone"></i>
                          </button>
                          <button class="btn btn-light btn-sm">
                            <i class="fa-solid fa-envelope"></i>
                          </button>
                          ${contactList[i].userFav?` <button onClick="toggleFav(${i})" class="btn btn-light btn-sm ">
                            <i style="color:yellow" class="fa-solid fa-star"></i>
                          </button>`:` <button onClick="toggleFav(${i})" class="btn btn-light btn-sm">
                            <i class="fa-regular fa-star"></i>
                          </button>`}
                         ${contactList[i].userEmerg?`<button onClick="toggleEmerg(${i})" class="btn btn-light btn-sm text-danger">
                            <i style="color:red" class="fa-solid fa-heart-pulse"></i>
                          </button>`:`<button onClick="toggleEmerg(${i})" class="btn btn-light btn-sm ">
                            <i class="fa-solid fa-heart-pulse"></i>
                          </button>`}
                          
                        </div>
                  
                        <div class="d-flex gap-2">
                          <button onClick="updateItem(${i})" class="btn btn-light btn-sm text-primary"  data-bs-toggle="modal"
                          data-bs-target="#contactModal">
                            <i class="fa-solid fa-pen"></i>
                          </button>
                          <button onClick="deleteItem(${i})" class="btn btn-light btn-sm text-danger">
                            <i class="fa-solid fa-trash"></i>
                          </button>
                        </div>
                  
                      </div>
                    </div>
                  </div>
    `

  }
  document.getElementById('row').innerHTML=cartona;
  document.getElementById('total-contact').innerHTML=contactList.length;
}

function getFavItems(){
  contactFavList=[];
  for(var i=0;i<contactList.length;i++){
    if(contactList[i].userFav){
      contactFavList.push(contactList[i]);
      console.log(contactList[i].userFav);
    }
  }
 
}
function displayFavItems(){ 
  var cartona=``;
  for(var i=0;i<contactFavList.length;i++){
    cartona+=`
       <div class="contactFav d-flex justify-content-between align-items-start p-1 pb-0">
                  <div class="d-flex gap-2 align-items-start">
                    <div class="d-flex justify-content-center align-items-center fav-box b">${contactFavList[i].userName.trim().charAt(0).toUpperCase()}</div>
                    <div class="fav-text">
                      <h4>${contactFavList[i].userName}</h4>
                      <p>${contactFavList[i].userPhone}</p>
                    </div>
                  </div>
                  <a href="" class="d-flex justify-content-center align-items-center fav-box green">
                    <i class="fa-solid fa-phone"></i>
                  </a>
                </div>
    `
  }
  document.getElementById('favoriteList').innerHTML=cartona;
  document.getElementById('fav-count').innerHTML=contactFavList.length;
}

function getEmergItems(){
  contactEmergList=[];
  for(var i=0;i<contactList.length;i++){
    if(contactList[i].userEmerg){
      contactEmergList.push(contactList[i]);
    }
  }
  
}
function displayEmergItems(){
  var cartona=``;
  for(var i=0;i<contactEmergList.length;i++){
    cartona+=`
       <div class="contactFav d-flex justify-content-between align-items-start p-1 pb-0">
                  <div class="d-flex gap-2 align-items-start">
                    <div class="d-flex justify-content-center align-items-center fav-box b">${contactEmergList[i].userName.trim().charAt(0).toUpperCase()}</div>
                    <div class="fav-text">
                      <h4>${contactEmergList[i].userName}</h4>
                      <p>${contactEmergList[i].userPhone}</p>
                    </div>
                  </div>
                  <a href="" class="d-flex justify-content-center align-items-center fav-box green">
                    <i class="fa-solid fa-phone"></i>
                  </a>
                </div>
    `
  }
  document.getElementById('emergencylist').innerHTML=cartona;
  document.getElementById('emerg-count').innerHTML=contactEmergList.length;
}

function toggleFav(index){
  contactList[index].userFav = !contactList[index].userFav;
  localStorage.setItem('contactList',JSON.stringify(contactList));
  displayContactList(); 
  getFavItems();
  displayFavItems();
  // getEmergItems();
  // displayEmergItems(); 
}

function toggleEmerg(index){
  contactList[index].userEmerg = !contactList[index].userEmerg;
  localStorage.setItem('contactList',JSON.stringify(contactList));
  displayContactList(); 
  // getFavItems();
  // displayFavItems();
  getEmergItems();
  displayEmergItems(); 
}
function deleteItem(index){
  // console.log(index);
  contactList.splice(index,1)
  localStorage.setItem('contactList',JSON.stringify(contactList));
  displayContactList(); 
  getFavItems();
  displayFavItems();
  getEmergItems();
  displayEmergItems(); 
}
var currentIndex;
function updateItem(i){
  currentIndex=i;
  // document.getElementById('addBtn').classList.replace('d-block','d-none');
  document.getElementById('addBtn').classList.add('d-none');
  document.getElementById('updateBtn').classList.remove('d-none');

  // document.getElementById('updateBtn').classList.replace('d-none','d-block');

  fullNameInput.value=contactList[i].userName;
  phoneInput.value=contactList[i].userPhone;
  emailInput.value=contactList[i].userEmail;
  addressInput.value=contactList[i].userAdress;
  groupInput.value=contactList[i].userGroup;
  notesInput.value=contactList[i].userNotes;
  contactFavInput.checked=contactList[i].userFav;
  contactEmergInput.checked=contactList[i].userEmerg;
}
function UpdateContact(){
  var userContact = {
    userName : fullNameInput.value,
    userPhone : phoneInput.value,
    userEmail : emailInput.value,
    userAdress : addressInput.value,
    userGroup : groupInput.value,
    userNotes : notesInput.value,
    // userPhoto : photoInput.value,
    userFav: contactFavInput.value,
    userEmerg: contactEmergInput.value,
  }
  if(validateInput(fullNameInput.id,fullNameInput.value) && validateInput(phoneInput.id,phoneInput.value) && validateInput(emailInput.id,emailInput.value)){
    contactList.splice(currentIndex,1,userContact);
    localStorage.setItem('contactList',JSON.stringify(contactList));
    displayContactList(); 
    getEmergItems();
    getFavItems();
    displayFavItems();
    displayEmergItems(); 
    document.getElementById('addBtn').classList.remove('d-none');
    document.getElementById('updateBtn').classList.add('d-none');
    clearForm();
    const modalEl = document.getElementById('contactModal');
    const modalInstance =
    bootstrap.Modal.getInstance(modalEl) ||
    new bootstrap.Modal(modalEl);

    modalInstance.hide();
  }
  
}

document.getElementById('contactModal').addEventListener("hidden.bs.modal",function(){
  document.getElementById('addBtn').classList.remove('d-none');
  document.getElementById('updateBtn').classList.add('d-none');
  
})
function clearForm(){
  fullNameInput.value=null;
  phoneInput.value=null;
  emailInput.value=null;
  addressInput.value=null;
  groupInput.value=null;
  notesInput.value=null;
  contactFavInput.checked=false;
  contactEmergInput.checked=false;
  fullNameInput.classList.remove('is-invalid');
  phoneInput.classList.remove('is-invalid');
  emailInput.classList.remove('is-invalid');
  fullNameInput.nextElementSibling.classList.replace('d-block','d-none');
  phoneInput.nextElementSibling.classList.replace('d-block','d-none');
  emailInput.nextElementSibling.classList.replace('d-block','d-none');
}

var searchInput= document.getElementById('search-input');
function searchItems(){
  // console.log(searchInput.value);
  var cartona=``;
  for(var i=0;i<contactList.length;i++){
    console.log(contactList[i]);
    if(contactList[i].userName.toLowerCase().includes(searchInput.value.toLowerCase()) || contactList[i].userEmail.toLowerCase().includes(searchInput.value.toLowerCase()) || contactList[i].userPhone.includes(searchInput.value)){
      console.log(contactList[i]);
      cartona += `
       <div class="col-sm-6">
                    <div class="card contact-card shadow-sm rounded-4">
                  
                      <!-- Header -->
                      <div class="card-body d-flex gap-3 align-items-start">
                        <!-- Avatar -->
                        <div class="avatar">
                          <!-- لو فيه صورة -->
                          <!-- <img src="img/avatar.jpg" class="rounded-circle" /> -->
                  
                          <!-- لو مفيش صورة -->
                          <div class="avatar-letter">${contactList[i].userName.trim().charAt(0).toUpperCase()}</div>
                        </div>
                  
                        <!-- Info -->
                        <div class="flex-grow-1">
                          <h5 class="mb-1 fw-semibold">${contactList[i].userName}</h5>
                  
                          <div class="d-flex align-items-center gap-2 text-muted small">
                            <i class="fa-solid fa-phone text-primary"></i>
                            <span>${contactList[i].userPhone}</span>
                          </div>
                  
                          <div class="d-flex align-items-center gap-2 small mt-1">
                            <i class="fa-solid fa-envelope text-warning"></i>
                            <span>${contactList[i].userEmail}</span>
                          </div>
                  
                          <div class="d-flex align-items-center gap-2 small mt-1">
                            <i class="fa-solid fa-location-dot text-success"></i>
                            <span>${contactList[i].userAdress}</span>
                          </div>
                  
                          <span class="badge bg-light text-dark mt-2">${contactList[i].userGroup}</span>
                        </div>
                      </div>
                  
                      <!-- Footer -->
                      <div class="card-footer bg-white border-0 d-flex justify-content-between px-3 pb-3">
                  
                        <div class="d-flex gap-2">
                          <button class="btn btn-light btn-sm">
                            <i class="fa-solid fa-phone"></i>
                          </button>
                          <button class="btn btn-light btn-sm">
                            <i class="fa-solid fa-envelope"></i>
                          </button>
                          ${contactList[i].userFav?` <button onClick="toggleFav(${i})" class="btn btn-light btn-sm ">
                            <i style="color:yellow" class="fa-solid fa-star"></i>
                          </button>`:` <button onClick="toggleFav(${i})" class="btn btn-light btn-sm">
                            <i class="fa-regular fa-star"></i>
                          </button>`}
                         ${contactList[i].userEmerg?`<button onClick="toggleEmerg(${i})" class="btn btn-light btn-sm text-danger">
                            <i style="color:red" class="fa-solid fa-heart-pulse"></i>
                          </button>`:`<button onClick="toggleEmerg(${i})" class="btn btn-light btn-sm ">
                            <i class="fa-solid fa-heart-pulse"></i>
                          </button>`}
                          
                        </div>
                  
                        <div class="d-flex gap-2">
                          <button onClick="updateItem(${i})" class="btn btn-light btn-sm text-primary"  data-bs-toggle="modal"
                          data-bs-target="#contactModal">
                            <i class="fa-solid fa-pen"></i>
                          </button>
                          <button onClick="deleteItem(${i})" class="btn btn-light btn-sm text-danger">
                            <i class="fa-solid fa-trash"></i>
                          </button>
                        </div>
                  
                      </div>
                    </div>
                  </div>
    `
    }
  }
  document.getElementById('row').innerHTML=cartona;
}

var selectedInputs = document.querySelectorAll('.selectedInput');
console.log(selectedInputs);
for(var i=0;i<selectedInputs.length;i++){
  selectedInputs[i].addEventListener('input',function(e){
    var inputId = e.target.id;
    var inputVal = e.target.value;
    console.log(inputId,inputVal);
    validateInput(inputId,inputVal);
  })
}
function validateInput(id,value){
  var regex ={
    fullName: /^[a-zA-Z0-9_-]{3,30}$/,
    phone: /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
    email:/[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/
  }
  var ele = document.getElementById(id);
  console.log(ele);
  
  if(regex[id].test(value)==true){
    ele.classList.add('is-valid');
    ele.classList.remove('is-invalid');
    ele.nextElementSibling.classList.replace('d-block','d-none');
    return true;
    // console.log('valid');    
  }
  else{
    ele.classList.add('is-invalid');
    ele.classList.remove('is-valid');
    ele.nextElementSibling.classList.replace('d-none','d-block');
    return false;
    // console.log('Invalid');
    
  }
}
  





{/* <div class="col-sm-6">
<div class="card contact-card shadow-sm rounded-4">

  <!-- Header -->
  <div class="card-body d-flex gap-3 align-items-start">
    <!-- Avatar -->
    <div class="avatar">
      <!-- لو فيه صورة -->
      <!-- <img src="img/avatar.jpg" class="rounded-circle" /> -->

      <!-- لو مفيش صورة -->
      <div class="avatar-letter">S</div>
    </div>

    <!-- Info -->
    <div class="flex-grow-1">
      <h5 class="mb-1 fw-semibold">Salma Ahmed</h5>

      <div class="d-flex align-items-center gap-2 text-muted small">
        <i class="fa-solid fa-phone text-primary"></i>
        <span>01012345678</span>
      </div>

      <div class="d-flex align-items-center gap-2 small mt-1">
        <i class="fa-solid fa-envelope text-warning"></i>
        <span>salma@gmail.com</span>
      </div>

      <div class="d-flex align-items-center gap-2 small mt-1">
        <i class="fa-solid fa-location-dot text-success"></i>
        <span>Cairo, Egypt</span>
      </div>

      <span class="badge bg-light text-dark mt-2">Family</span>
    </div>
  </div>

  <!-- Footer -->
  <div class="card-footer bg-white border-0 d-flex justify-content-between px-3 pb-3">

    <div class="d-flex gap-2">
      <button class="btn btn-light btn-sm">
        <i class="fa-solid fa-phone"></i>
      </button>
      <button class="btn btn-light btn-sm">
        <i class="fa-solid fa-envelope"></i>
      </button>
      <button class="btn btn-light btn-sm text-warning">
        <i class="fa-solid fa-star"></i>
      </button>
      <button class="btn btn-light btn-sm text-danger">
        <i class="fa-solid fa-heart-pulse"></i>
      </button>
    </div>

    <div class="d-flex gap-2">
      <button class="btn btn-light btn-sm text-primary">
        <i class="fa-solid fa-pen"></i>
      </button>
      <button class="btn btn-light btn-sm text-danger">
        <i class="fa-solid fa-trash"></i>
      </button>
    </div>

  </div>
</div>
</div> */}