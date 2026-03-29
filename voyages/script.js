document.getElementById('reservationForm').addEventListener('submit', function(e){
    e.preventDefault();

    const reservation = {
        destination: document.getElementById('destination').value,
        nom: document.getElementById('nom').value,
        cin: document.getElementById('cin').value,
        date: document.getElementById('date').value,
        vol: document.getElementById('vol').value,
        tel: document.getElementById('tel').value
    };
    let reservations = JSON.parse(localStorage.getItem('reservations')) || [];
    reservations.push(reservation);
    localStorage.setItem('reservations', JSON.stringify(reservations));
    alert('Réservation enregistrée !');
    this.reset();
});