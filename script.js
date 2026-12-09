
const appointmentForm = document.getElementById("appointmentForm");

if (appointmentForm) {
    appointmentForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const inputs = appointmentForm.querySelectorAll("input, select");

        const appointment = {
            name: inputs[0].value,
            phone: inputs[1].value,
            service: inputs[2].value,
            date: inputs[3].value,
            status: "Bekliyor"
        };

        const appointments = JSON.parse(
            localStorage.getItem("appointments") || "[]"
        );

        appointments.push(appointment);

        localStorage.setItem(
            "appointments",
            JSON.stringify(appointments)
        );

        alert("Randevu talebiniz başarıyla kaydedildi!");

        appointmentForm.reset();
    });
}
