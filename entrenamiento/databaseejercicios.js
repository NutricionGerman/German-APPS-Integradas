const baseDeEjercicios = [
    // =================================================================
    // PECTORAL
    // =================================================================
    {
        id: "pect_press_inc_multi",
        musculoPrincipal: "PECTORAL",
        region: "PECTORAL_SUPERIOR",
        enfoque: "MEDIO",
        nombre: "Press Inclinado en Multipower",
        link: "videos/press-inclinado-en-multipower.mp4",
        descripcion: "#SETUP: MEDIO (Requiere MOVER BANCO). • Gran estabilidad para atacar fibras claviculares.",
        tempo: "3010",
        calidadEstructural: 4,
        equipo: "MAQUINA"
    },
    {
        id: "pect_pec_deck",
        musculoPrincipal: "PECTORAL",
        region: "PECTORAL_MEDIO",
        enfoque: "ACORTAMIENTO",
        nombre: "Pec Deck (Aperturas)",
        link: "videos/pec-deck-aperturas-en-maquina.mp4",
        descripcion: "#SETUP: INSTANTANEO. • Tensión constante, pico de fuerza al juntar las manos.",
        tempo: "3111",
        calidadEstructural: 4,
        equipo: "MAQUINA"
    },
    {
        id: "pect_standing_cable_press2",
        musculoPrincipal: "PECTORAL",
        region: "PECTORAL_MEDIO",
        enfoque: "ACORTAMIENTO",
        nombre: "Press de Pecho Sentado (Convergencia)",
        link: "videos/press-de-pecho-plano-sentado-en-polea-con-convergencia.mp4",
        descripcion: "#SETUP: LENTO. • Permite cruzar las manos para un acortamiento máximo.",
        tempo: "2011",
        calidadEstructural: 4,
        equipo: "POLEA"
    },
    {
        id: "pect_press_plano_barra",
        musculoPrincipal: "PECTORAL",
        region: "PECTORAL_MEDIO",
        enfoque: "MEDIO",
        nombre: "Press de Banca Plano con Barra",
        link: "videos/press-banca-plano-barra.mp4",
        descripcion: "#SETUP: MEDIO. • Constructor de masa general, ROM limitado por la barra.",
        tempo: "3010",
        calidadEstructural: 4,
        equipo: "BARRA"
    },
    {
        id: "pect_press_inc_barra",
        musculoPrincipal: "PECTORAL",
        region: "PECTORAL_SUPERIOR",
        enfoque: "MEDIO",
        nombre: "Press Inclinado con Barra",
        link: "videos/press-inclinado-barra.mp4",
        descripcion: "#SETUP: MEDIO. • Básico de fuerza para pectoral superior.",
        tempo: "3010",
        calidadEstructural: 4,
        equipo: "BARRA"
    },
    {
        id: "pect_fondos_paralelas",
        musculoPrincipal: "PECTORAL",
        region: "PECTORAL_INFERIOR",
        enfoque: "ESTIRAMIENTO",
        nombre: "Fondos en Paralelas",
        link: "videos/fondos-en-paralelas.mp4",
        descripcion: "#SETUP: RAPIDO. • Máximo estiramiento de las fibras bajas bajo carga.",
        tempo: "3110",
        calidadEstructural: 4,
        equipo: "PESO_CORPORAL"
    },
    {
        id: "pect_press_inc_maq_sent",
        musculoPrincipal: "PECTORAL",
        region: "PECTORAL_SUPERIOR",
        enfoque: "MEDIO",
        nombre: "Press Inclinado con Poleas",
        link: "videos/press-inclinado-con-poleas-con-convergencia.mp4",
        descripcion: "#SETUP: LENTO. • Convergencia libre con perfil de resistencia de polea.",
        tempo: "2011",
        calidadEstructural: 4.5,
        equipo: "POLEA"
    },
    {
        id: "pect_cruces_pol_sent",
        musculoPrincipal: "PECTORAL",
        region: "PECTORAL_INFERIOR",
        enfoque: "ACORTAMIENTO",
        nombre: "Cruces Sentado (Unilateral)",
        link: "videos/cruces-de-polea-sentado.mp4",
        descripcion: "#SETUP: LENTO. • Enfocado en llevar el brazo hacia la línea media/baja.",
        tempo: "3111",
        calidadEstructural: 5,
        equipo: "POLEA"
    },
    {
        id: "pect_press_inc_manc",
        musculoPrincipal: "PECTORAL",
        region: "PECTORAL_SUPERIOR",
        enfoque: "ESTIRAMIENTO",
        nombre: "Press Inclinado con Mancuernas",
        link: "videos/press-inclinado-con-mancuernas.mp4",
        descripcion: "#SETUP: RAPIDO. • Permite bajar más que la barra (mayor estiramiento).",
        tempo: "3010",
        calidadEstructural: 5,
        equipo: "MANCUERNAS"
    },

    // =================================================================
    // ESPALDA
    // =================================================================

    // --- GRUPO AMPLITUD (DORSAL - CODOS PEGADOS) ---
    {
        id: "esp_dom_pronas",
        musculoPrincipal: "ESPALDA",
        region: "DORSAL_TORACICO",
        vectorVisual: "AMPLITUD",
        enfoque: "MEDIO",
        nombre: "Dominadas pronas",
        link: "videos/dominadas-con-lastre.mp4",
        descripcion: "#SETUP: INSTANTANEO. • Tracción vertical clásica.",
        tempo: "1010",
        calidadEstructural: 4,
        equipo: "PESO_CORPORAL"
    },
    {
        id: "esp_dom_supinas",
        musculoPrincipal: "ESPALDA",
        region: "DORSAL_ILIACO",
        vectorVisual: "AMPLITUD",
        enfoque: "MEDIO",
        nombre: "Dominadas supinas",
        link: "videos/dominadas-supinas.mp4",
        descripcion: "#SETUP: INSTANTANEO. • Gran reclutamiento del dorsal y bíceps. Mantén el pecho alto y los codos cerrados hacia delante.",
        tempo: "1010",
        calidadEstructural: 5,
        equipo: "PESO_CORPORAL"
    },
    {
        id: "esp_jalon_pecho_prono",
        musculoPrincipal: "ESPALDA",
        region: "DORSAL_TORACICO",
        vectorVisual: "AMPLITUD",
        enfoque: "MEDIO",
        nombre: "Jalón al Pecho (Prono)",
        link: "videos/jalon-al-pecho.mp4",
        descripcion: "#SETUP: INSTANTANEO. • El agarre prono favorece la aducción torácica.",
        tempo: "3011",
        calidadEstructural: 5,
        equipo: "POLEA"
    },
    {
        id: "esp_jalon_supino_cadera",
        musculoPrincipal: "ESPALDA",
        region: "DORSAL_ILIACO",
        vectorVisual: "AMPLITUD",
        enfoque: "ACORTAMIENTO",
        nombre: "Jalón a la cadera (Toma Supina)",
        link: "videos/jalon-supino-cadera.mp4",
        descripcion: "#SETUP: INSTANTANEO. • La toma supina permite que los codos bajen pegados al cuerpo, maximizando la contracción de la parte baja del dorsal.",
        tempo: "3011",
        calidadEstructural: 5,
        equipo: "POLEA"
    },
    {
        id: "esp_jalon_uni_banco_inc",
        musculoPrincipal: "ESPALDA",
        region: "DORSAL_ILIACO",
        vectorVisual: "AMPLITUD",
        enfoque: "ESTIRAMIENTO",
        nombre: "Jalón Unilateral en Banco Inclinado",
        link: "videos/jalon-unilateral-banco-inclinado.mp4",
        descripcion: "#SETUP: LENTO. • Máximo rango de recorrido para las fibras ilíacas.",
        tempo: "3111",
        calidadEstructural: 5,
        equipo: "POLEA"
    },
    {
        id: "esp_crossbody_pull",
        musculoPrincipal: "ESPALDA",
        region: "DORSAL_ILIACO",
        vectorVisual: "AMPLITUD",
        enfoque: "ESTIRAMIENTO",
        nombre: "Crossbody Lat Pull-around",
        link: "videos/crossbody-lat-pull-around.mp4",
        descripcion: "#SETUP: RAPIDO. • Enfatiza el estiramiento cruzando la línea media.",
        tempo: "3011",
        calidadEstructural: 5,
        equipo: "POLEA"
    },
    {
        id: "esp_pullover_pola",
        musculoPrincipal: "ESPALDA",
        region: "DORSAL_TORACICO",
        vectorVisual: "AMPLITUD",
        enfoque: "ESTIRAMIENTO",
        nombre: "Pull Over en Polea",
        link: "videos/pullover-en-polea.mp4",
        descripcion: "#SETUP: RAPIDO. • Estático enfoca estiramiento.",
        tempo: "3011",
        calidadEstructural: 4,
        equipo: "POLEA"
    },
    {
        id: "esp_remo_gironda",
        musculoPrincipal: "ESPALDA",
        region: "DORSAL_ILIACO",
        vectorVisual: "AMPLITUD",
        enfoque: "ACORTAMIENTO",
        nombre: "Remo Sentado (Gironda)",
        link: "videos/remo-sentado-en-polea.mp4",
        descripcion: "#SETUP: RAPIDO. • Mantener codos bajos para Dorsal.",
        tempo: "2011",
        calidadEstructural: 3,
        equipo: "POLEA"
    },
    {
        id: "esp_remo_neutro_maq",
        musculoPrincipal: "ESPALDA",
        region: "DORSAL_TORACICO",
        vectorVisual: "AMPLITUD",
        enfoque: "ACORTAMIENTO",
        nombre: "Remo en Máquina (Neutro)",
        link: "videos/remo-en-maquina.mp4",
        descripcion: "#SETUP: INSTANTANEO. • Al tener codos pegados, ataca el Dorsal (Amplitud) en acortamiento.",
        tempo: "2011",
        calidadEstructural: 5,
        equipo: "MAQUINA"
    },
    {
        id: "esp_remo_unilateral_pola",
        musculoPrincipal: "ESPALDA",
        region: "DORSAL_ILIACO",
        vectorVisual: "AMPLITUD",
        enfoque: "ACORTAMIENTO",
        nombre: "Remo Unilateral en Polea",
        link: "videos/remo-unilateral-en-polea.mp4",
        descripcion: "#SETUP: RAPIDO. • Tracción hacia la cadera con codo pegado.",
        tempo: "2011",
        calidadEstructural: 5,
        equipo: "POLEA"
    },
    {
        id: "esp_remo_tbar_pecho",
        musculoPrincipal: "ESPALDA",
        region: "DORSAL_TORACICO",
        vectorVisual: "AMPLITUD",
        enfoque: "ACORTAMIENTO",
        nombre: "Remo T con Apoyo (Agarre Neutro)",
        link: "videos/remo-t-apoyo.mp4",
        descripcion: "#SETUP: MEDIO (Cargar discos). • Codos pegados = Amplitud y grosor del Dorsal.",
        tempo: "2011",
        calidadEstructural: 5,
        equipo: "MAQUINA"
    },

    // --- GRUPO DENSIDAD (UPPER BACK - CODOS ABIERTOS) ---
    {
        id: "esp_remo_barra",
        musculoPrincipal: "ESPALDA",
        region: "UPPER_BACK",
        vectorVisual: "DENSIDAD",
        enfoque: "MEDIO",
        nombre: "Remo con Barra",
        link: "videos/remo-con-barra.mp4",
        descripcion: "#SETUP: LENTO. • Al estar inclinado y codos abiertos, domina la espalda alta.",
        tempo: "2011",
        calidadEstructural: 4,
        equipo: "BARRA"
    },
    {
        id: "esp_remos_australianos",
        musculoPrincipal: "ESPALDA",
        region: "UPPER_BACK",
        vectorVisual: "DENSIDAD",
        enfoque: "ACORTAMIENTO",
        nombre: "Remos Australianos",
        link: "videos/remos-australianos.mp4",
        descripcion: "#SETUP: RAPIDO. • Retracción escapular pura con peso corporal.",
        tempo: "2011",
        calidadEstructural: 4,
        equipo: "PESO_CORPORAL"
    },
    {
        id: "esp_remo_maq_prono_ancho",
        musculoPrincipal: "ESPALDA",
        region: "UPPER_BACK",
        vectorVisual: "DENSIDAD",
        enfoque: "ACORTAMIENTO",
        nombre: "Remo en Máquina (Agarre Prono/Ancho)",
        link: "videos/remo-maquina-agarre-ancho.mp4",
        descripcion: "#SETUP: INSTANTANEO. • El mejor para densidad. Codos a 45-90º atacan trapecios y romboides.",
        tempo: "2011",
        calidadEstructural: 5,
        equipo: "MAQUINA"
    },
    {
        id: "esp_remo_polea_barra_ancha",
        musculoPrincipal: "ESPALDA",
        region: "UPPER_BACK",
        vectorVisual: "DENSIDAD",
        enfoque: "ACORTAMIENTO",
        nombre: "Remo Sentado con Barra (Agarre Ancho)",
        link: "videos/remo-polea-barra-ancha.mp4",
        descripcion: "#SETUP: RAPIDO (Cambiar agarre). • Usar barra larga o Mag-Grip ancho para abrir los codos.",
        tempo: "2011",
        calidadEstructural: 5,
        equipo: "POLEA"
    },
    {
        id: "esp_remo_manc_pecho_apoyado",
        musculoPrincipal: "ESPALDA",
        region: "UPPER_BACK",
        vectorVisual: "DENSIDAD",
        enfoque: "MEDIO",
        nombre: "Remo con Mancuernas en Banco Inclinado (Codos Abiertos)",
        link: "videos/remo-mancuernas-banco-inclinado.mp4",
        descripcion: "#SETUP: RAPIDO. • Abre los codos a 45º. Es la versión libre del Remo T con apoyo. Brutal para densidad.",
        tempo: "2011",
        calidadEstructural: 5,
        equipo: "MANCUERNAS"
    },

    // =================================================================
    // DELTOIDES ANTERIOR
    // =================================================================
    {
        id: "dant_press_hombro_manc",
        musculoPrincipal: "DELTOIDES_ANTERIOR",
        region: "DELTOIDES_ANTERIOR",
        enfoque: "ESTIRAMIENTO",
        nombre: "Press de Hombros con Mancuernas",
        link: "videos/press-de-hombros-con-mancuernas.mp4",
        descripcion: "#SETUP: RAPIDO. • Mayor demanda cuando el brazo está abajo (estirado).",
        tempo: "3011",
        calidadEstructural: 5,
        equipo: "MANCUERNAS"
    },
    {
        id: "dant_press_hombro_maq",
        musculoPrincipal: "DELTOIDES_ANTERIOR",
        region: "DELTOIDES_ANTERIOR",
        enfoque: "MEDIO",
        nombre: "Press de Hombros en Máquina",
        link: "videos/press-de-hombros-en-maquina.mp4",
        descripcion: "#SETUP: INSTANTANEO. • Estabilidad máxima.",
        tempo: "3010",
        calidadEstructural: 4.5,
        equipo: "MAQUINA"
    },

    // =================================================================
    // DELTOIDES LATERAL (MEDIO)
    // =================================================================
    {
        id: "dlat_elev_lat_pol_pecho_apoyado",
        musculoPrincipal: "DELTOIDES_LATERAL",
        region: "DELTOIDES_LATERAL",
        enfoque: "MEDIO",
        nombre: "Elevaciones Laterales con Apoyo",
        link: "videos/elevaciones-laterales-en-polea-con-apoyo-en-banco.mp4",
        descripcion: "#SETUP: LENTO. • Elimina inercia para aislamiento puro.",
        tempo: "3111",
        calidadEstructural: 4,
        equipo: "POLEA"
    },
    {
        id: "dlat_elev_lat_pol_baja_uni",
        musculoPrincipal: "DELTOIDES_LATERAL",
        region: "DELTOIDES_LATERAL",
        enfoque: "ACORTAMIENTO",
        nombre: "Elevaciones Laterales Unilaterales",
        link: "videos/elevaciones-laterales-unilaterales-en-polea-baja.mp4",
        descripcion: "#SETUP: RAPIDO. • Si la polea está muy baja, el pico es arriba (acortamiento).",
        tempo: "3111",
        calidadEstructural: 5,
        equipo: "POLEA"
    },
    {
        id: "dlat_elev_lat_manc_pie",
        musculoPrincipal: "DELTOIDES_LATERAL",
        region: "DELTOIDES_LATERAL",
        enfoque: "ACORTAMIENTO",
        nombre: "Elevaciones Laterales con Mancuernas",
        link: "videos/elevaciones-laterales-con-mancuernas.mp4",
        descripcion: "#SETUP: RAPIDO. • Cero tensión abajo, máxima tensión arriba (acortamiento).",
        tempo: "3010",
        calidadEstructural: 4,
        equipo: "MANCUERNAS"
    },
    {
        id: "dlat_elev_lat_manc_inclinado",
        musculoPrincipal: "DELTOIDES_LATERAL",
        region: "DELTOIDES_LATERAL",
        enfoque: "ESTIRAMIENTO",
        nombre: "Elevaciones Laterales Inclinado",
        link: "videos/elevaciones-laterales-inclinado.mp4",
        descripcion: "#SETUP: RAPIDO. • Cambia el perfil de gravedad para cargar el inicio (estiramiento).",
        tempo: "3110",
        calidadEstructural: 4,
        equipo: "MANCUERNAS"
    },
    {
        id: "dlat_elev_lat_pol_cruzando",
        musculoPrincipal: "DELTOIDES_LATERAL",
        region: "DELTOIDES_LATERAL",
        enfoque: "ESTIRAMIENTO",
        nombre: "Elevaciones Laterales Cruzando",
        link: "videos/elevaciones-laterales-en-polea-cruzando.mp4",
        descripcion: "#SETUP: MEDIO. • Al cruzar poleas, cargas los primeros grados (estiramiento).",
        tempo: "3110",
        calidadEstructural: 5,
        equipo: "POLEA"
    },

    // =================================================================
    // DELTOIDES POSTERIOR
    // =================================================================
    {
        id: "dpost_reverse_cable_cross1",
        musculoPrincipal: "DELTOIDES_POSTERIOR",
        region: "DELTOIDES_POSTERIOR",
        enfoque: "ESTIRAMIENTO",
        nombre: "Cruces Inversos (Polea Alta)",
        link: "videos/cruces-de-polea-inversos.mp4",
        descripcion: "#SETUP: MEDIO. • Gran recorrido, carga el estiramiento si se cruzan los cables.",
        tempo: "3111",
        calidadEstructural: 5,
        equipo: "POLEA"
    },
    {
        id: "dpost_contractora_inv",
        musculoPrincipal: "DELTOIDES_POSTERIOR",
        region: "DELTOIDES_POSTERIOR",
        enfoque: "ACORTAMIENTO",
        nombre: "Pec Deck Inverso",
        link: "videos/pec-deck-inverso.mp4",
        descripcion: "#SETUP: INSTANTANEO. • Enfatiza la posición final de contracción.",
        tempo: "3111",
        calidadEstructural: 4,
        equipo: "MAQUINA"
    },

    // =================================================================
    // BÍCEPS
    // =================================================================
    {
        id: "biceps_curl_manc_sent",
        musculoPrincipal: "BICEPS",
        region: "BICEPS_GENERAL",
        enfoque: "MEDIO",
        nombre: "Curl Sentado con Apoyo",
        link: "videos/curl-de-biceps-sentado-con-mancuernas-y-apoyo.mp4",
        descripcion: "#SETUP: RAPIDO. • Posición neutra del hombro.",
        tempo: "3011",
        calidadEstructural: 4.5,
        equipo: "MANCUERNAS"
    },
    {
        id: "biceps_curl_bayesian_uni_pie",
        musculoPrincipal: "BICEPS",
        region: "CABEZA_LARGA",
        enfoque: "ESTIRAMIENTO",
        nombre: "Curl Bayesian (Unilateral)",
        link: "videos/curl-bayesian-en-polea.mp4",
        descripcion: "#SETUP: RAPIDO. • Brazo tras el cuerpo + Tensión constante = Estiramiento puro.",
        tempo: "3011",
        calidadEstructural: 5,
        equipo: "POLEA"
    },
    {
        id: "biceps_curl_pred_manc_1mano",
        musculoPrincipal: "BICEPS",
        region: "CABEZA_CORTA",
        enfoque: "ACORTAMIENTO",
        nombre: "Curl Predicador (Unilateral)",
        link: "videos/curl-predicador-unilateral.mp4",
        descripcion: "#SETUP: RAPIDO. • Brazo delante del cuerpo, tensión máxima arriba.",
        tempo: "3011",
        calidadEstructural: 4.5,
        equipo: "MAQUINA"
    },
    {
        id: "biceps_curl_scott_manc",
        musculoPrincipal: "BICEPS",
        region: "CABEZA_CORTA",
        enfoque: "ACORTAMIENTO",
        nombre: "Curl Scott con Mancuernas",
        link: "videos/curl-scott-con-mancuernas.mp4",
        descripcion: "#SETUP: RAPIDO. • Variante bilateral del predicador.",
        tempo: "3011",
        calidadEstructural: 4.5,
        equipo: "MANCUERNAS"
    },
    {
        id: "biceps_curl_inclinado_manc",
        musculoPrincipal: "BICEPS",
        region: "CABEZA_LARGA",
        enfoque: "ESTIRAMIENTO",
        nombre: "Curl Inclinado con Mancuernas",
        link: "videos/curl-inclinado-con-mancuernas.mp4",
        descripcion: "#SETUP: RAPIDO. • Estiramiento pasivo por la posición, tensión media al inicio.",
        tempo: "3110",
        calidadEstructural: 4,
        equipo: "MANCUERNAS"
    },
    {
        id: "biceps_curl_predicador_manc",
        musculoPrincipal: "BICEPS",
        region: "CABEZA_CORTA",
        enfoque: "ACORTAMIENTO",
        nombre: "Curl Predicador con Mancuernas",
        link: "videos/curl-predicador-con-mancuernas.mp4",
        descripcion: "#SETUP: RAPIDO. • Estabilidad máxima para acortamiento.",
        tempo: "3011",
        calidadEstructural: 4.5,
        equipo: "MANCUERNAS"
    },
    {
        id: "biceps_curl_martillo",
        musculoPrincipal: "BICEPS",
        region: "BRAQUIAL",
        enfoque: "MEDIO",
        nombre: "Curl Martillo",
        link: "videos/curl-martillo.mp4",
        descripcion: "#SETUP: RAPIDO. • Agarre neutro cambia la activación muscular.",
        tempo: "3010",
        calidadEstructural: 4,
        equipo: "MANCUERNAS"
    },

    // =================================================================
    // TRÍCEPS
    // =================================================================
    {
        id: "triceps_ext_katana",
        musculoPrincipal: "TRICEPS",
        region: "CABEZA_LARGA",
        enfoque: "ESTIRAMIENTO",
        nombre: "Extensión Katana (Soga)",
        link: "videos/extension-katana-con-soga.mp4",
        descripcion: "#SETUP: RAPIDO. • Codo arriba y flexionado = Máximo estiramiento.",
        tempo: "3110",
        calidadEstructural: 5,
        equipo: "POLEA"
    },
    {
        id: "triceps_ext_codo_pol_v1",
        musculoPrincipal: "TRICEPS",
        region: "CABEZA_MEDIA_LATERAL",
        enfoque: "ACORTAMIENTO",
        nombre: "Jalón de Tríceps en Polea",
        link: "videos/jalon-de-triceps-en-polea.mp4",
        descripcion: "#SETUP: RAPIDO. • Brazo pegado al cuerpo. Mayor tensión al bloquear (abajo).",
        tempo: "3011",
        calidadEstructural: 4,
        equipo: "POLEA"
    },
    {
        id: "triceps_ext_overhead_manc",
        musculoPrincipal: "TRICEPS",
        region: "CABEZA_LARGA",
        enfoque: "ESTIRAMIENTO",
        nombre: "Extensión Overhead (Mancuerna)",
        link: "videos/extension-triceps-overhead-mancuernas.mp4",
        descripcion: "#SETUP: RAPIDO. • Variante libre para estiramiento.",
        tempo: "4010",
        calidadEstructural: 4,
        equipo: "MANCUERNAS"
    },
    {
        id: "triceps_skullcrushers_manc",
        musculoPrincipal: "TRICEPS",
        region: "CABEZA_LARGA",
        enfoque: "ESTIRAMIENTO",
        nombre: "Skullcrushers con Mancuernas",
        link: "videos/skullcrushers-con-mancuernas.mp4",
        descripcion: "#SETUP: RAPIDO. • Depende de donde fije el codo, suele ser híbrido.",
        tempo: "3010",
        calidadEstructural: 4,
        equipo: "MANCUERNAS"
    },

    // =================================================================
    // CUÁDRICEPS
    // =================================================================
    {
        id: "cuads_sent_multi",
        musculoPrincipal: "CUADRICEPS",
        region: "VASTOS",
        enfoque: "ESTIRAMIENTO",
        nombre: "Sentadilla en Multipower",
        link: "videos/sentadilla-en-multipower.mp4",
        descripcion: "#SETUP: MEDIO. • Tensión máxima abajo (en estiramiento).",
        tempo: "5211",
        calidadEstructural: 4,
        equipo: "MAQUINA"
    },
    {
        id: "cuads_leg_extensions",
        musculoPrincipal: "CUADRICEPS",
        region: "RECTO_FEMORAL",
        enfoque: "ACORTAMIENTO",
        nombre: "Extensiones de Cuádriceps",
        link: "videos/extensiones-de-cuadriceps.mp4",
        descripcion: "#SETUP: INSTANTANEO. • Único ejercicio que carga el cuádriceps en total extensión de rodilla.",
        tempo: "3001",
        calidadEstructural: 4,
        equipo: "MAQUINA"
    },
    {
        id: "cuads_sent_hack",
        musculoPrincipal: "CUADRICEPS",
        region: "VASTOS",
        enfoque: "ESTIRAMIENTO",
        nombre: "Sentadilla Hack",
        link: "videos/sentadilla-hack.mp4",
        descripcion: "#SETUP: MEDIO. • El rey del estiramiento bajo carga estable.",
        tempo: "5211",
        calidadEstructural: 5,
        equipo: "MAQUINA"
    },

    // =================================================================
    // ISQUIOSURALES
    // =================================================================
    {
        id: "isquios_rdl",
        musculoPrincipal: "ISQUIOSURALES",
        region: "ISQUIOS_CADERA",
        enfoque: "ESTIRAMIENTO",
        nombre: "Peso Muerto Rumano",
        link: "videos/peso-muerto-rumano.mp4",
        descripcion: "#SETUP: RAPIDO. • Máxima tensión cuando el músculo está estirado.",
        tempo: "4110",
        calidadEstructural: 5,
        equipo: "BARRA"
    },
    {
        id: "isquios_leg_curl_tumb",
        musculoPrincipal: "ISQUIOSURALES",
        region: "ISQUIOS_RODILLA",
        enfoque: "ACORTAMIENTO",
        nombre: "Curl Femoral Tumbado",
        link: "videos/curl-femoral-tumbado.mp4",
        descripcion: "#SETUP: INSTANTANEO. • Cadera extendida limita el estiramiento previo.",
        tempo: "3211",
        calidadEstructural: 4,
        equipo: "MAQUINA"
    },
    {
        id: "isquios_hiperext_45_foco_isquios",
        musculoPrincipal: "ISQUIOSURALES",
        region: "ISQUIOS_CADERA",
        enfoque: "ESTIRAMIENTO",
        nombre: "Hiperextensiones a 45º",
        link: "videos/hiperextensiones-a-45.mp4",
        descripcion: "#SETUP: RAPIDO. • Perfil de resistencia fácil al inicio, duro al final.",
        tempo: "3011",
        calidadEstructural: 4,
        equipo: "MAQUINA"
    },
    {
        id: "isquios_leg_curl_sent",
        musculoPrincipal: "ISQUIOSURALES",
        region: "ISQUIOS_RODILLA",
        enfoque: "ESTIRAMIENTO",
        nombre: "Curl Femoral Sentado",
        link: "videos/curl-femoral-sentado.mp4",
        descripcion: "#SETUP: INSTANTANEO. • Cadera flexionada pre-estira el músculo = Mayor hipertrofia.",
        tempo: "3211",
        calidadEstructural: 5,
        equipo: "MAQUINA"
    },

    // =================================================================
    // GLÚTEOS
    // =================================================================
    {
        id: "gluteo_hipthrust",
        musculoPrincipal: "GLUTEO",
        region: "GLUTEO_MAXIMO",
        enfoque: "ACORTAMIENTO",
        nombre: "Hip Thrust (Barra Libre)",
        link: "videos/hip-thrust-con-barra-libre.mp4",
        descripcion: "#SETUP: LENTO. • Máxima tensión al bloquear arriba (acortamiento).",
        tempo: "1012",
        calidadEstructural: 4,
        equipo: "BARRA"
    },
    {
        id: "gluteo_hipthrust_multipower",
        musculoPrincipal: "GLUTEO",
        region: "GLUTEO_MAXIMO",
        enfoque: "ACORTAMIENTO",
        nombre: "Hip Thrust (Multipower/Smith)",
        link: "videos/hip-thrust-en-multipower.mp4",
        descripcion: "#SETUP: MEDIO. • Mayor estabilidad.",
        tempo: "1012",
        calidadEstructural: 5,
        equipo: "MAQUINA"
    },

    // =================================================================
    // ABDOMEN
    // =================================================================
    {
        id: "abdom_crunch_maq_sent",
        musculoPrincipal: "ABDOMEN",
        region: "RECTO_ABDOMINAL",
        enfoque: "ACORTAMIENTO",
        nombre: "Crunch en Máquina",
        link: "videos/crunch-en-maquina-de-flexion-abdominal.mp4",
        descripcion: "#SETUP: INSTANTANEO. • Flexión espinal pura.",
        tempo: "2011",
        calidadEstructural: 5,
        equipo: "MAQUINA"
    },
    {
        id: "abdom_hanging_leg_raises",
        musculoPrincipal: "ABDOMEN",
        region: "INF_Y_FLEXORES",
        enfoque: "ACORTAMIENTO",
        nombre: "Elevaciones de Piernas",
        link: "videos/elevaciones-de-piernas-en-maquina.mp4",
        descripcion: "#SETUP: INSTANTANEO. • Trabajo mixto abdomen/flexores.",
        tempo: "2110",
        calidadEstructural: 4,
        equipo: "MAQUINA"
    },

    // =================================================================
    // TRAPECIO
    // =================================================================

    // --- TRAPECIO SUPERIOR ---
    {
        id: "trap_encog_manc_pie",
        musculoPrincipal: "TRAPECIO",
        region: "TRAPECIO_SUPERIOR",
        vectorVisual: "DENSIDAD", 
        enfoque: "ACORTAMIENTO",
        nombre: "Encogimientos (Mancuernas)",
        link: "videos/encogimientos-mancuernas.mp4",
        descripcion: "#SETUP: RAPIDO. • Elevación pura. Mantén 1 segundo arriba.",
        tempo: "2011",
        calidadEstructural: 4,
        equipo: "MANCUERNAS"
    },
    {
        id: "trap_encog_polea",
        musculoPrincipal: "TRAPECIO",
        region: "TRAPECIO_SUPERIOR",
        vectorVisual: "DENSIDAD", 
        enfoque: "ACORTAMIENTO", 
        nombre: "Encogimientos en Polea Baja",
        link: "videos/encogimientos-polea.mp4",
        descripcion: "#SETUP: RAPIDO. • La polea permite un ángulo ligeramente diagonal que sigue mejor las fibras superiores.",
        tempo: "2011",
        calidadEstructural: 5,
        equipo: "POLEA"
    },

    // --- TRAPECIO MEDIO ---
    {
        id: "trap_kelso_manc_banco_inc",
        musculoPrincipal: "TRAPECIO",
        region: "TRAPECIO_MEDIO",
        vectorVisual: "DENSIDAD",
        enfoque: "ESTIRAMIENTO",
        nombre: "Kelso Shrugs con Mancuernas (Banco Inclinado)",
        link: "videos/kelso-shrugs-mancuernas.mp4",
        descripcion: "#SETUP: RAPIDO. • Brazos muertos (rectos). Deja caer los hombros para estirar las paletas y luego júntalas.",
        tempo: "2011",
        calidadEstructural: 5,
        equipo: "MANCUERNAS"
    },
    {
        id: "trap_kelso_maq",
        musculoPrincipal: "TRAPECIO",
        region: "TRAPECIO_MEDIO",
        vectorVisual: "DENSIDAD",
        enfoque: "ACORTAMIENTO",
        nombre: "Kelso Shrugs (En Máquina de Remo)",
        link: "videos/kelso-shrugs-maquina.mp4",
        descripcion: "#SETUP: INSTANTANEO. • Usar agarre neutro o prono. Brazos rectos, solo mueve los hombros atrás.",
        tempo: "2011",
        calidadEstructural: 5,
        equipo: "MAQUINA"
    },
    {
        id: "trap_kelso_polea",
        musculoPrincipal: "TRAPECIO",
        region: "TRAPECIO_MEDIO",
        vectorVisual: "DENSIDAD",
        enfoque: "ACORTAMIENTO", 
        nombre: "Kelso Shrugs en Polea Baja",
        link: "videos/kelso-polea.mp4",
        descripcion: "#SETUP: RAPIDO. • Sentado en el suelo o remo gironda. Brazos rectos, junta las escápulas contra el cable.",
        tempo: "2011",
        calidadEstructural: 5,
        equipo: "POLEA"
    },

    // --- TRAPECIO INFERIOR ---
    {
        id: "trap_y_raises_banco_inc",
        musculoPrincipal: "TRAPECIO",
        region: "TRAPECIO_INFERIOR",
        vectorVisual: "DENSIDAD", 
        enfoque: "ACORTAMIENTO",
        nombre: "Elevaciones en Y (Banco Inclinado)",
        link: "videos/y-raises-mancuernas.mp4",
        descripcion: "#SETUP: RAPIDO. • Túmbate inclinado y levanta los brazos formando una 'Y'. Brutal para trapecio bajo.",
        tempo: "2012",
        calidadEstructural: 5,
        equipo: "MANCUERNAS"
    },
    {
        id: "trap_depresion_polea",
        musculoPrincipal: "TRAPECIO",
        region: "TRAPECIO_INFERIOR",
        vectorVisual: "DENSIDAD",
        enfoque: "ACORTAMIENTO",
        nombre: "Depresión Escapular (En Jalón al Pecho)",
        link: "videos/depresion-escapular-polea.mp4",
        descripcion: "#SETUP: RAPIDO. • Brazos rectos en la polea alta. Solo baja los hombros (aléjalos de las orejas) sin doblar codos.",
        tempo: "2012",
        calidadEstructural: 4.5,
        equipo: "POLEA"
    },

    // =================================================================
    // ADUCTORES
    // =================================================================
    {
        id: "aductores_aductor_maq_v1",
        musculoPrincipal: "ADUCTORES",
        region: "ADUCTORES_GENERAL",
        enfoque: "ESTIRAMIENTO",
        nombre: "Aductores en Máquina",
        link: "videos/aductores-en-maquina.mp4",
        descripcion: "#SETUP: INSTANTANEO. • Rango amplio bajo tensión.",
        tempo: "3110",
        calidadEstructural: 5,
        equipo: "MAQUINA"
    },

    // =================================================================
    // GEMELOS
    // =================================================================
    {
        id: "gemelos_gemelo_prensa",
        musculoPrincipal: "GEMELOS",
        region: "GASTROCNEMIO",
        enfoque: "ESTIRAMIENTO",
        nombre: "Elevaciones Talón en Prensa",
        link: "videos/elevaciones-de-talon-en-prensa.mp4",
        descripcion: "#SETUP: MEDIO. • Rodilla extendida es obligatoria para gastrocnemio.",
        tempo: "5301",
        calidadEstructural: 5,
        equipo: "MAQUINA"
    },
    {
        id: "gemelos_gemelo_sentado",
        musculoPrincipal: "GEMELOS",
        region: "SOLEO",
        enfoque: "ACORTAMIENTO",
        nombre: "Elevación Talones Sentado",
        link: "videos/elevacion-de-talones-sentado.mp4",
        descripcion: "#SETUP: INSTANTANEO. • Rodilla flexionada anula gastrocnemio.",
        tempo: "5301",
        calidadEstructural: 4,
        equipo: "MAQUINA"
    }
];