$(document).ready(function () {
  // Al hacer clic en "Reservar"
  $(".btn-reservar").click(function () {
    const pelicula = $(this).data("pelicula");
    $("#pelicula").val(pelicula);
    $("#modalReserva").modal("show");
  });

  // Confirmar reserva
  $("#btnConfirmar").click(function () {
    const pelicula = $("#pelicula").val();
    const horario = $("#horario").val();
    const asientos = $("#asientos").val();
    const titular = $("#titular").val();

    if (!pelicula || !horario || !asientos || !titular) {
      alert("Por favor completa todos los campos requeridos.");
      return;
    }

    // Confirmación visual (simulada)
    $("#modalReserva").modal("hide");
    alert(`🎟️ Reserva confirmada:\n\nPelícula: ${pelicula}\nHorario: ${horario}\nAsientos: ${asientos}\nA nombre de: ${titular}`);
  });
});
