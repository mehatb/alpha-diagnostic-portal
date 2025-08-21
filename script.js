function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
  document.getElementById(page).style.display = 'block';
}

// Save Appointment
document.getElementById('appointmentForm').addEventListener('submit', function(e){
  e.preventDefault();

  let name = document.getElementById('name').value;
  let phone = document.getElementById('phone').value;
  let testType = document.getElementById('testType').value;
  let date = document.getElementById('date').value;

  let appointment = {name, phone, testType, date};

  let appointments = JSON.parse(localStorage.getItem('appointments')) || [];
  appointments.push(appointment);
  localStorage.setItem('appointments', JSON.stringify(appointments));

  document.getElementById('successMsg').style.display = 'block';
  this.reset();
});

// Admin Login
function loginAdmin() {
  let pin = document.getElementById('adminPin').value;
  if(pin === "2580"){
    document.getElementById('adminContent').style.display = 'block';
    loadAppointments();
  } else {
    alert("❌ Wrong PIN!");
  }
}

// Load Appointments
function loadAppointments(){
  let appointments = JSON.parse(localStorage.getItem('appointments')) || [];
  let table = document.getElementById('appointmentsTable');
  table.innerHTML = "";
  appointments.forEach(a => {
    let row = `<tr>
      <td>${a.name}</td>
      <td>${a.phone}</td>
      <td>${a.testType}</td>
      <td>${a.date}</td>
    </tr>`;
    table.innerHTML += row;
  });
}