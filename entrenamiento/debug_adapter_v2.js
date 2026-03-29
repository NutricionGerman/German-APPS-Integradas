
const fs = require('fs');

// Read the actual file from disk
const rawData = fs.readFileSync('rutina 5 dias.json', 'utf8');
const jsonData = JSON.parse(rawData);

// Paste the EXACT function from APPGESTOR.html
function convertirJsonCompletoAPlanInterno(jsonData) {
    const numSemanas = parseInt(jsonData.config?.semanas) || parseInt(jsonData.semanas) || 1;
    const planInterno = {
        nombrePlan: jsonData.nombre || "Plan Personalizado",
        semanas: []
    };

    const mapDias = { "L": "Lunes", "Ma": "Martes", "Mi": "Miércoles", "J": "Jueves", "V": "Viernes", "S": "Sábado", "D": "Domingo" };

    // 1. Crear estructura vacía
    for (let s = 0; s < numSemanas; s++) {
        const semanaObj = { numeroSemana: s + 1, dias: {} };
        Object.values(mapDias).forEach(nombreDia => {
            semanaObj.dias[nombreDia] = { ejercicios: [], tiempoEstimado: 0 };
        });
        planInterno.semanas.push(semanaObj);
    }

    // 2. Rellenar datos
    if (jsonData.ejercicios) {
        Object.keys(jsonData.ejercicios).forEach(musculoId => {
            const semanasMusculo = jsonData.ejercicios[musculoId];
            // Si es array (formato viejo) o objeto (formato nuevo), intentamos adaptarnos
            const listaSemanas = Array.isArray(semanasMusculo) ? semanasMusculo : Object.keys(semanasMusculo);

            listaSemanas.forEach((val, keyOrIndex) => {
                // Manejo flexible de índices dependiendo de si es array u objeto
                const sIndex = Array.isArray(semanasMusculo) ? keyOrIndex : parseInt(val);
                const diasData = Array.isArray(semanasMusculo) ? val : semanasMusculo[val];

                if (sIndex >= numSemanas || !diasData) return;

                Object.keys(diasData).forEach(diaCode => {
                    const nombreDia = mapDias[diaCode];
                    if (!nombreDia) return;

                    const listaEjercicios = diasData[diaCode];
                    if (!Array.isArray(listaEjercicios)) return;

                    listaEjercicios.forEach((ej, idx) => {
                        const totalSeries = parseInt(ej.seriesAsignadas) || 1;
                        const baseId = ej.id || (ej.nombre ? ej.nombre.replace(/\s+/g, '') : `ej_${Math.random().toString(36).substr(2, 5)}`);
                        const grupoId = `${baseId}_blk${idx}`;

                        const ejercicioBase = {
                            ...ej, // Copia de seguridad de todas las props
                            ejercicioNombre: ej.nombre || "Ejercicio",
                            musculo: ej.esOtro ? "OTROS" : musculoId,
                            tipo: ej.esOtro ? "OTRO" : "FUERZA",
                            linkVideo: ej.link,
                            repeticiones: ej.rangoRepeticiones,
                            totalSeriesEjercicio: totalSeries,
                            grupoId: grupoId,
                            serieNumero: 1
                        };

                        for (let i = 1; i <= totalSeries; i++) {
                            planInterno.semanas[sIndex].dias[nombreDia].ejercicios.push({
                                ...ejercicioBase,
                                series: "1",
                                serieNumero: i
                            });
                        }
                    });
                });
            });
        });
    }
    return planInterno;
}

// Mimic the detection logic
const planData = jsonData;
console.log("Check 1 (!semanas):", !planData.semanas);
console.log("Check 2 (isArray):", Array.isArray(planData.semanas));
console.log("Check 3 (has ejercicios):", !!planData.ejercicios);
console.log("Should Convert:", (!planData.semanas || !Array.isArray(planData.semanas)) && planData.ejercicios);

if ((!planData.semanas || !Array.isArray(planData.semanas)) && planData.ejercicios) {
    console.log("Converting...");
    const result = convertirJsonCompletoAPlanInterno(planData);

    // Validate Result
    if (result && result.semanas && Array.isArray(result.semanas)) {
        console.log("SUCCESS: Result has valid structure.");
        console.log("Weeks:", result.semanas.length);
        console.log("Exercise count in Week 0 Lunes:", result.semanas[0].dias.Lunes.ejercicios.length);
    } else {
        console.log("FAILURE: Result is invalid.");
        console.log(JSON.stringify(result, null, 2));
    }
} else {
    console.log("SKIPPED: Conversion condition not met.");
}
