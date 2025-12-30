const table = document.querySelector("table tbody");
const rows = Array.from(table.rows);

function filtrerPoste() {
    const input = document.getElementById("recherchePoste").value.toLowerCase();
    rows.forEach(row => {
        const poste = row.cells[0].textContent.toLowerCase();
        row.style.display = poste.includes(input) ? "" : "none";
    });
}
