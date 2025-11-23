



const myModal = document.getElementById('myModal')
const myInput = document.getElementById('myInput')

myModal.addEventListener('shown.bs.modal', () => {
  myInput.focus()
})


var bm;
function signIn() {
  var m = document.getElementById("signInModal");
  bm = new bootstrap.Modal(m);
  bm.show();
}




