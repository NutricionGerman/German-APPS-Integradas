/**
 * js/modules/ai-coach.js
 * Módulo de Inteligencia Artificial usando Google Gemini 1.5 Flash
 */

const AICoach = {
    // Endpoint de Google Gemini (Modelo Flash: Rápido y Gratis)
    API_URL: "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent",

    openAnalysisModal: function () {
        const apiKey = localStorage.getItem('google_api_key');
        if (!apiKey) {
            this.showApiKeyModal();
            return;
        }

        this.showLoadingModal();

        // Preparar los datos
        const contextData = this.prepareDeepAnalysisData();

        // Llamar a Gemini
        this.fetchGeminiAdvice(apiKey, contextData);
    },

    prepareDeepAnalysisData: function () {
        // Verificar si existe appData global
        if (typeof appData === 'undefined' || !appData.exercises) return "Sin datos de entrenamiento previos.";

        let report = "HISTORIAL DE ENTRENAMIENTO DEL USUARIO:\n";
        const today = new Date();
        const oneMonthAgo = new Date();
        oneMonthAgo.setMonth(today.getMonth() - 1);

        let hasRecentData = false;

        appData.exercises.forEach(ex => {
            // Solo datos del último mes
            const recentWorkouts = ex.workouts ? ex.workouts.filter(w => new Date(w.date) > oneMonthAgo && w.type === 'fuerza') : [];

            if (recentWorkouts.length > 0) {
                hasRecentData = true;
                // Formato compacto para ahorrar tokens
                const historyStr = recentWorkouts.map(w => {
                    // Calcular 1RM estimado
                    const est1RM = Math.round(w.weight * (1 + (w.reps / 30)));
                    return `[${w.date}: ${w.weight}kg x${w.reps} (RIR:${w.rir || '?'}) -> 1RM:${est1RM}]`;
                }).join(", ");

                report += `EJERCICIO: ${ex.name} (${ex.muscleGroup || 'General'})\n`;
                report += `REGISTROS: ${historyStr}\n\n`;
            }
        });

        if (!hasRecentData) return "El usuario no tiene registros en el último mes.";

        // Añadir contexto del plan actual
        if (typeof gestorRutinaState !== 'undefined' && gestorRutinaState.planImportado) {
            report += `PLAN ACTUAL: ${gestorRutinaState.planImportado.nombrePlan || 'Sin nombre'}\n`;
        }

        return report;
    },

    fetchGeminiAdvice: async function (apiKey, contextData) {
        try {
            const systemInstruction = `
            Eres un Entrenador de Fuerza de Élite y Analista de Datos.
            Analiza el JSON del usuario.
            
            ESTRUCTURA TU RESPUESTA ASÍ:
            1. 🏆 **El MVP:** El ejercicio con mejor progresión reciente.
            2. ⚠️ **Atención:** Un ejercicio estancado o un desequilibrio muscular detectado.
            3. 🚀 **Acción:** Una recomendación técnica específica para la próxima sesión (ej: "Sube 2.5kg en Banca", "Baja el RIR en Sentadilla").
            
            Sé breve, directo y motivador. Usa emojis.
            
            DATOS:
            ${contextData}
            `;

            const response = await fetch(`${this.API_URL}?key=${apiKey}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{
                        parts: [{ text: systemInstruction }]
                    }]
                })
            });

            const data = await response.json();

            if (data.error) throw new Error(data.error.message);
            if (!data.candidates || !data.candidates[0].content) throw new Error("Gemini no devolvió respuesta.");

            const advice = data.candidates[0].content.parts[0].text;
            this.showResultModal(advice);

        } catch (error) {
            alert("Error IA: " + error.message);
            this.closeLoadingModal();
        }
    },

    // --- MODALES Y UI ---

    showApiKeyModal: function () {
        const html = `
        <div id="aiKeyModal" class="fixed inset-0 flex items-center justify-center bg-black/80 z-[90]" onclick="document.getElementById('aiKeyModal').remove()">
            <div class="bg-[#141517] p-6 rounded-xl border border-white/10 max-w-sm w-full relative z-[100]" onclick="event.stopPropagation()">
                <h3 class="text-white font-bold mb-2 flex items-center gap-2"><i class="fas fa-key text-[#5E6AD2]"></i> Configurar Coach IA</h3>
                <p class="text-xs text-gray-400 mb-4">Tu API Key de Google Gemini se guarda solo en tu dispositivo.</p>
                <input type="password" id="inputApiKey" placeholder="Pega tu API Key (AIza...)" class="w-full bg-[#0B0C0E] border border-white/10 rounded-lg p-3 text-white mb-4 focus:border-[#5E6AD2] outline-none">
                <button onclick="AICoach.saveKey()" class="w-full bg-[#5E6AD2] hover:bg-[#4b55c4] text-white py-2 rounded-lg font-bold transition-colors">Guardar y Continuar</button>
            </div>
        </div>`;
        document.body.insertAdjacentHTML('beforeend', html);
    },

    saveKey: function () {
        const key = document.getElementById('inputApiKey').value.trim();
        if (key) {
            localStorage.setItem('google_api_key', key);
            document.getElementById('aiKeyModal').remove();
            this.openAnalysisModal(); // Reintentar análisis automáticamente
        }
    },

    showLoadingModal: function () {
        const html = `
        <div id="aiLoadingModal" class="fixed inset-0 flex items-center justify-center bg-black/80 z-[90]">
            <div class="text-white flex flex-col items-center animate-pulse">
                <i class="fas fa-brain text-5xl text-[#5E6AD2] mb-4 filter drop-shadow-[0_0_15px_rgba(94,106,210,0.5)]"></i>
                <p class="font-mono text-sm tracking-widest text-[#8A8F98]">ANALIZANDO DATOS...</p>
            </div>
        </div>`;
        document.body.insertAdjacentHTML('beforeend', html);
    },

    closeLoadingModal: function () {
        const el = document.getElementById('aiLoadingModal');
        if (el) el.remove();
    },

    showResultModal: function (text) {
        this.closeLoadingModal();
        // Formateo simple de Markdown a HTML
        let formatted = text
            .replace(/\*\*(.*?)\*\*/g, '<b class="text-white">$1</b>') // Negritas
            .replace(/\n/g, '<br>'); // Saltos de línea

        const html = `
        <div id="aiResultModal" class="fixed inset-0 flex items-center justify-center bg-black/90 z-[90]" onclick="this.remove()">
            <div class="bg-[#141517] border border-white/10 w-full max-w-2xl p-0 rounded-2xl relative mx-4 shadow-2xl overflow-hidden flex flex-col max-h-[80vh]" onclick="event.stopPropagation()">
                
                <!-- Header -->
                <div class="bg-gradient-to-r from-blue-900/40 to-purple-900/40 p-6 border-b border-white/10 flex items-center gap-4">
                    <div class="w-12 h-12 rounded-xl bg-[#5E6AD2] flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
                        <i class="fas fa-robot text-2xl"></i>
                    </div>
                    <div>
                        <h3 class="text-xl font-bold text-white tracking-tight">Coach Inteligente</h3>
                        <p class="text-xs text-indigo-300 font-medium uppercase tracking-wider">Análisis de Rendimiento</p>
                    </div>
                </div>
                
                <!-- Content -->
                <div class="p-6 overflow-y-auto custom-scrollbar">
                    <div class="text-gray-300 text-sm leading-relaxed space-y-4">
                        ${formatted}
                    </div>
                </div>

                <!-- Footer -->
                <div class="p-4 border-t border-white/10 bg-[#0B0C0E]">
                    <button onclick="document.getElementById('aiResultModal').remove()" class="w-full bg-[#191A1D] hover:bg-[#202125] border border-white/10 text-white py-3 rounded-lg font-bold transition-all hover:border-[#5E6AD2]/50">
                        Entendido
                    </button>
                </div>
            </div>
        </div>`;
        document.body.insertAdjacentHTML('beforeend', html);
    },

    // --- GENERADOR DE RUTINAS ---

    generateAndInstallRoutine: async function () {
        // 1. Validaciones previas
        if (typeof baseDeEjercicios === 'undefined') {
            alert("Error crítico: No se encuentra la base de datos 'js/ejercicios.js'");
            return;
        }

        const apiKey = localStorage.getItem('google_api_key');
        if (!apiKey) {
            this.showApiKeyModal();
            return;
        }

        const userPrompt = document.getElementById('aiRoutinePrompt').value.trim();
        if (!userPrompt) {
            alert("Por favor, escribe qué tipo de rutina necesitas (ej: 'Hipertrofia 3 días').");
            return;
        }

        // 2. Preparar Prompt y Contexto
        this.showLoadingModal();

        // Convertimos la base de datos a string para que la IA sepa qué ejercicios tiene disponibles
        const dbContext = JSON.stringify(baseDeEjercicios.map(e => ({ id: e.id, nombre: e.nombre, musculo: e.musculo })));

        const systemInstruction = `
        Eres un Entrenador Experto y Programador de Fuerza.
        Tu tarea es crear un PLAN DE ENTRENAMIENTO JSON basado en el pedido del usuario: "${userPrompt}".
        
        REGLAS CRÍTICAS (SÍGUELAS O TODO FALLARÁ):
        1. Usa SOLO ejercicios de esta lista maestra: ${dbContext}.
        2. ESTRUCTURA OBLIGATORIA (Usa este formato EXACTO):
           {
             "nombrePlan": "Nombre del Plan",
             "semanas": [
               {
                 "numeroSemana": 1,
                 "dias": {
                   "Lunes": {
                     "tiempoEstimado": 60,
                     "ejercicios": [
                       {
                         "grupoId": "id_de_la_lista_maestra", 
                         "ejercicioNombre": "Nombre Exacto de la Lista", 
                         "musculo": "Musculo de la Lista",
                         "tipo": "FUERZA",
                         "series": 3, 
                         "repeticiones": "8-10", 
                         "rirOIntensidad": "RIR 2",
                         "peso": "PESO_SUGERIDO",
                         "descanso": 90,
                         "descripcion": "Tips de ejecución..."
                       }
                     ]
                   }
                   // ... otros días como claves (Martes, Miércoles...)
                 }
               }
             ]
           }
        3. IMPORTANTE: "dias" es un OBJETO, no una lista. Las claves son los días en Español (Lunes, Martes...).
        4. El campo "grupoId" DEBE ser el ID exacto de la lista maestra.
        5. Devuelve SOLO el JSON válido, sin markdown.
        `;

        // 3. Llamada a Gemini
        try {
            const response = await fetch(`${this.API_URL}?key=${apiKey}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{
                        parts: [{ text: systemInstruction }]
                    }]
                })
            });

            const data = await response.json();

            // Manejo de errores de API (ej: 429 quota)
            if (data.error) throw new Error(data.error.message);
            if (!data.candidates || !data.candidates[0].content) throw new Error("La IA no devolvió un plan válido.");

            // 4. Procesar Respuesta
            let rawText = data.candidates[0].content.parts[0].text;
            // Limpieza agresiva de markdown por si acaso
            rawText = rawText.replace(/```json/g, '').replace(/```/g, '').trim();

            const planJSON = JSON.parse(rawText);

            // --- FASE DE REPARACIÓN Y BLINDAJE (FAIL-SAFE) ---
            if (planJSON.semanas && Array.isArray(planJSON.semanas)) {
                planJSON.semanas.forEach((semana, index) => {
                    // BLINDAJE 1: Asegurar numeroSemana
                    if (!semana.numeroSemana) semana.numeroSemana = index + 1;

                    // BLINDAJE 2: Convertir array de días a objeto (Error común de IA)
                    if (Array.isArray(semana.dias)) {
                        const diasObj = {};
                        semana.dias.forEach(d => {
                            if (d.dia) diasObj[d.dia] = d;
                        });
                        semana.dias = diasObj;
                    }

                    // BLINDAJE 3: Enriquecimiento Inteligente (Smart Match)
                    if (semana.dias) {
                        const diasNormalizados = {};
                        Object.keys(semana.dias).forEach(keyDia => {
                            // Normalización de nombres de días
                            let cleanKey = keyDia.trim();
                            const mapaDias = {
                                "Lunes": "Lunes", "Martes": "Martes", "Miercoles": "Miércoles", "Miércoles": "Miércoles",
                                "Jueves": "Jueves", "Viernes": "Viernes", "Sabado": "Sábado", "Sábado": "Sábado", "Domingo": "Domingo"
                            };
                            if (mapaDias[cleanKey]) cleanKey = mapaDias[cleanKey];

                            const diaData = semana.dias[keyDia];

                            if (diaData.ejercicios) {
                                diaData.ejercicios.forEach(ej => {
                                    // BÚSQUEDA INTELIGENTE
                                    let match = null;

                                    // Intento 1: ID exacto
                                    if (ej.grupoId) match = baseDeEjercicios.find(e => e.id === ej.grupoId);

                                    // Intento 2: Nombre exacto (case insensitive)
                                    if (!match && ej.ejercicioNombre) {
                                        match = baseDeEjercicios.find(e => e.nombre.toLowerCase() === ej.ejercicioNombre.toLowerCase());
                                    }

                                    // Intento 3: Coincidencia parcial (Fuzzy light)
                                    if (!match && ej.ejercicioNombre) {
                                        const searchTerms = ej.ejercicioNombre.toLowerCase().split(' ');
                                        match = baseDeEjercicios.find(e => {
                                            const dbName = e.nombre.toLowerCase();
                                            // Si coincide el 70% de las palabras
                                            const hits = searchTerms.filter(term => dbName.includes(term)).length;
                                            return hits >= Math.ceil(searchTerms.length * 0.7);
                                        });
                                    }

                                    if (match) {
                                        // ÉXITO: Usamos datos reales de la DB
                                        ej.grupoId = match.id;
                                        ej.musculo = match.musculo;
                                        ej.ejercicioNombre = match.nombre; // Corregimos el nombre al oficial
                                        if (!ej.descripcion) ej.descripcion = match.descripcion;
                                    } else {
                                        // FALLO CONTROLADO (Bote Salvavidas): Crear Genérico
                                        ej.grupoId = "custom_" + Math.random().toString(36).substr(2, 9);
                                        ej.musculo = this.normalizeMuscle(ej.musculo); // Aseguramos color válido
                                        // Mantenemos el nombre que inventó la IA
                                    }
                                });
                            }
                            diasNormalizados[cleanKey] = diaData;
                        });
                        semana.dias = diasNormalizados;
                    }
                });
            }

            // 5. Instalar Plan
            const loaderFunc = window.gestorProcesarPlanCargado || gestorProcesarPlanCargado;

            if (typeof loaderFunc === 'function') {
                loaderFunc(planJSON); // Ahora es seguro llamarla
                this.closeLoadingModal();
                alert(`¡Plan creado con éxito!\n"${planJSON.nombrePlan}" ha sido instalado.`);

                // Navegar a la pestaña de rutina
                if (typeof showTab === 'function') showTab('rutina');
                else if (typeof window.showTab === 'function') window.showTab('rutina');
            } else {
                throw new Error("No se encontró la función gestorProcesarPlanCargado en la app.");
            }

        } catch (error) {
            this.closeLoadingModal();
            console.error(error);
            alert("Error al generar la rutina: " + error.message);
        }
    }
};
