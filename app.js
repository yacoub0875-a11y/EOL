let ventes = [];

function ajouterVente() {
    const pompe = document.getElementById('pompe').value;
    const carburant = document.getElementById('carburant').value;
    const indexAvant = Number(document.getElementById('indexAvant').value);
    const indexActuel = Number(document.getElementById('indexActuel').value);
    const prix = Number(document.getElementById('prix').value);
    const diff = indexActuel - indexAvant;
    const montant = diff * prix;

    ventes.push({pompe, carburant, indexAvant, indexActuel, diff, montant});
    afficherVentes();
    calculTotaux();
}

function afficherVentes() {
    const tbody = document.getElementById('listeVentes');
    if(!tbody) return;
    tbody.innerHTML = '';
    ventes.forEach((v, i) => {
        tbody.innerHTML += `<tr>
        <td>${v.pompe}</td><td>${v.carburant}</td><td>${v.indexAvant}</td>
        <td>${v.indexActuel}</td><td>${v.diff}</td><td>${v.montant}</td>
        <td><button onclick="supprimerVente(${i})">Supprimer</button></td>
        </tr>`;
    });
}

function supprimerVente(index) {
    ventes.splice(index,1);
    afficherVentes();
    calculTotaux();
}

function calculTotaux() {
    const totaux = {};
    ventes.forEach(v => {
        if(!totaux[v.carburant]) totaux[v.carburant] = {litres:0,montant:0};
        totaux[v.carburant].litres += v.diff;
        totaux[v.carburant].montant += v.montant;
    });
    const tbody = document.getElementById('totaux');
    if(!tbody) return;
    tbody.innerHTML = '';
    for(const carburant in totaux){
        tbody.innerHTML += `<tr>
        <td>${carburant}</td><td>${totaux[carburant].litres}</td><td>${totaux[carburant].montant}</td>
        </tr>`;
    }
}

function exportCSV(){
    let csv = 'Pompe,Carburant,Index Avant,Index Actuel,Difference,Montant\n';
    ventes.forEach(v=>{
        csv += `${v.pompe},${v.carburant},${v.indexAvant},${v.indexActuel},${v.diff},${v.montant}\n`;
    });
    const blob = new Blob([csv], {type:'text/csv'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ventes.csv';
    a.click();
}
