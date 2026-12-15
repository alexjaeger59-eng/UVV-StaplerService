function leereAdressdaten() {
    document.getElementById('info-auftraggeber').value = '';
    document.getElementById('info-ort').value = '';
    document.getElementById('info-kundennr').value = '';
}


function leerePruefdaten() {
    document.getElementById('info-geraet').value = '';
    document.getElementById('info-seriennr').value = '';
    document.getElementById('info-bs').value = '';
    document.getElementById('info-intern').value = '';
    document.getElementById('info-pruefer').value = '';
    document.getElementById('info-kundennr').value = '';
}


function uebertrageAuftraggeber() {
    const auftraggeber = document.getElementById("info-auftraggeber").value;
    document.getElementById("info-ort").value = auftraggeber;
}


const MessTyp = {
    IO_NIO: "io_nio",
    BEWERTUNG: "bewertung",
    TEXT_ONLY: "text",
    Yes_NO: "Yes_No"
};

const presets = {
    stapler: [
        {
            kategorie: "Sichtprüfung Hubwerk, Fahrantrieb und Bremsen",
            punkte: [
                { id: "5_1", label: "Hubwerk Gabelzinken", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_1_1", label: "Dicke am Gabelknick", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_1_2", label: "Bleibende Verformung", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_1_3", label: "Riss am Knick oder Aufhängung", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_1_4", label: "Ketten", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_1_5", label: "Länge über mind. 6 Teilungen", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_2", label: "Fahrantrieb und Bremsen", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_2_1", label: "Auspuffprüfung bei Dieselfahrzeug", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_2_2", label: "Bremse an Deichsel", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_2_3", label: "Betriebsbremse (Bremsleistung)", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_2_4", label: "Parkbremse (Bremsleistung)", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_2_5", label: "Bremssystem", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_2_6", label: "Räder/Reifen", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" }
            ]
        },
        {
            kategorie: "Elektrische Ausrüstung / Hydraulisches System",
            punkte: [
                { id: "5_3_1", label: "Fahrerrückhaltesystem", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_3_2", label: "Sitzbefestigung", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_3_3", label: "Lenksystem", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_3_4", label: "Bedienelemente/Beschilderung", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_4", label: "Elektrische Ausrüstung", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_4_1", label: "Batteriezustand", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_4_2", label: "Batterie Befestigung", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_4_3", label: "Batteriedaten", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_4_4", label: "Sitzschalter/Abschaltvorrichtung", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_4_5", label: "Notausschalter", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_4_6", label: "Sicherheitstenschalter", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_4_7", label: "Elektrische Verdrahtung", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_4_8", label: "Sicherheitsschalter an Deichsel", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_5", label: "Hydraulisches System", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_5_1", label: "Hubsystem Kriechtest", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_5_2", label: "Neigesystem Kriechtest", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_5_3", label: "Leckage und Beschädigung", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" }
            ]
        },
        {
            kategorie: "Fahrzeugrahmen / Sicherheitsausrüstung",
            punkte: [
                { id: "5_6", label: "Fahrzeugrahmen/Sicherheitsausrüstung", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_6_1", label: "Befestigungspunkte", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_6_3", label: "Anhängerkupplung", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_6_4", label: "Bodenöffnung an Treibgaßstaplern", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_6_5", label: "Haubenverriegelung", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_7", label: "Verschiedenes und Sonderaustattung", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_7_1", label: "Beschilderung", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_7_2", label: "Bedienungsanleitung", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_7_3", label: "Anbaugeräte", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_7_4", label: "Zusatzausrüstung", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_8", label: "Fahrzeug mit hebbaren Fahrerplatz", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_8_1", label: "Sicherheitsfunktion gemäß Prüfliste des Herstellers", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" }
            ]
        }
    ],
    ameise: [
        {
            kategorie: "Deichsel & Steuerung (Ameise)",
            punkte: [
                { id: "A_1_1", label: "Deichsel-Bauchschalter (Auffahrschutz)", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "A_1_2", label: "Deichsel-Rückstellfeder (automatische Bremse)", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "A_1_3", label: "Fahrschalter i.O. (Vorwärts / Rückwärts)", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "A_1_4", label: "Hupe / Akustisches Signal", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" }
            ]
        },
        {
            kategorie: "Fahrwerk & Hydraulik",
            punkte: [
                { id: "A_2_1", label: "Laufrollen & Antriebsrad (Verschleiß/Beschädigung)", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "A_2_2", label: "Hydraulikzylinder Dichtigkeit", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "A_2_3", label: "Hub- und Senkfunktion unter Last", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "A_2_4", label: "Gabelgestänge / Mechanische Gelenke", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "A_2_5", label: "Ketten", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "5_1_6", label: "Länge über mind. 6 Teilungen", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" }
            ]
        },
        {
            kategorie: "Elektrik & Batterie",
            punkte: [
                { id: "A_3_1", label: "Batterienstecker & Kabelbeschädigung", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "A_3_2", label: "Not-Aus-Schalter Funktion", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "A_3_3", label: "Schlüsselschalter / Display", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "A_3_4", label: "Batterie Zustand", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" },
                { id: "A_3_4", label: "Batterie Daten und Befestigung", typ: MessTyp.IO_NIO, zustand: "", kommentar: "" }
                
            ]
        }
    ]
};

let aktuelleDaten = presets.stapler;

/*
function getFormatiertesDatum() {
    const d = new Date();
    const tag = String(d.getDate()).padStart(2, '0');
    const monat = String(d.getMonth() + 1).padStart(2, '0');
    const jahr = String(d.getFullYear()).slice(-2);
    return `${tag}${monat}${jahr}`;
}
*/

/*
function holePruefID() {
    const monteurNr = document.getElementById('info-monteur').value.trim() || '000';
    const datum = getFormatiertesDatum();
    const speicherKey = `uvv_zaehler_${datum}`;
    let zaehler = parseInt(localStorage.getItem(speicherKey) || "0", 10) + 1;
    localStorage.setItem(speicherKey, zaehler);
    const zaehlerFormatiert = String(zaehler).padStart(2, '0');
    return `${monteurNr}-${zaehlerFormatiert}-${datum}`;
}
*/
function getFormatiertesDatum() {
    const datumInput = document.getElementById('pruefdatum')?.value;
    
    let zielDatum;
    
    if (datumInput) {
        // Nutzt das manuell gewählte Datum aus dem Input-Feld
        zielDatum = new Date(datumInput);
    } else {
        // Falls leer: Nutzt das aktuelle Datum
        zielDatum = new Date();
    }

    const jahr = zielDatum.getFullYear();
    const monat = String(zielDatum.getMonth() + 1).padStart(2, '0');
    const tag = String(zielDatum.getDate()).padStart(2, '0');

    return `${tag}${monat}${jahr}`;
}

function holePruefID() {
    const monteurNr = document.getElementById('info-monteur').value.trim() || '000';
    const datum = getFormatiertesDatum();
    
    // Fester Key ohne Datum -> zählt global immer weiter
    const speicherKey = 'uvv_zaehler_global';
    
    let zaehler = parseInt(localStorage.getItem(speicherKey) || "0", 10) + 1;
    localStorage.setItem(speicherKey, zaehler);
    
    // Zähler zweistellig formatieren (z. B. 01, 02, ... 99)
    // Tipp: Falls du mehr als 99 Berichte machst, passe '2' auf '3' an für (001, 002...)
    const zaehlerFormatiert = String(zaehler).padStart(2, '0');
    
    return `${monteurNr}-${zaehlerFormatiert}-${datum}`;
}



function findePruefpunkt(id) {
    for (const kat of aktuelleDaten) {
        const punkt = kat.punkte.find(p => p.id === id);
        if (punkt) return punkt;
    }
    return null;
}

function wechselPreset(presetKey) {
    if (presets[presetKey]) {
        aktuelleDaten = presets[presetKey];
        renderCheckliste();
    }
}

function renderCheckliste() {
    const container = document.getElementById('checklisten-container');
    if (!container) return;

    container.innerHTML = "";

    aktuelleDaten.forEach(kat => {
        const katHeader = document.createElement('h2');
        katHeader.className = "kategorie-titel";
        katHeader.innerText = kat.kategorie;
        container.appendChild(katHeader);

        kat.punkte.forEach(punkt => {
            let buttonsHTML = "";
            switch (punkt.typ) {
                case MessTyp.IO_NIO:
                    buttonsHTML = `
                        <button class="btn-check ${punkt.zustand === 'i.O.' ? 'active' : ''}" onclick="waehleZustand(this, 'i.O.', '${punkt.id}')">i.O.</button>
                        <button class="btn-check ${punkt.zustand === 'n.i.O.' ? 'active' : ''}" onclick="waehleZustand(this, 'n.i.O.', '${punkt.id}')">n.i.O.</button>`;
                    break;
                case MessTyp.Yes_NO:
                    buttonsHTML = `
                        <button class="btn-check ${punkt.zustand === 'Ja' ? 'active' : ''}" onclick="waehleZustand(this, 'Ja', '${punkt.id}')">Ja</button>
                        <button class="btn-check ${punkt.zustand === 'Nein' ? 'active' : ''}" onclick="waehleZustand(this, 'Nein', '${punkt.id}')">Nein</button>`;
                    break;
                case MessTyp.BEWERTUNG:
                    buttonsHTML = `
                        <button class="btn-check ${punkt.zustand === 'Gut' ? 'active' : ''}" onclick="waehleZustand(this, 'Gut', '${punkt.id}')">Gut</button>
                        <button class="btn-check ${punkt.zustand === 'Okay' ? 'active' : ''}" onclick="waehleZustand(this, 'Okay', '${punkt.id}')">Okay</button>
                        <button class="btn-check ${punkt.zustand === 'Mangelhaft' ? 'active' : ''}" onclick="waehleZustand(this, 'Mangelhaft', '${punkt.id}')">Mangelhaft</button>`;
                    break;
            }

            const itemDiv = document.createElement('div');
            itemDiv.className = "check-item";
            itemDiv.innerHTML = `
                <div class="item-header">
                    <span class="item-id">${punkt.id}</span>
                    <span class="item-label">${punkt.label}</span>
                </div>
                <div class="button-group">
                    ${buttonsHTML}
                </div>
                <textarea 
                    class="kommentar-feld" 
                    placeholder="Kommentar..." 
                    oninput="speichereKommentar('${punkt.id}', this.value)"
                >${punkt.kommentar}</textarea>
            `;
            container.appendChild(itemDiv);
        });
    });
}

function speichereKommentar(id, text) {
    const punkt = findePruefpunkt(id);
    if (punkt) punkt.kommentar = text;
}

/*
function waehleZustand(button, wert, id) {
    const punkt = findePruefpunkt(id);
    if (punkt) {
        punkt.zustand = wert;
    }

    const elternElement = button.parentElement;
    const alleButtonsInDieserGruppe = elternElement.querySelectorAll('.btn-check');
    alleButtonsInDieserGruppe.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
}
*/

function waehleZustand(button, wert, id) {
    const punkt = findePruefpunkt(id);
    if (!punkt) return;

    // Wenn derselbe Wert erneut angeklickt wird -> Abwählen
    if (punkt.zustand === wert) {
        punkt.zustand = "";
        button.classList.remove('active');
    } else {
        // Andernfalls neuen Wert setzen
        punkt.zustand = wert;
        const elternElement = button.parentElement;
        const alleButtonsInDieserGruppe = elternElement.querySelectorAll('.btn-check');
        alleButtonsInDieserGruppe.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
    }
}




// Initialisierung der Signature Pads
let canvasPruefer = document.getElementById('signature-pad-pruefer');
let canvasKunde = document.getElementById('signature-pad-kunde');

let padPruefer = new SignaturePad(canvasPruefer);
let padKunde = new SignaturePad(canvasKunde);

function clearSignature(wer) {
    if (wer === 'pruefer') padPruefer.clear();
    if (wer === 'kunde') padKunde.clear();
}

function generierePDF() {

    if (document.activeElement) {
        document.activeElement.blur();
    }

    const doc = new jspdf.jsPDF();
    
// Logo oben rechts auf das PDF zeichnen
    if (typeof LOGO_BASE64 !== 'undefined' && LOGO_BASE64.startsWith('data:image')) {
        doc.addImage(LOGO_BASE64, 'PNG', 170, 8, 25, 15);
    }

    const auftraggeber = document.getElementById('info-auftraggeber').value.split('\n');
    const ort = document.getElementById('info-ort').value.split('\n');
    const geraet = document.getElementById('info-geraet').value || '';
    const seriennr = document.getElementById('info-seriennr').value || '';
    const bs = document.getElementById('info-bs').value || '';
    const intern = document.getElementById('info-intern').value || '';
    const pruefer = document.getElementById('info-pruefer').value || '';
    const pruefID = "U " + holePruefID();
    const heuteDatum = new Date().toLocaleDateString('de-DE');

    const statusGeraet = document.querySelector('input[name="status_geraet"]:checked')?.value;
    const hatAltMaengel = document.getElementById("alt_maengel_vorjahr")?.checked;
    const statusMaengel = document.querySelector('input[name="status_maengel"]:checked')?.value;
    const statusPlakette = document.querySelector('input[name="status_plakette"]:checked')?.value;

    //Date
    const terminInput = document.getElementById('naechsterPrueftermin')?.value || '';


    doc.setFont("helvetica", "normal");

    // 1. Hauptüberschrift
    doc.setFontSize(14);
    doc.text("Leistungsnachweis zur wiederkehrenden Prüfung FEM 4.004, Abschnitt 5", 9, 15);

    // 2. Kasten Auftraggeber
    doc.rect(14, 22, 88, 30);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("Auftraggeber", 16, 27);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    let yPos = 32;
    auftraggeber.forEach(line => { doc.text(line, 16, yPos); yPos += 4; });

    // 3. Kasten Ausführungsort
    doc.rect(106, 22, 90, 30);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("Ausführungsort", 108, 27);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    yPos = 32;
    ort.forEach(line => { doc.text(line, 108, yPos); yPos += 4; });

    // 4. Kasten Prüfbericht Nr.
    doc.rect(14, 57, 35, 12);
    doc.setFontSize(8);
    doc.setFont("helvetica", "bold");
    doc.text("Prüfbericht Nr.", 16, 61);
    doc.setFont("helvetica", "normal");
    doc.text(pruefID, 16, 66);

    // Datum rechts oben
    doc.text(heuteDatum, 196, 61, { align: "right" });

    // 5. Stammdaten Auflistung
    let startY = 77;
    doc.setFontSize(9);
    
    const labelX = 14;
    const valX = 45;

    doc.text("Hersteller/Typ", labelX, startY);     doc.text(geraet, valX, startY);
    doc.text("Serien-Nr./Baujahr", labelX, startY+5); doc.text(seriennr, valX, startY+5);
    doc.text("Betriebsstd.", labelX, startY+10);    doc.text(bs, valX, startY+10);
    doc.text("Interne Nr.", labelX, startY+15);    doc.text(intern, valX, startY+15);
    doc.text("Prüfer", labelX, startY+20);        doc.text(pruefer, valX, startY+20);

    function drawCheckbox(x, y, label, isChecked) {
        doc.rect(x, y - 3, 3.5, 3.5);
        if (isChecked) {
            doc.setFont("helvetica", "bold");
            doc.text("X", x + 0.8, y - 0.3);
            doc.setFont("helvetica", "normal");
        }
        doc.text(label, x + 5, y);
    }

    // 6. Status Gerät
    let checkY = startY + 30;
    doc.setFont("helvetica", "bold");
    doc.text("Das Gerät ist aus sicherheitstechnischen Gründen:", 14, checkY);
    doc.setFont("helvetica", "normal");

    checkY += 6;
    drawCheckbox(14, checkY, "Betriebsbereit", statusGeraet === "betriebsbereit");
    drawCheckbox(55, checkY, "bedingt Betriebsbereit", statusGeraet === "bedingt");
    drawCheckbox(105, checkY, "sofort still zu legen", statusGeraet === "stilllegen");
    //drawCheckbox(148, checkY, "Nicht behobene Mängel aus Vorjahr", statusGeraet === "vorjahr");

    drawCheckbox(148, checkY, "Nicht behobene Mängel aus Vorjahr", hatAltMaengel);


    
    
    // 7. Mängelbeseitigung
    checkY += 12;
    doc.setFont("helvetica", "bold");
    doc.text("Mängelbeseitigung durch:", 14, checkY);
    doc.setFont("helvetica", "normal");

    checkY += 6;
    drawCheckbox(14, checkY, "Keine Mängel", statusMaengel === "keine");
    drawCheckbox(55, checkY, "geringfügige Mängel", statusMaengel === "gering");
    drawCheckbox(105, checkY, "sofortige Reparatur", statusMaengel === "sofort");
    drawCheckbox(148, checkY, "Reparaturauftrag", statusMaengel === "auftrag");

    // Zweite Zeile
    checkY += 6;
    drawCheckbox(14, checkY, "Angebot", statusMaengel === "angebot");




    // 8. Prüfplakette
    checkY += 12;
    doc.setFont("helvetica", "bold");
    doc.text("Prüfplakette:", 14, checkY);
    doc.setFont("helvetica", "normal");

    checkY += 6;
    drawCheckbox(14, checkY, "Prüfplakette angebracht", statusPlakette === "angebracht");
    drawCheckbox(55, checkY, "Prüfplakette nicht angebracht", statusPlakette === "nicht_angebracht");

    // 9. Tabelle
    let tableStartY = checkY + 10;
    const tableData = [];

    aktuelleDaten.forEach(kat => {
        tableData.push([
            { content: kat.kategorie, colSpan: 5, styles: { fillColor: [240, 240, 240], textColor: [0, 0, 0], fontStyle: 'bold' } }
        ]);

        kat.punkte.forEach(p => {
            tableData.push([
                p.id, 
                p.label, 
                p.zustand === "i.O." ? "X" : "", 
                p.zustand === "n.i.O." ? "X" : "", 
                p.kommentar
            ]);
        });
    });

    doc.autoTable({
        startY: tableStartY,
        head: [['Nr.', 'Prüfpunkt', 'i.O.', 'n.i.O.', 'Bemerkung']],
        body: tableData,
        theme: 'grid',
        headStyles: { fillColor: [220, 220, 220], textColor: 0 },
        columnStyles: {
            0: { cellWidth: 15 },
            1: { cellWidth: 73 }, 
            2: { cellWidth: 12, halign: 'center' },
            3: { cellWidth: 12, halign: 'center' },
            4: { cellWidth: 70 }  
        },
        styles: { fontSize: 8, cellPadding: 1.5, overflow: 'linebreak' }
    });

//-------------------------

// 9.5. Kasten für Nächsten Prüftermin (unter der Tabelle)
    
    let NaechsterTermin = '';

    if (terminInput) {
        const [jahr, monat, tag] = terminInput.split('-');
        NaechsterTermin = `${tag}.${monat}.${jahr}`;
    }


    let terminY = doc.lastAutoTable.finalY + 5;
    
    // Prüfen, ob für den Kasten noch Platz auf der Seite ist, sonst neue Seite
    if (terminY > 240) {
        doc.addPage();
        terminY = 20;
    }

    // Kasten zeichnen (X: 14, Y: terminY, Breite: 70, Höhe: 12)
    doc.rect(14, terminY, 70, 12);
    doc.setFontSize(8);
    doc.setFont("helvetica", "bold");
    doc.text("Nächster Prüftermin:", 16, terminY + 4);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(NaechsterTermin, 16, terminY + 9);

    let finalY = terminY + 18;
    if (finalY > 250) {
        doc.addPage();
        finalY = 20;
    }

//---------------------------


    // 10. Unterschriften im PDF
    //let finalY = doc.lastAutoTable.finalY + 15;
    //if (finalY > 250) {
        //doc.addPage();
        //finalY = 20;
    //}

    const namePruefer = document.getElementById("name-pruefer")?.value || "";
    const nameKunde = document.getElementById("name-kunde")?.value || "";

    doc.setFontSize(9);
    if (!padPruefer.isEmpty()) {
        doc.text("Unterschrift Prüfer:", 14, finalY);
        doc.addImage(padPruefer.toDataURL(), 'PNG', 14, finalY + 2, 40, 12);
    } else {
        doc.text("Unterschrift Prüfer: _____________________", 14, finalY);
    }

    if (namePruefer) {
        doc.setFont("helvetica", "italic");
        doc.text(`${namePruefer}`, 14, finalY + 18);
        doc.setFont("helvetica", "normal");
    }

    if (!padKunde.isEmpty()) {
        doc.text("Unterschrift Kunde:", 110, finalY);
        doc.addImage(padKunde.toDataURL(), 'PNG', 110, finalY + 2, 40, 12);
    } else {
        doc.text("Unterschrift Kunde: _____________________", 110, finalY);
    }

    if (nameKunde) {
        doc.setFont("helvetica", "italic");
        doc.text(`${nameKunde}`, 110, finalY + 18);
        doc.setFont("helvetica", "normal");
    }

    // -----------------------------------------------------------
    // IMPRESSUM / FUSSZEILE AUF JEDER SEITE ERZEUGEN
    // -----------------------------------------------------------
    const pageCount = doc.internal.getNumberOfPages();

    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        
        const pageHeight = doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
        const pageWidth = doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
        
        // Dünne Trennlinie über der Fußzeile
        doc.setDrawColor(200, 200, 200);
        doc.setLineWidth(0.3);
        doc.line(14, pageHeight - 15, pageWidth - 14, pageHeight - 15);

        // Impressum-Text
        doc.setFont("helvetica", "bold");
        doc.setFontSize(7);
        doc.setTextColor(100, 100, 100);

        const impressumText = "Hellmann Gabelstapler-Service GmbH | Werfer-Str. 171 | 32257 Bünde | E-Mail: info@hellmann-gabelstapler.de";
        
        // Text zentriert ganz unten platzieren
        doc.text(impressumText, pageWidth / 2, pageHeight - 10, { align: "center" });
        
        // Optional: Seitenzahl rechts unten
        doc.setFont("helvetica", "normal");
        doc.text(`Seite ${i} von ${pageCount}`, pageWidth - 14, pageHeight - 10, { align: "right" });
    }

    doc.save(`UVV_Bericht_${geraet.replace(/\s+/g, '_') || 'Geraet'}.pdf`);

    setTimeout(() => {
        window.focus();
    }, 100);

}

// App initialisieren
renderCheckliste();


// Fix für iOS: Tastatur-Freeze nach dem Einfügen aus der Zwischenablage / Kontakten
document.addEventListener('paste', (event) => {
    const zielElement = event.target;
    
    if (zielElement.tagName === 'INPUT' || zielElement.tagName === 'TEXTAREA') {
        setTimeout(() => {
            zielElement.blur();
            zielElement.focus();
        }, 50);
    }
});

// Saving system 


// ============================================================
// ENTWÜRFE SPEICHERN / LADEN
// ============================================================

const ENTWURF_STORAGE_KEY = 'uvv_entwuerfe';


// ------------------------------------------------------------
// ENTWURF SPEICHERN
// ------------------------------------------------------------

function speichereEntwurf() {

    // Alle normalen Formularfelder einsammeln
    const formular = {};

    document.querySelectorAll('input, textarea, select').forEach(element => {

        // Unsere Entwurf-Auswahl selbst nicht speichern
        if (element.id === 'entwurf-select') {
            return;
        }

        // Radio-Buttons nur speichern, wenn ausgewählt
        if (element.type === 'radio') {

            if (element.checked) {
                formular[element.name] = element.value;
            }

            return;
        }

        // Checkboxen
        if (element.type === 'checkbox') {

            formular[element.id] = element.checked;

            return;
        }

        // Normale Inputs, Textareas und Selects
        if (element.id) {
            formular[element.id] = element.value;
        }
    });


    // --------------------------------------------------------
    // KOMPLETTEN PRÜFSTAND KOPIEREN
    // --------------------------------------------------------

    const pruefdaten = JSON.parse(JSON.stringify(aktuelleDaten));


    // --------------------------------------------------------
    // SIGNATUREN SPEICHERN
    // --------------------------------------------------------

    let signaturPruefer = null;
    let signaturKunde = null;

    if (typeof padPruefer !== 'undefined' && padPruefer) {
        if (!padPruefer.isEmpty()) {
            signaturPruefer = padPruefer.toDataURL();
        }
    }

    if (typeof padKunde !== 'undefined' && padKunde) {
        if (!padKunde.isEmpty()) {
            signaturKunde = padKunde.toDataURL();
        }
    }


    // --------------------------------------------------------
    // PRESET SPEICHERN
    // --------------------------------------------------------

    const preset =
        document.getElementById('preset-select')?.value || 'stapler';


    // --------------------------------------------------------
    // ENTWURF ERSTELLEN
    // --------------------------------------------------------

    const entwurf = {

        id: 'entwurf_' + Date.now(),

        erstelltAm: new Date().toISOString(),

        preset: preset,

        formular: formular,

        pruefdaten: pruefdaten,

        signaturPruefer: signaturPruefer,

        signaturKunde: signaturKunde
    };


    // --------------------------------------------------------
    // BISHERIGE ENTWÜRFE LADEN
    // --------------------------------------------------------

    let entwuerfe = [];

    try {

        entwuerfe = JSON.parse(
            localStorage.getItem(ENTWURF_STORAGE_KEY) || '[]'
        );

        if (!Array.isArray(entwuerfe)) {
            entwuerfe = [];
        }

    } catch (fehler) {

        console.error('Fehler beim Lesen der Entwürfe:', fehler);

        entwuerfe = [];
    }


    // --------------------------------------------------------
    // NEUEN ENTWURF HINZUFÜGEN
    // --------------------------------------------------------

    entwuerfe.push(entwurf);


    // --------------------------------------------------------
    // SPEICHERN
    // --------------------------------------------------------

    try {

        localStorage.setItem(
            ENTWURF_STORAGE_KEY,
            JSON.stringify(entwuerfe)
        );

    } catch (fehler) {

        console.error('Fehler beim Speichern des Entwurfs:', fehler);

        alert(
            'Der Entwurf konnte nicht gespeichert werden.\n\n' +
            'Möglicherweise ist der Speicher des Browsers voll.'
        );

        return;
    }


    // Dropdown aktualisieren
    aktualisiereEntwurfListe();


    alert('Entwurf wurde erfolgreich gespeichert.');
}



// ------------------------------------------------------------
// ENTWURF-LISTE AKTUALISIEREN
// ------------------------------------------------------------

function aktualisiereEntwurfListe() {

    const select = document.getElementById('entwurf-select');

    if (!select) {
        return;
    }


    let entwuerfe = [];

    try {

        entwuerfe = JSON.parse(
            localStorage.getItem(ENTWURF_STORAGE_KEY) || '[]'
        );

        if (!Array.isArray(entwuerfe)) {
            entwuerfe = [];
        }

    } catch (fehler) {

        console.error('Fehler beim Laden der Entwurfsliste:', fehler);

        return;
    }


    // Liste leeren
    select.innerHTML =
        '<option value="">-- Entwurf auswählen --</option>';


    // Entwürfe eintragen
    entwuerfe.forEach((entwurf, index) => {

        const option = document.createElement('option');

        option.value = entwurf.id;


        // Einen sinnvollen Namen für den Entwurf erzeugen

        let geraet = '';
        let seriennummer = '';

        if (entwurf.formular) {

            geraet =
                entwurf.formular['info-geraet'] || '';

            seriennummer =
                entwurf.formular['info-seriennr'] || '';
        }


        let datum = '';

        if (entwurf.erstelltAm) {

            const d = new Date(entwurf.erstelltAm);

            datum = d.toLocaleString('de-DE');
        }


        let text = '';

        if (geraet && seriennummer) {

            text =
                `${geraet} – ${seriennummer} (${datum})`;

        } else if (geraet) {

            text =
                `${geraet} (${datum})`;

        } else {

            text =
                `Entwurf ${index + 1} (${datum})`;
        }


        option.textContent = text;

        select.appendChild(option);
    });
}



// ------------------------------------------------------------
// ENTWURF LADEN
// ------------------------------------------------------------

function ladeGewaehltenEntwurf() {

    const select =
        document.getElementById('entwurf-select');

    if (!select) {
        return;
    }


    const entwurfId = select.value;


    if (!entwurfId) {

        alert('Bitte zuerst einen Entwurf auswählen.');

        return;
    }


    // Entwürfe aus LocalStorage laden

    let entwuerfe = [];

    try {

        entwuerfe = JSON.parse(
            localStorage.getItem(ENTWURF_STORAGE_KEY) || '[]'
        );

    } catch (fehler) {

        console.error('Fehler beim Lesen der Entwürfe:', fehler);

        alert('Die gespeicherten Entwürfe konnten nicht gelesen werden.');

        return;
    }


    // Gewählten Entwurf suchen

    const entwurf =
        entwuerfe.find(e => e.id === entwurfId);


    if (!entwurf) {

        alert('Der ausgewählte Entwurf wurde nicht gefunden.');

        return;
    }


    // --------------------------------------------------------
    // FORMULARWERTE WIEDERHERSTELLEN
    // --------------------------------------------------------

    if (entwurf.formular) {

        Object.entries(entwurf.formular).forEach(
            ([key, value]) => {

                // Radio-Button
                const radios =
                    document.querySelectorAll(
                        `input[type="radio"][name="${key}"]`
                    );


                if (radios.length > 0) {

                    radios.forEach(radio => {

                        radio.checked =
                            radio.value === value;

                    });

                    return;
                }


                // Normales Element über ID
                const element =
                    document.getElementById(key);


                if (!element) {
                    return;
                }


                // Checkbox
                if (element.type === 'checkbox') {

                    element.checked = !!value;

                    return;
                }


                // Alles andere
                element.value =
                    value ?? '';
            }
        );
    }


    // --------------------------------------------------------
    // PRÜFDATEN WIEDERHERSTELLEN
    // --------------------------------------------------------

    if (entwurf.pruefdaten) {

        // Wichtig:
        // Nicht direkt auf den gespeicherten Datensatz zeigen,
        // sondern eine Kopie erstellen.

        aktuelleDaten =
            JSON.parse(
                JSON.stringify(entwurf.pruefdaten)
            );


        // Checkliste neu zeichnen
        renderCheckliste();
    }


    // --------------------------------------------------------
    // PRESET AUSWÄHLEN
    // --------------------------------------------------------

    if (entwurf.preset) {

        const presetSelect =
            document.getElementById('preset-select');

        if (presetSelect) {

            presetSelect.value =
                entwurf.preset;
        }
    }


    // --------------------------------------------------------
    // PRÜFER-SIGNATUR
    // --------------------------------------------------------

    if (
        entwurf.signaturPruefer &&
        typeof padPruefer !== 'undefined' &&
        padPruefer
    ) {

        padPruefer.fromDataURL(
            entwurf.signaturPruefer
        );
    }


    // --------------------------------------------------------
    // KUNDEN-SIGNATUR
    // --------------------------------------------------------

    if (
        entwurf.signaturKunde &&
        typeof padKunde !== 'undefined' &&
        padKunde
    ) {

        padKunde.fromDataURL(
            entwurf.signaturKunde
        );
    }

// --------------------------------------------------------
// GELADENEN ENTWURF AUS DER TEMPORÄREN ABLAGE ENTFERNEN
// --------------------------------------------------------

entwuerfe = entwuerfe.filter(
    e => e.id !== entwurfId
);

localStorage.setItem(
    ENTWURF_STORAGE_KEY,
    JSON.stringify(entwuerfe)
);

// Dropdown aktualisieren
aktualisiereEntwurfListe();






    alert('Entwurf wurde geladen.');
}



// ------------------------------------------------------------
// BEIM START DER APP: ENTWÜRFE IN DROPDOWN LADEN
// ------------------------------------------------------------

document.addEventListener('DOMContentLoaded', function () {

    aktualisiereEntwurfListe();

});





const LOGO_BASE64 = "data:image/jpeg;base64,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";