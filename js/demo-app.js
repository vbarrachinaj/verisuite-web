/**
 * VERISUITE — MOTOR SIMULADOR COMERCIAL COMPLETO (11 MÓDULOS CON ESTADO COMPARTIDO)
 * Replica fielmente las pantallas Razor y flujos de VeriLis.Client con sus clases CSS reales.
 */

const TENANTS = {
    madrid: {
        id: "madrid",
        name: "Centro 1: Madrid (Longevidad & Biohacking)",
        shortName: "VeriSuite Madrid Longevity Center",
        sector: "Human",
        modules: ["Clinica", "Laboratorio"],
        doctor: "Dra. Carmen López Ruiz",
        role: "Facultativo Especialista • Col. 28/491820",
        initials: "CL",
        nica: "28004918",
        taxId: "B88492011"
    },
    inlab: {
        id: "inlab",
        name: "Centro 4: InLab (Laboratorio Central 6.622 Tests)",
        shortName: "InLab Diagnóstico Biomédico Central",
        sector: "Human",
        modules: ["Laboratorio"],
        doctor: "Dr. Jordi Prat Valls",
        role: "Director Médico LIS • Col. 08/33109",
        initials: "JP",
        nica: "08019284",
        taxId: "A58910234"
    },
    vet: {
        id: "vet",
        name: "Centro 5: Hospital Veterinario San Antón",
        shortName: "Hospital Veterinario San Antón 24h",
        sector: "Veterinary",
        modules: ["Clinica", "Laboratorio"],
        doctor: "Dr. Carlos Mendoza",
        role: "Veterinario Jefe • Col. Vet 28/9912",
        initials: "CM",
        nica: "VET-28-0941",
        taxId: "B89104421"
    },
    valencia: {
        id: "valencia",
        name: "Centro 3: Valencia (Fertilidad & Reproducción)",
        shortName: "Instituto Valenciano de Fertilidad",
        sector: "Human",
        modules: ["Clinica", "Laboratorio"],
        doctor: "Dra. Sofía Navarro",
        role: "Ginecología & Reproducción • Col. 46/19402",
        initials: "SN",
        nica: "46008821",
        taxId: "B96410293"
    },
    barcelona: {
        id: "barcelona",
        name: "Centro 2: Barcelona (Deporte & Rendimiento CAR)",
        shortName: "CAR High Performance Medical Lab",
        sector: "Human",
        modules: ["Laboratorio"],
        doctor: "Dr. Marc Vila",
        role: "Medicina Deportiva • Col. 08/77412",
        initials: "MV",
        nica: "08044120",
        taxId: "B61920441"
    }
};

// ESTADO GLOBAL REACTIVO EN MEMORIA
const STATE = {
    currentTenantKey: "madrid",
    currentModule: "agenda",
    agendaSubView: "DAY_GRID",
    selectedDate: new Date().toISOString().split("T")[0],
    activeConsultationApptId: 101,
    activeOrderCode: "261125-0041",
    catalogActiveTab: "tests",
    settingsActiveTab: "identity",
    portalUnlocked: true,
    portalVitD: 64,
    portalCrp: 5,   // 0.5 mg/L
    portalHoma: 11, // 1.1
    kioskInput: "",
    kioskTicketResult: null,
    selectedVetPetIdx: 0,

    // Salas / Boxes físicos
    boxes: [
        { id: 1, code: "BOX-01", name: "Consultorio 1 - Longevidad", type: "Consultorio", color: "#05B292" },
        { id: 2, code: "BOX-02", name: "Consultorio 2 - Medicina General", type: "Consultorio", color: "#2563EB" },
        { id: 3, code: "BOX-03", name: "Box Extracción Sanguínea", type: "Extracción", color: "#F59E0B" },
        { id: 4, code: "BOX-04", name: "Sala Ecografía & Especialidades", type: "Pruebas", color: "#8B5CF6" }
    ],

    // Citas en Agenda
    appointments: [
        { id: 101, time: "09:30", duration: 30, boxId: 1, boxName: "Consultorio 1 - Longevidad", patientId: 1, patientName: "Elena Domínguez Vega", patientDni: "48291044Z", patientAge: 38, patientGender: "F", doctor: "Dra. Carmen López Ruiz", type: "Consulta Longevidad 360", reason: "Revisión biomarcadores epigenéticos y ajuste hormonal", ticket: "LON-104", status: "WaitingRoom", arrivalMinAgo: 14 },
        { id: 102, time: "10:00", duration: 30, boxId: 3, boxName: "Box Extracción Sanguínea", patientId: 2, patientName: "Carlos Alcaraz Martín", patientDni: "51920488L", patientAge: 29, patientGender: "M", doctor: "Enf. Laura Sánchez", type: "Extracción Perfil Deportivo", reason: "Analítica completa control metabólico", ticket: "EXT-201", status: "InConsultation", arrivalMinAgo: 25 },
        { id: 103, time: "10:30", duration: 30, boxId: 4, boxName: "Sala Ecografía & Especialidades", patientId: 3, patientName: "Marta Valls Roca", patientDni: "39104822K", patientAge: 35, patientGender: "F", doctor: "Dra. Sofía Navarro", type: "Eco + Reserva Ovárica AMH", reason: "Valoración fertilidad y recuento folicular", ticket: "FER-305", status: "WaitingRoom", arrivalMinAgo: 6 },
        { id: 104, time: "11:00", duration: 30, boxId: 2, boxName: "Consultorio 2 - Medicina General", patientId: 4, patientName: "Javier Morales Ortega", patientDni: "09481233T", patientAge: 52, patientGender: "M", doctor: "Dra. Carmen López Ruiz", type: "Check-Up Ejecutivo Anual", reason: "Control riesgo cardiovascular y HOMA-IR", ticket: "", status: "Scheduled", arrivalMinAgo: 0 },
        { id: 105, time: "11:30", duration: 30, boxId: 1, boxName: "Consultorio 1 - Longevidad", patientId: 5, patientName: "Thor (Tutor: Laura Gómez)", patientDni: "941000024819201", patientAge: 5, patientGender: "M", doctor: "Dr. Carlos Mendoza", type: "Consulta Veterinaria + Lab", reason: "Control renal canino y vacunación anual", ticket: "VET-019", status: "WaitingRoom", arrivalMinAgo: 9 }
    ],

    // Lista de Espera / Rescate de Huecos
    waitlist: [
        { id: 1, patient: "Beatriz Giménez Pardo", phone: "+34 644 192 011", specialty: "Longevidad & Biohacking", preferredSlot: "Mañanas (09:00 - 12:00)", priority: "Alta", status: "Waiting" },
        { id: 2, patient: "Fernando Torres Ruiz", phone: "+34 619 883 402", specialty: "Ecografía & Diagnóstico", preferredSlot: "Cualquier hora", priority: "Media", status: "Waiting" }
    ],

    // Estado de TV Sala de Espera
    tvCurrentCall: {
        ticket: "LON-104",
        patientMasked: "EL*** DO*** VE***",
        room: "Consultorio 1 - Longevidad",
        doctor: "Dra. Carmen López Ruiz",
        calledAt: "09:42",
        color: "#05B292"
    },
    tvRecentCalls: [
        { ticket: "EXT-201", room: "Box Extracción Sanguínea", time: "09:35" },
        { ticket: "FER-302", room: "Sala Ecografía & Especialidades", time: "09:20" },
        { ticket: "CLM-098", room: "Consultorio 2 - Medicina General", time: "09:10" }
    ],

    // Datos de Episodio en Consulta HCE
    episode: {
        anamnesis: "Paciente de 38 años que acude a consulta de medicina preventiva y longevidad para evaluación de resultados de su Perfil Longevidad 360. Refiere mejoría del descanso nocturno tras suplementación inicial, buscando optimizar sensibilidad insulínica y niveles de 25-OH Vitamina D.",
        exploration: "BEG, normohidratada y normocoloreada. Auscultación cardiopulmonar rítmica sin soplos. Abdomen blando y depresible. Composición corporal: Masa muscular esquelética óptima.",
        diagnosisCode: "E55.9 / Z00.0",
        diagnosisText: "Optimización metabólica preventiva y déficit subclínico de Vitamina D",
        treatmentPlan: "1. Iniciar Colecalciferol D3 25.000 UI + Vitamina K2 MK-7.\n2. Mantener protocolo de entrenamiento de fuerza y ayuno intermitente 14/10.\n3. Control analítico de biomarcadores en 8 semanas.",
        vitals: { sys: 116, dia: 74, hr: 62, weight: 61.5, height: 168, temp: 36.4, spo2: 99 },
        isSigned: false,
        prescriptions: [
            { id: 1, code: "VERI-RX-88492-MAD", csv: "CSV-9941-2026-XADES", med: "Colecalciferol (Vitamina D3) 25.000 UI", dose: "1 ampolla bebible", freq: "Cada 15 días", duration: "8 semanas", packs: 2 },
            { id: 2, code: "VERI-RX-88492-MAD", csv: "CSV-9941-2026-XADES", med: "Magnesio Bisglicinato + Vitamina B6", dose: "400 mg", freq: "1 cápsula antes de dormir", duration: "90 días", packs: 1 }
        ],
        consents: [
            { id: 1, title: "Consentimiento Informado RGPD y Medicina Preventiva / Longevidad", signedAt: "24/11/2026 09:15", hash: "8f4e2b91c03a7d12e55b9012a4c8d11e", signed: true }
        ]
    },

    // Pacientes / Mascotas
    patients: [
        { id: 1, name: "Elena Domínguez Vega", dni: "48291044Z", age: 38, gender: "Mujer", sexCode: "F", species: "Human", breed: null, chip: null, owner: null, phone: "+34 622 491 820", email: "elena.dominguez@email.es", totalOrders: 4, consent: true },
        { id: 2, name: "Carlos Alcaraz Martín", dni: "51920488L", age: 29, gender: "Hombre", sexCode: "M", species: "Human", breed: null, chip: null, owner: null, phone: "+34 699 102 391", email: "carlos.alcaraz@sport.es", totalOrders: 3, consent: true },
        { id: 3, name: "Marta Valls Roca", dni: "39104822K", age: 35, gender: "Mujer", sexCode: "F", species: "Human", breed: null, chip: null, owner: null, phone: "+34 611 849 201", email: "mvalls@email.es", totalOrders: 2, consent: true },
        { id: 4, name: "Javier Morales Ortega", dni: "09481233T", age: 52, gender: "Hombre", sexCode: "M", species: "Human", breed: null, chip: null, owner: null, phone: "+34 655 391 004", email: "jmorales@empresa.es", totalOrders: 1, consent: true },
        { id: 5, name: "Thor", dni: "941000024819201", age: 5, gender: "Macho", sexCode: "M", species: "Canine", breed: "Golden Retriever", chip: "941000024819201", weight: 32.4, owner: "Laura Gómez Sánchez (48291044Z)", phone: "+34 611 294 810", email: "laura.gomez@vet.es", totalOrders: 3, consent: true },
        { id: 6, name: "Mishi", dni: "941000088312044", age: 7, gender: "Hembra Est.", sexCode: "F", species: "Feline", breed: "Gato Persa", chip: "941000088312044", weight: 4.1, owner: "Laura Gómez Sánchez (48291044Z)", phone: "+34 611 294 810", email: "laura.gomez@vet.es", totalOrders: 2, consent: true },
        { id: 7, name: "Spirit", dni: "941000099102311", age: 6, gender: "Macho", sexCode: "M", species: "Equine", breed: "Pura Sangre Inglés", chip: "941000099102311", weight: 485.0, owner: "Laura Gómez Sánchez (48291044Z)", phone: "+34 611 294 810", email: "laura.gomez@vet.es", totalOrders: 2, consent: true }
    ],

    // Órdenes de Laboratorio LIS (Worklist + Modo Foco)
    sampleOrders: [
        {
            code: "261125-0041",
            patientId: 1,
            patientName: "Elena Domínguez Vega",
            patientDni: "48291044Z",
            patientAge: 38,
            patientGender: "Mujer",
            species: "Human",
            ownerName: null,
            date: "25/11/2026 09:15",
            origin: "Consulta Longevidad (Dra. López)",
            isUrgent: true,
            status: "En Proceso",
            techValidatedBy: null,
            facultyValidatedBy: null,
            profiles: ["Perfil Longevidad & Biohacking 360", "Hemograma Completo"],
            tubes: [
                { barcode: "261125-0041-T01", type: "Tubo Tapón Oro (Suero Gel 5mL)", color: "#F59E0B" },
                { barcode: "261125-0041-T02", type: "Tubo Tapón Lila (Sangre EDTA K3)", color: "#8B5CF6" }
            ],
            results: [
                { code: "GLU", name: "Glucosa Basal en Suero", value: 86, prevValue: 92, unit: "mg/dL", min: 70, max: 105, panicMin: 45, panicMax: 240, comment: "Óptimo metabólico" },
                { code: "INS", name: "Insulina Basal", value: 4.8, prevValue: 6.4, unit: "µUI/mL", min: 2.6, max: 12.0, panicMin: 1.0, panicMax: 45.0, comment: "Alta sensibilidad insulínica" },
                { code: "HOMAIR", name: "Índice HOMA-IR (Calculado)", value: 1.02, prevValue: 1.45, unit: "índice", min: 0.5, max: 1.9, panicMin: 0.1, panicMax: 6.0, comment: "Fórmula: (GLU x INS)/405" },
                { code: "VITD", name: "Vitamina D (25-OH Colecalciferol)", value: 23.4, prevValue: 19.0, unit: "ng/mL", min: 30.0, max: 100.0, panicMin: 10.0, panicMax: 150.0, comment: "Insuficiencia leve (<30 ng/mL)" },
                { code: "PCRUS", name: "Proteína C Reactiva Ultrasensible", value: 0.42, prevValue: 0.78, unit: "mg/L", min: 0.0, max: 1.0, panicMin: 0.0, panicMax: 10.0, comment: "Bajo riesgo inflamatorio" },
                { code: "AMH", name: "Hormona Antimülleriana (AMH)", value: 2.85, prevValue: 2.90, unit: "ng/mL", min: 1.20, max: 4.50, panicMin: 0.10, panicMax: 12.0, comment: "Reserva ovárica acorde a edad" }
            ]
        },
        {
            code: "261125-0042",
            patientId: 2,
            patientName: "Carlos Alcaraz Martín",
            patientDni: "51920488L",
            patientAge: 29,
            patientGender: "Hombre",
            species: "Human",
            ownerName: null,
            date: "25/11/2026 08:45",
            origin: "CAR Alto Rendimiento",
            isUrgent: false,
            status: "Validado Facultativo",
            techValidatedBy: "Téc. Marcos Gil (09:10)",
            facultyValidatedBy: "Dr. Jordi Prat (09:25)",
            profiles: ["Perfil Rendimiento Deportivo & Hormonal"],
            tubes: [
                { barcode: "261125-0042-T01", type: "Tubo Tapón Oro (Suero Gel 5mL)", color: "#F59E0B" }
            ],
            results: [
                { code: "TESTO", name: "Testosterona Total", value: 685, prevValue: 640, unit: "ng/dL", min: 300, max: 950, panicMin: 100, panicMax: 1500, comment: "Rango atlético óptimo" },
                { code: "CORT", name: "Cortisol Basal Matutino", value: 14.2, prevValue: 16.8, unit: "µg/dL", min: 6.2, max: 19.4, panicMin: 2.0, panicMax: 35.0, comment: "Ratio Testosterona/Cortisol favorable" },
                { code: "CK", name: "Creatina Quinasa (CK Muscular)", value: 340, prevValue: 210, unit: "UI/L", min: 40, max: 200, panicMin: 10, panicMax: 2000, comment: "Elevación fisiológica post-entreno" },
                { code: "FERR", name: "Ferritina Sérica", value: 118, prevValue: 112, unit: "ng/mL", min: 30, max: 300, panicMin: 10, panicMax: 800, comment: "Depósitos de hierro óptimos" }
            ]
        },
        {
            code: "261125-0043",
            patientId: 5,
            patientName: "Thor (Golden Retriever)",
            patientDni: "941000024819201",
            patientAge: 5,
            patientGender: "Macho",
            species: "Canine",
            ownerName: "Laura Gómez Sánchez (+34 611 294 810)",
            date: "25/11/2026 09:50",
            origin: "Hosp. Veterinario San Antón",
            isUrgent: true,
            status: "Pendiente",
            techValidatedBy: null,
            facultyValidatedBy: null,
            profiles: ["Perfil Renal & Hematológico Canino"],
            tubes: [
                { barcode: "261125-0043-T01", type: "Tubo Tapón Verde (Heparina Litio Vet)", color: "#10B981" },
                { barcode: "261125-0043-T02", type: "Tubo Tapón Lila (Sangre EDTA K3)", color: "#8B5CF6" }
            ],
            results: [
                { code: "HCT-CAN", name: "Hematocrito (Especie Canina)", value: 46.5, prevValue: 45.0, unit: "%", min: 37.0, max: 55.0, panicMin: 20.0, panicMax: 65.0, comment: "Rango canino normal" },
                { code: "CREA-CAN", name: "Creatinina Sérica Canina", value: 1.15, prevValue: 1.10, unit: "mg/dL", min: 0.50, max: 1.50, panicMin: 0.20, panicMax: 4.50, comment: "IRIS Estadio I normal" },
                { code: "SDMA", name: "SDMA Biomarcador Renal Temprano", value: 11.0, prevValue: 10.5, unit: "µg/dL", min: 0.0, max: 14.0, panicMin: 0.0, panicMax: 35.0, comment: "Función glomerular normal" }
            ]
        }
    ],

    // Catálogo LIS (Pruebas, Perfiles, Rangos y Tubos)
    catalogTests: [
        { id: 1, code: "GLU", loinc: "2345-7", name: "Glucosa Basal en Suero", shortName: "Glucosa", dept: "Bioquímica", sample: "Suero", tubeInfo: "Tubo Tapón Oro (Suero Gel)", tubeColor: "#F59E0B", unit: "mg/dL", type: "Numeric", decimals: 1, price: 12.00, active: true },
        { id: 2, code: "VITD", loinc: "1989-3", name: "Vitamina D (25-OH Colecalciferol)", shortName: "Vitamina D", dept: "Longevidad & Biohacking", sample: "Suero", tubeInfo: "Tubo Tapón Oro (Suero Gel)", tubeColor: "#F59E0B", unit: "ng/mL", type: "Numeric", decimals: 1, price: 28.00, active: true },
        { id: 3, code: "AMH", loinc: "38476-8", name: "Hormona Antimülleriana (AMH) Ultrasensible", shortName: "AMH", dept: "Fertilidad & Reproducción", sample: "Suero", tubeInfo: "Tubo Tapón Oro (Suero Gel)", tubeColor: "#F59E0B", unit: "ng/mL", type: "Numeric", decimals: 2, price: 45.00, active: true },
        { id: 4, code: "PCRUS", loinc: "30522-7", name: "Proteína C Reactiva Ultrasensible (hs-CRP)", shortName: "PCR-us", dept: "Longevidad & Biohacking", sample: "Suero", tubeInfo: "Tubo Tapón Oro (Suero Gel)", tubeColor: "#F59E0B", unit: "mg/L", type: "Numeric", decimals: 2, price: 22.00, active: true },
        { id: 5, code: "TESTO", loinc: "2986-8", name: "Testosterona Total Biodisponible", shortName: "Testosterona", dept: "Hormonas & Endocrinología", sample: "Suero", tubeInfo: "Tubo Tapón Oro (Suero Gel)", tubeColor: "#F59E0B", unit: "ng/dL", type: "Numeric", decimals: 1, price: 25.00, active: true },
        { id: 6, code: "HEMO", loinc: "58410-2", name: "Hemograma Completo 5 Poblaciones + Plaquetas", shortName: "Hemograma", dept: "Hematología", sample: "Sangre Total EDTA", tubeInfo: "Tubo Tapón Lila (EDTA K3)", tubeColor: "#8B5CF6", unit: "g/dL", type: "Numeric", decimals: 1, price: 18.00, active: true },
        { id: 7, code: "DIMD", loinc: "48065-7", name: "Dímero-D Cuantitativo", shortName: "Dímero-D", dept: "Coagulación", sample: "Plasma Citrato", tubeInfo: "Tubo Tapón Azul (Citrato 3.2%)", tubeColor: "#38BDF8", unit: "ng/mL", type: "Numeric", decimals: 0, price: 30.00, active: true },
        { id: 8, code: "SDMA", loinc: "VET-019", name: "SDMA Función Renal Veterinaria", shortName: "SDMA Vet", dept: "Veterinaria & Especies", sample: "Plasma Heparina", tubeInfo: "Tubo Tapón Verde (Heparina Litio)", tubeColor: "#10B981", unit: "µg/dL", type: "Numeric", decimals: 1, price: 32.00, active: true }
    ],

    catalogProfiles: [
        { id: 1, code: "PRF-LONG360", name: "Perfil Longevidad & Biohacking 360", dept: "Longevidad & Biohacking", desc: "Evaluación metabólica, inflamatoria, hormonal y edad biológica.", tubeInfo: "Tubo Tapón Oro (Suero Gel)", tubeColor: "#F59E0B", price: 145.00, insurancePrice: 85.00, active: true, items: ["GLU", "VITD", "PCRUS", "TESTO"] },
        { id: 2, code: "PRF-FERT", name: "Perfil Reserva Ovárica & Fertilidad", dept: "Fertilidad & Reproducción", desc: "Estudio hormonal reproductivo completo con AMH ultrasensible.", tubeInfo: "Tubo Tapón Oro (Suero Gel)", tubeColor: "#F59E0B", price: 120.00, insurancePrice: 70.00, active: true, items: ["AMH", "VITD", "GLU"] },
        { id: 3, code: "PRF-PREOP", name: "Perfil Preoperatorio & Coagulación", dept: "Bioquímica", desc: "Bioquímica basal, hemograma EDTA y coagulación con Dímero-D.", tubeInfo: "Tubo Lila EDTA + Azul Citrato", tubeColor: "#8B5CF6", price: 85.00, insurancePrice: 48.00, active: true, items: ["GLU", "HEMO", "DIMD"] },
        { id: 4, code: "PRF-VET-REN", name: "Perfil Renal & Hematológico Veterinario", dept: "Veterinaria & Especies", desc: "Control glomerular temprano SDMA y serie roja por especie.", tubeInfo: "Tubo Tapón Verde (Heparina)", tubeColor: "#10B981", price: 68.00, insurancePrice: 45.00, active: true, items: ["SDMA", "HEMO", "GLU"] }
    ],

    catalogRanges: [
        { id: 1, testCode: "GLU", testName: "Glucosa Basal", species: "Human", breed: "", gender: "A", ageSpan: "Adulto (15 - 65 años)", min: 70, max: 105, panicMin: 45, panicMax: 240, unit: "mg/dL", comment: "Óptimo funcional: 75 - 92 mg/dL" },
        { id: 2, testCode: "VITD", testName: "Vitamina D (25-OH)", species: "Human", breed: "", gender: "A", ageSpan: "Todas las edades", min: 30, max: 100, panicMin: 10, panicMax: 150, unit: "ng/mL", comment: "Longevidad óptimo: 50 - 80 ng/mL" },
        { id: 3, testCode: "AMH", testName: "Hormona Antimülleriana", species: "Human", breed: "", gender: "F", ageSpan: "Mujer Fértil (20 - 40 años)", min: 1.2, max: 4.5, panicMin: 0.1, panicMax: 12.0, unit: "ng/mL", comment: "Reserva ovárica funcional" },
        { id: 4, testCode: "SDMA", testName: "SDMA Renal Veterinario", species: "Canine", breed: "Todas las razas", gender: "A", ageSpan: "Canino Adulto", min: 0, max: 14, panicMin: 0, panicMax: 35, unit: "µg/dL", comment: ">14 sugiere enfermedad renal temprana" },
        { id: 5, testCode: "SDMA", testName: "SDMA Renal Veterinario", species: "Feline", breed: "Persa / Común", gender: "A", ageSpan: "Felino Adulto", min: 0, max: 14, panicMin: 0, panicMax: 40, unit: "µg/dL", comment: "Específico especie felina" }
    ],

    // Estado de Nueva Muestra (Order Entry F10)
    orderEntrySelectedPatientId: 1,
    orderEntrySelectedProfiles: ["PRF-LONG360", "PRF-PREOP"],
    orderEntrySelectedTests: ["AMH"],
    orderEntryUrgent: false,
    orderEntryNotes: "Ayuno verificado de 10h. Priorizar envío de resultados al Portal de Longevidad.",

    // Facturación y TPV
    invoices: [
        { id: 1, number: "FAC-2026-0841", type: "Factura", date: "25/11/2026 09:40", customer: "Elena Domínguez Vega", taxId: "48291044Z", concept: "Consulta Longevidad + Perfil Longevidad 360", method: "Tarjeta TPV", insurer: "Privado", copay: 145.00, covered: 0, total: 145.00, status: "Paid", authCode: "" },
        { id: 2, number: "TCK-2026-0842", type: "Ticket", date: "25/11/2026 09:55", customer: "Marta Valls Roca", taxId: "39104822K", concept: "Ecografía + Reserva Ovárica AMH (Copago Mutua)", method: "Aseguradora", insurer: "Sanitas", copay: 12.00, covered: 108.00, total: 120.00, status: "Paid", authCode: "AUTH-SAN-99412" },
        { id: 3, number: "FAC-2026-0843", type: "Factura", date: "25/11/2026 10:05", customer: "Laura Gómez Sánchez (Mascota: Thor)", taxId: "48291044Z", concept: "Consulta Veterinaria + Perfil Renal Canino", method: "Bizum", insurer: "Privado", copay: 95.00, covered: 0, total: 95.00, status: "Paid", authCode: "" },
        { id: 4, number: "FAC-2026-0844", type: "Factura", date: "25/11/2026 10:15", customer: "Javier Morales Ortega", taxId: "09481233T", concept: "Check-Up Ejecutivo Anual", method: "Aseguradora", insurer: "Adeslas", copay: 15.00, covered: 130.00, total: 145.00, status: "Pending", authCode: "PENDIENTE" }
    ]
};

// ============================================================================
// INICIALIZACIÓN Y ENRUTAMIENTO POR PARÁMETROS URL (?module=...&tenant=...)
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const tenantParam = (params.get("tenant") || params.get("demo") || "").toLowerCase();
    const moduleParam = (params.get("module") || "").toLowerCase();

    if (tenantParam && TENANTS[tenantParam]) {
        STATE.currentTenantKey = tenantParam;
    } else if (tenantParam === "clinica" || tenantParam === "longevidad") {
        STATE.currentTenantKey = "madrid";
    } else if (tenantParam === "lab" || tenantParam === "lis") {
        STATE.currentTenantKey = "inlab";
    } else if (tenantParam === "veterinaria") {
        STATE.currentTenantKey = "vet";
    }

    let initialModule = moduleParam || "agenda";
    if (STATE.currentTenantKey === "inlab" && !moduleParam) initialModule = "worklist";
    if (STATE.currentTenantKey === "vet" && !moduleParam) initialModule = "patients";

    applyTenantHeaderUI();
    navigateModule(initialModule, false);
});

function switchTenant(tenantKey) {
    if (!TENANTS[tenantKey]) return;
    STATE.currentTenantKey = tenantKey;
    applyTenantHeaderUI();

    const t = TENANTS[tenantKey];
    if (tenantKey === "inlab" && !t.modules.includes("Clinica") && ["agenda", "consultation", "billing"].includes(STATE.currentModule)) {
        navigateModule("worklist");
    } else if (tenantKey === "vet") {
        STATE.orderEntrySelectedPatientId = 5;
        STATE.activeOrderCode = "261125-0043";
        renderCurrentModule();
    } else {
        renderCurrentModule();
    }
    showToast(`Centro activo cambiado a: ${t.name}`);
}

function applyTenantHeaderUI() {
    const t = TENANTS[STATE.currentTenantKey];
    const isVet = t.sector === "Veterinary";

    document.getElementById("topTenantName").textContent = t.name;
    document.getElementById("topTenantIcon").className = `fa-solid ${isVet ? "fa-paw text-warning" : "fa-hospital-user text-emerald"}`;

    const badge = document.getElementById("topSectorBadge");
    badge.className = `badge ${isVet ? "bg-warning-subtle text-warning-emphasis border border-warning-subtle" : "bg-info-subtle text-info-emphasis border border-info-subtle"} px-2 py-1 d-none d-xl-inline-block`;
    badge.innerHTML = `<i class="fa-solid ${isVet ? "fa-paw" : "fa-user-doctor"} me-1"></i>${isVet ? "Veterinaria" : "Humana"} &bull; ${t.modules.join(" + ")}`;

    document.getElementById("topUserAvatar").textContent = t.initials;
    document.getElementById("topUserName").textContent = t.doctor;
    document.getElementById("topUserRole").textContent = t.role;

    document.getElementById("sideAvatar").textContent = t.initials;
    document.getElementById("sideUserName").textContent = t.doctor;
    document.getElementById("sideUserRole").textContent = t.role;

    document.getElementById("sidePatientsIcon").className = `fa-solid ${isVet ? "fa-paw" : "fa-hospital-user"}`;
    document.getElementById("sidePatientsTitle").textContent = isVet ? "Mascotas & Tutores" : "Ficha Pacientes";
    document.getElementById("sidePatientsSub").textContent = isVet ? "Propietarios 1:N & Historial" : "Historial Clínico & Pacientes";

    document.getElementById("sidebarClinicGroup").style.display = t.modules.includes("Clinica") ? "block" : "none";
    document.getElementById("sidebarLabGroup").style.display = t.modules.includes("Laboratorio") ? "block" : "none";

    document.getElementById("footerSectorStatus").textContent = `Suite VeriLIS (${isVet ? "Sector Veterinario" : "Sector Clínico Humano"}): Operativo`;
}

function navigateModule(moduleKey, pushHistory = true) {
    STATE.currentModule = moduleKey;

    document.querySelectorAll(".inmuno-nav-item").forEach(el => el.classList.remove("active"));
    const activeLink = document.getElementById(`side-${moduleKey}`);
    if (activeLink) activeLink.classList.add("active");

    const routeMap = {
        "patients": "/patients",
        "agenda": "/clinic/agenda",
        "consultation": "/clinic/consultation/101",
        "billing": "/clinic/billing",
        "portal": "/portal-paciente",
        "worklist": "/worklist",
        "order-entry": "/order-entry",
        "results": `/results/${STATE.activeOrderCode}`,
        "catalog": "/panelconfiguration",
        "kiosk": "/clinic/kiosk",
        "tv": "/clinic/waiting-tv",
        "settings": "/clinic/settings"
    };
    document.getElementById("footerRouteCode").textContent = routeMap[moduleKey] || `/${moduleKey}`;

    if (pushHistory && window.history.replaceState) {
        const newUrl = `${window.location.pathname}?module=${moduleKey}&tenant=${STATE.currentTenantKey}`;
        window.history.replaceState({ module: moduleKey }, "", newUrl);
    }

    renderCurrentModule();
}

function renderCurrentModule() {
    const main = document.getElementById("appMainBody");
    if (!main) return;

    switch (STATE.currentModule) {
        case "agenda": main.innerHTML = renderAgendaModule(); break;
        case "consultation": main.innerHTML = renderConsultationModule(); break;
        case "billing": main.innerHTML = renderBillingModule(); break;
        case "worklist": main.innerHTML = renderWorklistModule(); break;
        case "order-entry": main.innerHTML = renderOrderEntryModule(); break;
        case "results": main.innerHTML = renderResultsFocusModule(); break;
        case "catalog": main.innerHTML = renderCatalogConfigModule(); break;
        case "patients": main.innerHTML = renderPatientsDirectoryModule(); break;
        case "portal": main.innerHTML = renderLongevityPortalModule(); break;
        case "kiosk": main.innerHTML = renderKioskModule(); break;
        case "tv": main.innerHTML = renderWaitingTvModule(); break;
        case "settings": main.innerHTML = renderClinicSettingsModule(); break;
        default: main.innerHTML = renderAgendaModule(); break;
    }
}

function getDeptBadgeHtml(dept) {
    const d = (dept || "").toLowerCase();
    if (d.includes("longevidad") || d.includes("biohacking"))
        return `<span class="badge bg-emerald-subtle rounded-pill"><i class="fa-solid fa-dna me-1"></i>${dept}</span>`;
    if (d.includes("fertilidad") || d.includes("reproducción"))
        return `<span class="badge bg-pink-subtle rounded-pill"><i class="fa-solid fa-venus-mars me-1"></i>${dept}</span>`;
    if (d.includes("hematolog"))
        return `<span class="badge bg-purple-subtle rounded-pill"><i class="fa-solid fa-droplet me-1"></i>${dept}</span>`;
    if (d.includes("hormona") || d.includes("endocrino"))
        return `<span class="badge bg-info-subtle rounded-pill"><i class="fa-solid fa-wave-square me-1"></i>${dept}</span>`;
    if (d.includes("coagulac"))
        return `<span class="badge bg-primary-subtle rounded-pill"><i class="fa-solid fa-vial me-1"></i>${dept}</span>`;
    if (d.includes("veterinaria") || d.includes("especie"))
        return `<span class="badge bg-warning-subtle rounded-pill"><i class="fa-solid fa-paw me-1"></i>${dept}</span>`;
    return `<span class="badge bg-primary-subtle rounded-pill"><i class="fa-solid fa-flask me-1"></i>${dept}</span>`;
}

function getInitials(name) {
    if (!name) return "VL";
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
}

// ============================================================================
// 1. MÓDULO: AGENDA CLÍNICA INTELIGENTE (ClinicAgenda.razor)
// ============================================================================
function renderAgendaModule() {
    const isVet = TENANTS[STATE.currentTenantKey].sector === "Veterinary";
    const waitingList = STATE.appointments.filter(a => a.status === "WaitingRoom");

    let bodyContent = "";
    if (STATE.agendaSubView === "DAY_GRID") {
        const hours = ["09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30"];
        bodyContent = `
            <div class="card border-0 shadow-sm rounded-4 bg-white overflow-hidden">
                <div class="table-responsive">
                    <table class="table table-bordered agenda-grid-table mb-0">
                        <thead class="table-light">
                            <tr>
                                <th class="text-center py-3" style="width: 90px;"><i class="fa-regular fa-clock text-emerald"></i> Hora</th>
                                ${STATE.boxes.map(b => `
                                    <th class="py-2 px-3" style="min-width: 230px; border-top: 3px solid ${b.color};">
                                        <div class="d-flex align-items-center justify-content-between">
                                            <span class="fw-bold text-dark small">${b.name}</span>
                                            <span class="badge bg-white text-secondary border" style="font-size: 10px;">${b.code}</span>
                                        </div>
                                        <div class="text-muted" style="font-size: 11px;">${b.type} &bull; Operativo</div>
                                    </th>
                                `).join("")}
                            </tr>
                        </thead>
                        <tbody>
                            ${hours.map(h => `
                                <tr>
                                    <td class="text-center align-middle fw-bold font-monospace text-secondary bg-light small">${h}</td>
                                    ${STATE.boxes.map(b => {
                                        const appt = STATE.appointments.find(a => a.time === h && a.boxId === b.id);
                                        if (!appt) {
                                            return `
                                                <td class="agenda-slot-cell" onclick="openNewAppointmentModal('${h}', ${b.id})" style="cursor: pointer;" title="Haz clic para agendar en ${b.name} a las ${h}">
                                                    <div class="text-muted opacity-25 small d-flex align-items-center justify-content-center h-100 py-3">
                                                        <i class="fa-solid fa-plus me-1"></i> Libre (${h})
                                                    </div>
                                                </td>
                                            `;
                                        }
                                        const statusBadge = appt.status === "InConsultation"
                                            ? `<span class="badge bg-info text-dark" style="font-size:10px;">En Consulta</span>`
                                            : (appt.status === "WaitingRoom"
                                                ? `<span class="badge bg-warning text-dark" style="font-size:10px;"><i class="fa-solid fa-user-clock me-1"></i>En Sala (${appt.ticket})</span>`
                                                : `<span class="badge bg-secondary-subtle text-secondary" style="font-size:10px;">Citado</span>`);

                                        return `
                                            <td class="agenda-slot-cell">
                                                <div class="agenda-appt-card" style="border-left-color: ${b.color};" onclick="openAppointmentActionsModal(${appt.id})">
                                                    <div class="d-flex justify-content-between align-items-center mb-1">
                                                        <span class="fw-bold text-dark small text-truncate">${appt.patientName}</span>
                                                        ${statusBadge}
                                                    </div>
                                                    <div class="text-emerald fw-semibold" style="font-size: 11px;">
                                                        <i class="fa-solid fa-stethoscope me-1"></i>${appt.type}
                                                    </div>
                                                    <div class="text-muted text-truncate" style="font-size: 10.5px;">${appt.reason}</div>
                                                    <div class="d-flex justify-content-between align-items-center mt-2 pt-1 border-top">
                                                        <span class="text-muted" style="font-size: 10px;"><i class="fa-solid fa-user-doctor me-1"></i>${appt.doctor}</span>
                                                        <div class="btn-group btn-group-sm" onclick="event.stopPropagation();">
                                                            <button class="btn btn-outline-dark py-0 px-2" style="font-size: 10px;" onclick="callAppointmentOnTv(${appt.id})" title="Llamar por TV con Voz">
                                                                <i class="fa-solid fa-volume-high text-warning"></i> TV
                                                            </button>
                                                            <button class="btn btn-emerald text-white py-0 px-2" style="font-size: 10px;" onclick="openConsultationForAppt(${appt.id})" title="Abrir Consulta HCE">
                                                                HCE &rarr;
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                        `;
                                    }).join("")}
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    } else if (STATE.agendaSubView === "WAITING_ROOM") {
        bodyContent = `
            <div class="card border-0 shadow-sm rounded-4 bg-white p-4">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div>
                        <h5 class="fw-bold text-dark mb-0"><i class="fa-solid fa-user-clock text-warning me-2"></i>Pacientes en Sala de Espera Ahora (${waitingList.length})</h5>
                        <small class="text-muted">Pacientes que han validado su llegada en el Tótem de Entrada o en Recepción.</small>
                    </div>
                    <button class="btn btn-sm btn-dark rounded-pill px-3" onclick="navigateModule('tv')">
                        <i class="fa-solid fa-tv text-warning me-1"></i> Ver Pantalla TV Sala de Espera
                    </button>
                </div>
                <div class="row g-3">
                    ${waitingList.map(a => `
                        <div class="col-md-6 col-lg-4">
                            <div class="card border rounded-4 p-3 shadow-sm h-100 border-start border-4 border-warning">
                                <div class="d-flex justify-content-between align-items-center mb-2">
                                    <span class="badge bg-dark font-monospace fs-6 px-3 py-1">${a.ticket || "CLM-105"}</span>
                                    <span class="badge bg-warning-subtle text-warning-emphasis border border-warning-subtle">
                                        <i class="fa-regular fa-clock me-1"></i>Espera: ${a.arrivalMinAgo} min
                                    </span>
                                </div>
                                <h6 class="fw-bold text-dark mb-1">${a.patientName}</h6>
                                <div class="small text-muted mb-1"><i class="fa-solid fa-door-open text-emerald me-1"></i>${a.boxName}</div>
                                <div class="small text-muted mb-3"><i class="fa-solid fa-stethoscope me-1"></i>${a.type}</div>
                                <div class="d-flex gap-2 mt-auto">
                                    <button class="btn btn-sm btn-warning fw-bold flex-grow-1 rounded-pill" onclick="callAppointmentOnTv(${a.id})">
                                        <i class="fa-solid fa-volume-high me-1"></i> Llamar en TV (Voz)
                                    </button>
                                    <button class="btn btn-sm btn-emerald text-white fw-bold flex-grow-1 rounded-pill" onclick="openConsultationForAppt(${a.id})">
                                        <i class="fa-solid fa-notes-medical me-1"></i> Atender HCE
                                    </button>
                                </div>
                            </div>
                        </div>
                    `).join("")}
                </div>
            </div>
        `;
    } else if (STATE.agendaSubView === "WAITLIST") {
        bodyContent = `
            <div class="card border-0 shadow-sm rounded-4 bg-white p-4">
                <h5 class="fw-bold text-dark mb-1"><i class="fa-solid fa-clock-rotate-left text-info me-2"></i>Lista de Espera Inteligente y Rescate Automático de Huecos</h5>
                <p class="text-muted small mb-3">Cuando un paciente cancela una cita, el motor VeriSuite propone automáticamente estos pacientes en lista de espera y les envía un enlace de confirmación en 1 clic por SMS/WhatsApp.</p>
                <div class="table-responsive">
                    <table class="table table-hover align-middle">
                        <thead class="table-light">
                            <tr>
                                <th>Paciente</th>
                                <th>Teléfono</th>
                                <th>Especialidad Solicitada</th>
                                <th>Preferencia Horaria</th>
                                <th>Prioridad</th>
                                <th class="text-end">Acción de Rescate</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${STATE.waitlist.map(w => `
                                <tr>
                                    <td class="fw-bold text-dark">${w.patient}</td>
                                    <td class="font-monospace small">${w.phone}</td>
                                    <td><span class="badge bg-light text-dark border">${w.specialty}</span></td>
                                    <td class="small text-muted">${w.preferredSlot}</td>
                                    <td><span class="badge ${w.priority === 'Alta' ? 'bg-danger-subtle text-danger' : 'bg-info-subtle text-info-emphasis'}">${w.priority}</span></td>
                                    <td class="text-end">
                                        <button class="btn btn-sm btn-emerald text-white rounded-pill px-3 fw-semibold" onclick="rescueWaitlistPatient(${w.id})">
                                            <i class="fa-brands fa-whatsapp me-1"></i>Asignar Hueco y Notificar
                                        </button>
                                    </td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    } else {
        bodyContent = `
            <div class="card border-0 shadow-sm rounded-4 bg-white overflow-hidden">
                <div class="table-responsive">
                    <table class="table table-hover align-middle mb-0">
                        <thead class="table-light">
                            <tr>
                                <th class="ps-4">Hora</th>
                                <th>Paciente</th>
                                <th>Sala / Box</th>
                                <th>Facultativo</th>
                                <th>Prestación</th>
                                <th>Ticket Tótem</th>
                                <th>Estado</th>
                                <th class="text-end pe-4">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${STATE.appointments.map(a => `
                                <tr>
                                    <td class="ps-4 fw-bold font-monospace text-emerald">${a.time}</td>
                                    <td class="fw-bold text-dark">${a.patientName} <small class="text-muted d-block">${a.patientDni}</small></td>
                                    <td><span class="badge bg-light text-dark border">${a.boxName}</span></td>
                                    <td class="small">${a.doctor}</td>
                                    <td class="small fw-semibold">${a.type}</td>
                                    <td><span class="badge bg-dark font-monospace">${a.ticket || "—"}</span></td>
                                    <td>
                                        <span class="badge ${a.status === 'InConsultation' ? 'bg-info text-dark' : (a.status === 'WaitingRoom' ? 'bg-warning text-dark' : 'bg-secondary')}">
                                            ${a.status === 'InConsultation' ? 'En Consulta' : (a.status === 'WaitingRoom' ? 'En Sala Espera' : 'Citado')}
                                        </span>
                                    </td>
                                    <td class="text-end pe-4">
                                        <div class="btn-group btn-group-sm">
                                            <button class="btn btn-outline-primary" onclick="simulateCheckInForAppt(${a.id})" title="Simular Check-In Tótem"><i class="fa-solid fa-tablet-screen-button"></i></button>
                                            <button class="btn btn-outline-warning text-dark" onclick="callAppointmentOnTv(${a.id})" title="Llamar por TV con Voz"><i class="fa-solid fa-volume-high"></i></button>
                                            <button class="btn btn-emerald text-white" onclick="openConsultationForAppt(${a.id})">Atender HCE</button>
                                        </div>
                                    </td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }

    return `
        <div class="container-fluid py-1 px-2">
            <!-- CABECERA IDÉNTICA A ClinicAgenda.razor -->
            <div class="card border-0 shadow-sm rounded-4 mb-3 p-3 bg-white">
                <div class="d-flex flex-wrap justify-content-between align-items-center gap-3">
                    <div class="d-flex align-items-center gap-3">
                        <div class="rounded-3 p-2 text-white shadow-sm d-flex align-items-center justify-content-center" style="background: linear-gradient(135deg, #05B292 0%, #038a71 100%); width: 44px; height: 44px;">
                            <i class="fa-solid fa-calendar-check fs-5"></i>
                        </div>
                        <div>
                            <div class="d-flex align-items-center gap-2">
                                <h4 class="fw-bold mb-0 text-dark">Agenda Clínica Inteligente</h4>
                                <span class="badge px-2 py-1 text-white fw-bold rounded-pill" style="background-color: #05B292; font-size: 11px;">VeriSuite</span>
                            </div>
                            <small class="text-muted">
                                ${isVet ? "Especialidad Veterinaria · Consultorios, Boxes y Quirófanos" : "Gestión Multi-Box de Salas, Consultorios y Flujo de Pacientes"}
                            </small>
                        </div>
                    </div>

                    <!-- Selector Fecha + Live Badge -->
                    <div class="d-flex align-items-center gap-2">
                        <div class="d-flex align-items-center gap-2 bg-light px-3 py-1.5 rounded-pill border shadow-sm">
                            <i class="fa-regular fa-calendar text-emerald"></i>
                            <span class="fw-bold text-dark small">Miércoles, 25 Nov 2026</span>
                        </div>
                        <span class="badge bg-danger-subtle text-danger border border-danger-subtle px-2.5 py-1.5 rounded-pill small fw-bold d-flex align-items-center gap-1 shadow-sm" style="font-size: 11px;">
                            <span class="spinner-grow spinner-grow-sm text-danger" style="width: 6px; height: 6px;"></span>
                            <span>● En directo: 09:45 h</span>
                        </span>
                    </div>

                    <!-- Botones de Acción Operativa -->
                    <div class="d-flex flex-wrap align-items-center gap-2">
                        <button class="btn btn-sm btn-outline-success fw-bold px-3 py-2 rounded-pill shadow-sm d-flex align-items-center gap-2" onclick="openSlotFinderModal()">
                            <i class="fa-solid fa-bolt text-warning"></i>
                            <span>Buscar Hueco</span>
                        </button>
                        <button class="btn btn-sm text-white fw-bold px-3 py-2 rounded-pill shadow-sm d-flex align-items-center gap-2" style="background-color: #05B292;" onclick="openNewAppointmentModal('12:00', 1)">
                            <i class="fa-solid fa-plus"></i>
                            <span>Nueva Cita</span>
                        </button>
                        <button class="btn btn-sm btn-outline-primary px-3 py-2 rounded-pill shadow-sm d-flex align-items-center gap-1" onclick="navigateModule('kiosk')">
                            <i class="fa-solid fa-tablet-screen-button"></i>
                            <span>Tótem</span>
                        </button>
                        <button class="btn btn-sm btn-outline-dark px-3 py-2 rounded-pill shadow-sm d-flex align-items-center gap-1" onclick="navigateModule('tv')">
                            <i class="fa-solid fa-tv text-warning"></i>
                            <span>Pantalla TV</span>
                        </button>
                    </div>
                </div>

                <hr class="my-3 opacity-10" />

                <!-- Segmented Control de Vistas -->
                <div class="d-flex flex-wrap justify-content-between align-items-center gap-2">
                    <div class="segmented-pill-container shadow-sm">
                        <button type="button" class="nav-pill-btn ${STATE.agendaSubView === 'DAY_GRID' ? 'active' : ''}" onclick="setAgendaSubView('DAY_GRID')">
                            <i class="fa-solid fa-table-columns me-2"></i> Salas (Día)
                        </button>
                        <button type="button" class="nav-pill-btn ${STATE.agendaSubView === 'WAITING_ROOM' ? 'active-warning' : ''}" onclick="setAgendaSubView('WAITING_ROOM')">
                            <i class="fa-solid fa-user-clock me-2 text-warning"></i> Sala Espera
                            <span class="badge bg-warning text-dark rounded-pill ms-1">${waitingList.length}</span>
                        </button>
                        <button type="button" class="nav-pill-btn ${STATE.agendaSubView === 'WAITLIST' ? 'active-info' : ''}" onclick="setAgendaSubView('WAITLIST')">
                            <i class="fa-solid fa-clock-rotate-left me-2 text-info"></i> Lista Espera
                            <span class="badge bg-info text-white rounded-pill ms-1">${STATE.waitlist.length}</span>
                        </button>
                        <button type="button" class="nav-pill-btn ${STATE.agendaSubView === 'LIST' ? 'active' : ''}" onclick="setAgendaSubView('LIST')">
                            <i class="fa-solid fa-list-ul me-2"></i> Listado
                        </button>
                    </div>

                    <div class="small text-muted">
                        <i class="fa-solid fa-hand-pointer text-emerald me-1"></i>
                        <strong>Interactivo:</strong> Haz clic en una celda vacía para agendar, en <strong>TV</strong> para llamar por voz o en <strong>HCE</strong> para abrir la consulta.
                    </div>
                </div>
            </div>

            ${bodyContent}
        </div>
    `;
}

function setAgendaSubView(view) {
    STATE.agendaSubView = view;
    renderCurrentModule();
}

function simulateCheckInForAppt(apptId) {
    const appt = STATE.appointments.find(a => a.id === apptId);
    if (!appt) return;
    if (!appt.ticket) appt.ticket = "CLM-" + Math.floor(110 + Math.random() * 800);
    appt.status = "WaitingRoom";
    appt.arrivalMinAgo = 1;
    renderCurrentModule();
    showToast(`Check-In registrado para ${appt.patientName} • Ticket RGPD asignado: ${appt.ticket}`);
}

function callAppointmentOnTv(apptId) {
    const appt = STATE.appointments.find(a => a.id === apptId);
    if (!appt) return;
    if (!appt.ticket) appt.ticket = "CLM-" + Math.floor(110 + Math.random() * 800);
    appt.status = "InConsultation";

    const parts = appt.patientName.split(" ");
    const masked = parts.map(p => p.substring(0, 2).toUpperCase() + "***").join(" ");

    STATE.tvRecentCalls.unshift({
        ticket: STATE.tvCurrentCall.ticket,
        room: STATE.tvCurrentCall.room,
        time: STATE.tvCurrentCall.calledAt
    });
    STATE.tvCurrentCall = {
        ticket: appt.ticket,
        patientMasked: masked,
        room: appt.boxName,
        doctor: appt.doctor,
        calledAt: new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
        color: "#05B292"
    };

    playHospitalChime();
    speakSpanishTurn(appt.ticket, appt.boxName);
    renderCurrentModule();
    showToast(`Llamando por Monitor TV y Megafonía: Turno ${appt.ticket} -> ${appt.boxName}`);
}

function openConsultationForAppt(apptId) {
    STATE.activeConsultationApptId = apptId;
    navigateModule("consultation");
}

function openSlotFinderModal() {
    const html = `
        <div class="modal fade show d-block" tabindex="-1" style="background: rgba(15,23,42,0.55);">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                    <div class="modal-header bg-dark text-white py-3 px-4">
                        <h5 class="modal-title fw-bold"><i class="fa-solid fa-bolt text-warning me-2"></i>Buscador Inteligente de Huecos Libres</h5>
                        <button type="button" class="btn-close btn-close-white" onclick="closeModal()"></button>
                    </div>
                    <div class="modal-body p-4">
                        <p class="small text-muted mb-3">El motor VeriSuite ha analizado la disponibilidad cruzada de médicos y boxes físicos para hoy:</p>
                        <div class="d-flex flex-column gap-2">
                            <div class="p-3 rounded-3 border bg-light d-flex justify-content-between align-items-center">
                                <div>
                                    <div class="fw-bold text-dark">Hoy 10:00 h &bull; Consultorio 1 - Longevidad</div>
                                    <div class="small text-muted">Dra. Carmen López Ruiz &bull; Hueco de 30 min</div>
                                </div>
                                <button class="btn btn-sm btn-emerald text-white rounded-pill px-3 fw-bold" onclick="closeModal(); openNewAppointmentModal('10:00', 1)">Reservar</button>
                            </div>
                            <div class="p-3 rounded-3 border bg-light d-flex justify-content-between align-items-center">
                                <div>
                                    <div class="fw-bold text-dark">Hoy 10:30 h &bull; Consultorio 2 - Medicina General</div>
                                    <div class="small text-muted">Dra. Carmen López Ruiz &bull; Hueco de 30 min</div>
                                </div>
                                <button class="btn btn-sm btn-emerald text-white rounded-pill px-3 fw-bold" onclick="closeModal(); openNewAppointmentModal('10:30', 2)">Reservar</button>
                            </div>
                            <div class="p-3 rounded-3 border bg-light d-flex justify-content-between align-items-center">
                                <div>
                                    <div class="fw-bold text-dark">Hoy 11:00 h &bull; Box Extracción Sanguínea</div>
                                    <div class="small text-muted">Enf. Laura Sánchez &bull; Extracción LIS</div>
                                </div>
                                <button class="btn btn-sm btn-emerald text-white rounded-pill px-3 fw-bold" onclick="closeModal(); openNewAppointmentModal('11:00', 3)">Reservar</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.getElementById("modalRoot").innerHTML = html;
}

function openNewAppointmentModal(time, boxId) {
    const selectedBox = STATE.boxes.find(b => b.id === boxId) || STATE.boxes[0];
    const html = `
        <div class="modal fade show d-block" tabindex="-1" style="background: rgba(15,23,42,0.55);">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                    <div class="modal-header text-white py-3 px-4" style="background-color: #05B292;">
                        <h5 class="modal-title fw-bold"><i class="fa-solid fa-calendar-plus me-2"></i>Agendar Nueva Cita Clínica</h5>
                        <button type="button" class="btn-close btn-close-white" onclick="closeModal()"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="row g-3">
                            <div class="col-6">
                                <label class="form-label small fw-bold">Hora Inicio</label>
                                <input id="newApptTime" type="text" class="form-control form-control-sm font-monospace" value="${time || '12:00'}" />
                            </div>
                            <div class="col-6">
                                <label class="form-label small fw-bold">Sala / Box Físico</label>
                                <select id="newApptBox" class="form-select form-select-sm">
                                    ${STATE.boxes.map(b => `<option value="${b.id}" ${b.id === selectedBox.id ? 'selected' : ''}>${b.name}</option>`).join("")}
                                </select>
                            </div>
                            <div class="col-12">
                                <label class="form-label small fw-bold">Paciente</label>
                                <select id="newApptPatient" class="form-select form-select-sm">
                                    ${STATE.patients.map(p => `<option value="${p.id}">${p.name} (${p.dni})</option>`).join("")}
                                </select>
                            </div>
                            <div class="col-12">
                                <label class="form-label small fw-bold">Tipo de Prestación / Prueba</label>
                                <input id="newApptType" type="text" class="form-control form-control-sm" value="Consulta Especialista + Perfil Analítico" />
                            </div>
                            <div class="col-12">
                                <label class="form-label small fw-bold">Motivo de Consulta</label>
                                <input id="newApptReason" type="text" class="form-control form-control-sm" value="Valoración clínica integral y petición al laboratorio" />
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer bg-light py-2 px-4">
                        <button class="btn btn-sm btn-outline-secondary rounded-pill px-3" onclick="closeModal()">Cancelar</button>
                        <button class="btn btn-sm btn-emerald text-white rounded-pill px-4 fw-bold" onclick="saveNewAppointmentFromModal()">
                            <i class="fa-solid fa-check me-1"></i>Confirmar Cita en Agenda
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.getElementById("modalRoot").innerHTML = html;
}

function saveNewAppointmentFromModal() {
    const time = document.getElementById("newApptTime").value.trim();
    const boxId = parseInt(document.getElementById("newApptBox").value);
    const patId = parseInt(document.getElementById("newApptPatient").value);
    const type = document.getElementById("newApptType").value.trim();
    const reason = document.getElementById("newApptReason").value.trim();

    const box = STATE.boxes.find(b => b.id === boxId) || STATE.boxes[0];
    const pat = STATE.patients.find(p => p.id === patId) || STATE.patients[0];

    STATE.appointments.push({
        id: Date.now(),
        time: time,
        duration: 30,
        boxId: box.id,
        boxName: box.name,
        patientId: pat.id,
        patientName: pat.name,
        patientDni: pat.dni,
        patientAge: pat.age,
        patientGender: pat.sexCode,
        doctor: TENANTS[STATE.currentTenantKey].doctor,
        type: type,
        reason: reason,
        ticket: "CLM-" + Math.floor(200 + Math.random() * 700),
        status: "WaitingRoom",
        arrivalMinAgo: 1
    });

    closeModal();
    renderCurrentModule();
    showToast(`Cita agendada para ${pat.name} a las ${time} en ${box.name}`);
}

function openAppointmentActionsModal(apptId) {
    const appt = STATE.appointments.find(a => a.id === apptId);
    if (!appt) return;
    const html = `
        <div class="modal fade show d-block" tabindex="-1" style="background: rgba(15,23,42,0.55);">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                    <div class="modal-header bg-dark text-white py-3 px-4">
                        <h5 class="modal-title fw-bold">${appt.patientName} &bull; ${appt.time} h</h5>
                        <button type="button" class="btn-close btn-close-white" onclick="closeModal()"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="mb-3 small text-muted">
                            <div><strong>Sala / Box:</strong> ${appt.boxName}</div>
                            <div><strong>Prestación:</strong> ${appt.type} — ${appt.reason}</div>
                            <div><strong>Ticket Tótem:</strong> <span class="badge bg-dark font-monospace">${appt.ticket || "Sin Check-In"}</span></div>
                        </div>
                        <div class="d-grid gap-2">
                            <button class="btn btn-outline-primary rounded-pill fw-bold" onclick="closeModal(); simulateCheckInForAppt(${appt.id})">
                                <i class="fa-solid fa-tablet-screen-button me-2"></i>1. Simular Llegada en Tótem (Asignar Ticket)
                            </button>
                            <button class="btn btn-warning fw-bold rounded-pill" onclick="closeModal(); callAppointmentOnTv(${appt.id})">
                                <i class="fa-solid fa-volume-high me-2"></i>2. Llamar por Monitor TV y Megafonía (Con Voz)
                            </button>
                            <button class="btn btn-emerald text-white fw-bold rounded-pill" onclick="closeModal(); openConsultationForAppt(${appt.id})">
                                <i class="fa-solid fa-stethoscope me-2"></i>3. Abrir Estación de Consulta Médica (HCE)
                            </button>
                            <button class="btn btn-outline-dark rounded-pill fw-semibold" onclick="closeModal(); navigateModule('billing')">
                                <i class="fa-solid fa-cash-register me-2"></i>4. Pasar a Cobro en Mostrador / TPV
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.getElementById("modalRoot").innerHTML = html;
}

function rescueWaitlistPatient(id) {
    const w = STATE.waitlist.find(x => x.id === id);
    if (!w) return;
    STATE.waitlist = STATE.waitlist.filter(x => x.id !== id);
    STATE.appointments.push({
        id: Date.now(),
        time: "12:00",
        duration: 30,
        boxId: 1,
        boxName: "Consultorio 1 - Longevidad",
        patientId: 1,
        patientName: w.patient,
        patientDni: "44192831P",
        patientAge: 41,
        patientGender: "F",
        doctor: TENANTS[STATE.currentTenantKey].doctor,
        type: w.specialty,
        reason: "Hueco rescatado automáticamente desde Lista de Espera",
        ticket: "RES-401",
        status: "WaitingRoom",
        arrivalMinAgo: 1
    });
    STATE.agendaSubView = "DAY_GRID";
    renderCurrentModule();
    showToast(`Hueco de las 12:00 h asignado a ${w.patient} y confirmado por WhatsApp`);
}

// ============================================================================
// 2. MÓDULO: ESTACIÓN DE CONSULTA MÉDICA HCE (ClinicConsultation.razor)
// ============================================================================
function renderConsultationModule() {
    const appt = STATE.appointments.find(a => a.id === STATE.activeConsultationApptId) || STATE.appointments[0];
    const ep = STATE.episode;
    const bmi = (ep.vitals.weight / Math.pow(ep.vitals.height / 100, 2)).toFixed(1);

    return `
        <div class="container-fluid py-1 px-2">
            <!-- CABECERA DEL PACIENTE EN CONSULTA (Idéntica a ClinicConsultation.razor) -->
            <div class="card border-0 shadow-sm rounded-4 bg-white p-3 mb-3">
                <div class="d-flex flex-wrap justify-content-between align-items-center gap-3">
                    <div class="d-flex align-items-center gap-3">
                        <button class="btn btn-outline-secondary btn-sm rounded-circle p-2" onclick="navigateModule('agenda')" title="Volver a la Agenda">
                            <i class="fa-solid fa-arrow-left"></i>
                        </button>
                        <div class="avatar-patient">
                            <i class="fa-solid fa-user-doctor"></i>
                        </div>
                        <div>
                            <div class="d-flex flex-wrap align-items-center gap-2">
                                <h4 class="fw-bold text-dark mb-0">${appt.patientName}</h4>
                                <span class="badge bg-light text-dark border">DNI: ${appt.patientDni}</span>
                                <span class="badge bg-primary-subtle text-primary border border-primary-subtle">${appt.patientAge} años</span>
                                <span class="badge bg-secondary-subtle text-secondary border">${appt.patientGender === "F" ? "Mujer" : "Hombre"}</span>
                                ${ep.isSigned ? `<span class="badge bg-success-subtle text-success border border-success-subtle fw-bold"><i class="fa-solid fa-signature me-1"></i>Episodio Firmado (21 CFR Part 11)</span>` : ""}
                            </div>
                            <div class="text-muted small mt-1">
                                <i class="fa-solid fa-door-open text-emerald me-1"></i> <strong>${appt.boxName}</strong> &bull;
                                <i class="fa-solid fa-user-tie ms-2 me-1"></i> ${appt.doctor} &bull;
                                <span class="badge bg-dark font-monospace ms-2">Ticket: ${appt.ticket || "LON-104"}</span>
                            </div>
                        </div>
                    </div>

                    <div class="d-flex flex-wrap align-items-center gap-2">
                        <button class="btn btn-sm btn-outline-info rounded-pill px-3 py-2 fw-semibold" onclick="openTelemedModal()">
                            <i class="fa-solid fa-video me-1"></i> Videoconsulta WebRTC
                        </button>
                        <button class="btn btn-sm btn-outline-primary rounded-pill px-3 py-2 fw-semibold" onclick="orderLabFromConsultation('${appt.patientName}', '${appt.patientDni}')">
                            <i class="fa-solid fa-flask-vial me-1"></i> Solicitar Analítica al LIS
                        </button>
                        <button class="btn btn-sm btn-emerald text-white rounded-pill px-4 py-2 fw-bold shadow-sm" onclick="signClinicalEpisode()">
                            <i class="fa-solid fa-signature me-1"></i> ${ep.isSigned ? "Firmado Digitalmente" : "Firmar y Cerrar Episodio"}
                        </button>
                    </div>
                </div>
            </div>

            <!-- CUERPO EN 2 COLUMNAS (COL-LG-8 + COL-LG-4) -->
            <div class="row g-3">
                <div class="col-lg-8">
                    <!-- 1. EVOLUCIÓN Y CURSO CLÍNICO SOAP -->
                    <div class="card border-0 shadow-sm rounded-4 bg-white p-4 mb-3">
                        <div class="d-flex flex-wrap justify-content-between align-items-center border-bottom pb-2 mb-3 gap-2">
                            <h5 class="fw-bold text-dark mb-0">
                                <i class="fa-solid fa-notes-medical text-emerald me-2"></i> Evolución y Curso Clínico (HCE)
                            </h5>
                            <div class="d-flex gap-1">
                                <button class="btn btn-sm btn-light border rounded-pill px-2 py-0.5" style="font-size: 0.72rem;" onclick="applyConsultationTemplate('longevidad')">+ Plantilla Longevidad</button>
                                <button class="btn btn-sm btn-light border rounded-pill px-2 py-0.5" style="font-size: 0.72rem;" onclick="applyConsultationTemplate('fertilidad')">+ Plantilla Fertilidad</button>
                                <button class="btn btn-sm btn-light border rounded-pill px-2 py-0.5" style="font-size: 0.72rem;" onclick="applyConsultationTemplate('vet')">+ Plantilla Veterinaria</button>
                            </div>
                        </div>

                        <div class="row g-3">
                            <div class="col-12">
                                <label class="form-label small fw-bold text-secondary">Anamnesis y Motivo de Consulta (Subjetivo)</label>
                                <textarea id="epAnamnesis" rows="3" class="form-control form-control-sm" oninput="STATE.episode.anamnesis=this.value">${ep.anamnesis}</textarea>
                            </div>
                            <div class="col-12">
                                <label class="form-label small fw-bold text-secondary">Exploración Física y Pruebas Complementarias (Objetivo)</label>
                                <textarea id="epExploration" rows="2" class="form-control form-control-sm" oninput="STATE.episode.exploration=this.value">${ep.exploration}</textarea>
                            </div>
                            <div class="col-md-4">
                                <label class="form-label small fw-bold text-secondary">Código CIE-10 / SNOMED</label>
                                <input id="epDiagCode" type="text" class="form-control form-control-sm font-monospace" value="${ep.diagnosisCode}" oninput="STATE.episode.diagnosisCode=this.value" />
                            </div>
                            <div class="col-md-8">
                                <label class="form-label small fw-bold text-secondary">Diagnóstico Clínico Principal</label>
                                <input id="epDiagText" type="text" class="form-control form-control-sm fw-semibold" value="${ep.diagnosisText}" oninput="STATE.episode.diagnosisText=this.value" />
                            </div>
                            <div class="col-12">
                                <label class="form-label small fw-bold text-secondary">Plan Terapéutico y Recomendaciones</label>
                                <textarea id="epPlan" rows="3" class="form-control form-control-sm" oninput="STATE.episode.treatmentPlan=this.value">${ep.treatmentPlan}</textarea>
                            </div>
                        </div>
                    </div>

                    <!-- 2. E-PRESCRIPCIÓN OFICIAL (REAL DECRETO 1718/2010) -->
                    <div class="card border-0 shadow-sm rounded-4 bg-white p-4 mb-3">
                        <div class="d-flex flex-wrap justify-content-between align-items-center border-bottom pb-2 mb-3 gap-2">
                            <div>
                                <h5 class="fw-bold text-dark mb-0">
                                    <i class="fa-solid fa-file-prescription text-emerald me-2"></i> Receta Médica Privada Oficial (RD 1718/2010)
                                </h5>
                                <small class="text-muted">Con Código Seguro de Verificación (CSV), QR de dispensación farmacéutica y firma colegiada.</small>
                            </div>
                            <button class="btn btn-sm btn-outline-dark rounded-pill px-3 fw-semibold" onclick="openOfficialPrescriptionPdfModal()">
                                <i class="fa-solid fa-qrcode text-emerald me-1"></i> Ver / Imprimir Receta Oficial QR
                            </button>
                        </div>

                        <div class="row g-2 mb-3 bg-light p-2.5 rounded-3 border">
                            <div class="col-md-4">
                                <input id="newRxMed" type="text" class="form-control form-control-sm" placeholder="Medicamento (ej. Metformina 850mg)" />
                            </div>
                            <div class="col-md-3">
                                <input id="newRxDose" type="text" class="form-control form-control-sm" placeholder="Dosis (ej. 1 comprimido)" />
                            </div>
                            <div class="col-md-3">
                                <input id="newRxFreq" type="text" class="form-control form-control-sm" placeholder="Pauta (ej. Cada 12h - 30 días)" />
                            </div>
                            <div class="col-md-2">
                                <button class="btn btn-sm btn-emerald text-white w-100 fw-bold" onclick="addPrescriptionItem()">+ Recetar</button>
                            </div>
                        </div>

                        <div class="table-responsive">
                            <table class="table table-sm table-hover align-middle mb-0">
                                <thead class="table-light">
                                    <tr>
                                        <th>Medicamento / Principio Activo</th>
                                        <th>Dosis</th>
                                        <th>Frecuencia / Duración</th>
                                        <th>CSV Oficial</th>
                                        <th class="text-end">Quitar</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${ep.prescriptions.map(rx => `
                                        <tr>
                                            <td class="fw-bold text-dark">${rx.med}</td>
                                            <td>${rx.dose}</td>
                                            <td>${rx.freq} (${rx.duration})</td>
                                            <td><span class="badge bg-success-subtle text-success font-monospace">${rx.csv}</span></td>
                                            <td class="text-end">
                                                <button class="btn btn-sm btn-link text-danger p-0" onclick="removePrescriptionItem(${rx.id})"><i class="fa-solid fa-trash"></i></button>
                                            </td>
                                        </tr>
                                    `).join("")}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- 3. CONSENTIMIENTOS INFORMADOS CON FIRMA EN TABLET -->
                    <div class="card border-0 shadow-sm rounded-4 bg-white p-4">
                        <div class="d-flex flex-wrap justify-content-between align-items-center border-bottom pb-2 mb-3 gap-2">
                            <div>
                                <h5 class="fw-bold text-dark mb-0">
                                    <i class="fa-solid fa-file-signature text-emerald me-2"></i> Consentimientos Informados Digitales (Firma en Tablet)
                                </h5>
                                <small class="text-muted">Captura biométrica del trazo manuscrito con sellado SHA-256 inmutable.</small>
                            </div>
                            <button class="btn btn-sm btn-emerald text-white rounded-pill px-3 fw-bold shadow-sm" onclick="openSignaturePadModal()">
                                <i class="fa-solid fa-pen-nib me-1"></i> + Firmar Consentimiento en Pantalla
                            </button>
                        </div>

                        <div class="d-flex flex-column gap-2">
                            ${ep.consents.map(c => `
                                <div class="p-3 rounded-3 border bg-light d-flex flex-wrap justify-content-between align-items-center gap-2">
                                    <div>
                                        <div class="fw-bold text-dark small"><i class="fa-solid fa-shield-check text-success me-1"></i>${c.title}</div>
                                        <div class="text-muted font-monospace" style="font-size: 11px;">Firmado: ${c.signedAt} &bull; SHA-256: ${c.hash}</div>
                                    </div>
                                    <span class="badge bg-success text-white rounded-pill px-3 py-1">Firmado en Tablet</span>
                                </div>
                            `).join("")}
                        </div>
                    </div>
                </div>

                <!-- COLUMNA DERECHA (COL-LG-4): CONSTANTES VITALES Y ANALÍTICAS LIS -->
                <div class="col-lg-4">
                    <div class="card border-0 shadow-sm rounded-4 bg-white p-4 mb-3">
                        <h6 class="fw-bold text-dark border-bottom pb-2 mb-3">
                            <i class="fa-solid fa-heart-pulse text-danger me-2"></i> Constantes Vitales y Biometría
                        </h6>
                        <div class="row g-2">
                            <div class="col-6">
                                <label class="form-label small text-muted mb-0">TA Sistólica (mmHg)</label>
                                <input type="number" class="form-control form-control-sm fw-bold" value="${ep.vitals.sys}" oninput="STATE.episode.vitals.sys=this.value" />
                            </div>
                            <div class="col-6">
                                <label class="form-label small text-muted mb-0">TA Diastólica (mmHg)</label>
                                <input type="number" class="form-control form-control-sm fw-bold" value="${ep.vitals.dia}" oninput="STATE.episode.vitals.dia=this.value" />
                            </div>
                            <div class="col-6">
                                <label class="form-label small text-muted mb-0">Peso (kg)</label>
                                <input type="number" step="0.1" class="form-control form-control-sm fw-bold" value="${ep.vitals.weight}" oninput="STATE.episode.vitals.weight=parseFloat(this.value)||60; renderCurrentModule();" />
                            </div>
                            <div class="col-6">
                                <label class="form-label small text-muted mb-0">Altura (cm)</label>
                                <input type="number" class="form-control form-control-sm fw-bold" value="${ep.vitals.height}" oninput="STATE.episode.vitals.height=parseFloat(this.value)||168; renderCurrentModule();" />
                            </div>
                            <div class="col-12 mt-2">
                                <div class="p-2.5 rounded-3 bg-emerald-subtle border border-emerald d-flex justify-content-between align-items-center">
                                    <span class="small fw-bold">IMC Calculado en Vivo:</span>
                                    <span class="badge bg-emerald text-white fs-6 font-monospace">${bmi} kg/m²</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Resultados LIS vinculados al paciente -->
                    <div class="card border-0 shadow-sm rounded-4 bg-white p-4">
                        <div class="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">
                            <h6 class="fw-bold text-dark mb-0"><i class="fa-solid fa-vial-virus text-primary me-2"></i>Analíticas LIS del Paciente</h6>
                            <button class="btn btn-sm btn-link p-0 text-emerald fw-semibold text-decoration-none" style="font-size: 12px;" onclick="navigateModule('results')">Ver Modo Foco &rarr;</button>
                        </div>
                        ${STATE.sampleOrders[0].results.map(r => `
                            <div class="d-flex justify-content-between align-items-center py-1.5 border-bottom small">
                                <div>
                                    <span class="fw-semibold text-dark">${r.name}</span>
                                    <small class="text-muted d-block">Ref: ${r.min} - ${r.max} ${r.unit}</small>
                                </div>
                                <span class="badge ${r.value < r.min || r.value > r.max ? 'bg-warning text-dark' : 'bg-success-subtle text-success'} font-monospace">
                                    ${r.value} ${r.unit}
                                </span>
                            </div>
                        `).join("")}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function applyConsultationTemplate(type) {
    if (type === "longevidad") {
        STATE.episode.anamnesis = "Revisión de programa de Longevidad y Biohacking. Objetivo: reducir edad biológica epigenética y optimizar vitamina D3 y sensibilidad a la insulina.";
        STATE.episode.diagnosisCode = "Z00.0 / E55.9";
        STATE.episode.diagnosisText = "Protocolo de Optimización Biológica y Longevidad";
        STATE.episode.treatmentPlan = "1. Vitamina D3 25.000 UI + K2.\n2. Berberina 500mg pre-cena.\n3. Control de biomarcadores en 60 días.";
    } else if (type === "fertilidad") {
        STATE.episode.anamnesis = "Estudio de fertilidad y reserva ovárica. Ciclos regulares de 28 días. Se evalúa AMH ultrasensible y recuento de folículos antrales.";
        STATE.episode.diagnosisCode = "N97.9";
        STATE.episode.diagnosisText = "Estudio de Reserva Ovárica y Planificación Reproductiva";
        STATE.episode.treatmentPlan = "1. Ácido Fólico Activo (Metilfolato) + Coenzima Q10 Ubiquinol 200mg.\n2. Programar control folicular.";
    } else {
        STATE.episode.anamnesis = "Tutor acude con mascota para chequeo geriátrico anual y control de función renal temprana mediante biomarcador SDMA.";
        STATE.episode.diagnosisCode = "VET-CHK-01";
        STATE.episode.diagnosisText = "Chequeo Preventivo Veterinario por Especie";
        STATE.episode.treatmentPlan = "1. Dieta renal preventiva y ácidos grasos Omega-3.\n2. Desparasitación trimestral sellada.";
    }
    renderCurrentModule();
    showToast("Plantilla clínica aplicada al episodio actual");
}

function addPrescriptionItem() {
    const med = document.getElementById("newRxMed").value.trim();
    const dose = document.getElementById("newRxDose").value.trim() || "1 comp.";
    const freq = document.getElementById("newRxFreq").value.trim() || "Cada 24 horas";
    if (!med) return;

    STATE.episode.prescriptions.push({
        id: Date.now(),
        code: "VERI-RX-88492-MAD",
        csv: "CSV-" + Math.floor(1000 + Math.random() * 9000) + "-2026-XADES",
        med: med,
        dose: dose,
        freq: freq,
        duration: "30 días",
        packs: 1
    });
    renderCurrentModule();
    showToast(`Fármaco '${med}' añadido a la e-Receta Oficial RD 1718/2010`);
}

function removePrescriptionItem(id) {
    STATE.episode.prescriptions = STATE.episode.prescriptions.filter(x => x.id !== id);
    renderCurrentModule();
}

function signClinicalEpisode() {
    STATE.episode.isSigned = true;
    renderCurrentModule();
    showToast("Episodio clínico firmado electrónicamente y sellado en Audit Trail (21 CFR Part 11)");
}

function orderLabFromConsultation(patientName, patientDni) {
    const newCode = "261125-00" + (STATE.sampleOrders.length + 42);
    STATE.sampleOrders.unshift({
        code: newCode,
        patientId: 1,
        patientName: patientName,
        patientDni: patientDni,
        patientAge: 38,
        patientGender: "Mujer",
        species: "Human",
        ownerName: null,
        date: "25/11/2026 " + new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
        origin: "Petición Directa desde Consulta HCE",
        isUrgent: true,
        status: "Pendiente",
        techValidatedBy: null,
        facultyValidatedBy: null,
        profiles: ["Perfil Longevidad & Biohacking 360"],
        tubes: [{ barcode: `${newCode}-T01`, type: "Tubo Tapón Oro (Suero Gel 5mL)", color: "#F59E0B" }],
        results: [
            { code: "GLU", name: "Glucosa Basal en Suero", value: 91, prevValue: 86, unit: "mg/dL", min: 70, max: 105, panicMin: 45, panicMax: 240, comment: "" },
            { code: "VITD", name: "Vitamina D (25-OH Colecalciferol)", value: 48.0, prevValue: 23.4, unit: "ng/mL", min: 30, max: 100, panicMin: 10, panicMax: 150, comment: "" },
            { code: "PCRUS", name: "Proteína C Reactiva Ultrasensible", value: 0.35, prevValue: 0.42, unit: "mg/L", min: 0, max: 1.0, panicMin: 0, panicMax: 10, comment: "" }
        ]
    });
    STATE.activeOrderCode = newCode;
    showToast(`Petición Analítica #${newCode} enviada al Worklist del Laboratorio LIS`);
    navigateModule("results");
}

function openOfficialPrescriptionPdfModal() {
    const appt = STATE.appointments.find(a => a.id === STATE.activeConsultationApptId) || STATE.appointments[0];
    const t = TENANTS[STATE.currentTenantKey];
    const html = `
        <div class="modal fade show d-block" tabindex="-1" style="background: rgba(15,23,42,0.6);">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                    <div class="modal-header bg-dark text-white py-3 px-4">
                        <h5 class="modal-title fw-bold"><i class="fa-solid fa-file-prescription text-emerald me-2"></i>Receta Médica Privada Oficial (RD 1718/2010)</h5>
                        <button type="button" class="btn-close btn-close-white" onclick="closeModal()"></button>
                    </div>
                    <div class="modal-body p-4 bg-white">
                        <div class="border border-2 border-dark rounded-3 p-4">
                            <div class="d-flex justify-content-between align-items-start border-bottom border-dark pb-3 mb-3">
                                <div>
                                    <h5 class="fw-bold text-dark mb-0">${t.shortName}</h5>
                                    <div class="small text-muted">NICA Registro Sanitario: <strong>${t.nica}</strong> &bull; CIF: ${t.taxId}</div>
                                    <span class="badge bg-success mt-1">RECETA MÉDICA PRIVADA OFICIAL &bull; REAL DECRETO 1718/2010</span>
                                </div>
                                <div class="text-end font-monospace small">
                                    <div class="fw-bold">Nº RECETA: VERI-RX-88492-MAD</div>
                                    <div>CSV: CSV-9941-2026-XADES</div>
                                    <div>Fecha: 25/11/2026</div>
                                </div>
                            </div>

                            <div class="row g-2 mb-3 p-2 bg-light rounded border small">
                                <div class="col-md-6"><strong>Paciente:</strong> ${appt.patientName} (DNI: ${appt.patientDni})</div>
                                <div class="col-md-6"><strong>Prescriptor:</strong> ${t.doctor} (${t.role})</div>
                            </div>

                            <h6 class="fw-bold text-uppercase small text-secondary mb-2">Prescripción Farmacológica:</h6>
                            <table class="table table-bordered table-sm small mb-4">
                                <thead class="table-light">
                                    <tr>
                                        <th>Medicamento / Principio Activo</th>
                                        <th>Dosis</th>
                                        <th>Pauta y Duración</th>
                                        <th class="text-center">Envases</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${STATE.episode.prescriptions.map(rx => `
                                        <tr>
                                            <td class="fw-bold">${rx.med}</td>
                                            <td>${rx.dose}</td>
                                            <td>${rx.freq} (${rx.duration})</td>
                                            <td class="text-center">${rx.packs}</td>
                                        </tr>
                                    `).join("")}
                                </tbody>
                            </table>

                            <div class="d-flex justify-content-between align-items-center pt-3 border-top">
                                <div class="small text-muted">
                                    <div><strong>Firma Electrónica Avanzada XAdES-BES:</strong> Sellado por ${t.doctor}</div>
                                    <div>Dispensación verificable por oficina de farmacia mediante lectura de QR / CSV.</div>
                                </div>
                                <div class="text-center p-2 border rounded bg-light">
                                    <i class="fa-solid fa-qrcode fs-1 text-dark"></i>
                                    <div class="font-monospace" style="font-size: 9px;">VERI-RX-88492</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer bg-light py-2 px-4">
                        <button class="btn btn-sm btn-outline-secondary rounded-pill px-3" onclick="closeModal()">Cerrar</button>
                        <button class="btn btn-sm btn-dark rounded-pill px-4 fw-bold" onclick="window.print()">
                            <i class="fa-solid fa-print me-1"></i>Imprimir / Descargar PDF
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.getElementById("modalRoot").innerHTML = html;
}

function openSignaturePadModal() {
    const appt = STATE.appointments.find(a => a.id === STATE.activeConsultationApptId) || STATE.appointments[0];
    const html = `
        <div class="modal fade show d-block" tabindex="-1" style="background: rgba(15,23,42,0.6);">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                    <div class="modal-header bg-dark text-white py-3 px-4">
                        <h5 class="modal-title fw-bold"><i class="fa-solid fa-signature text-emerald me-2"></i>Firma Biométrica en Tablet — Consentimiento Informado</h5>
                        <button type="button" class="btn-close btn-close-white" onclick="closeModal()"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="mb-3">
                            <label class="form-label small fw-bold">Documento de Consentimiento</label>
                            <select id="consentTitleSelect" class="form-select form-select-sm">
                                <option value="Consentimiento Informado para Terapia de Optimización Hormonal y Longevidad">Consentimiento Informado para Terapia de Optimización Hormonal y Longevidad</option>
                                <option value="Consentimiento para Extracción Analítica y Estudio Genético / Epigenético">Consentimiento para Extracción Analítica y Estudio Genético / Epigenético</option>
                                <option value="Consentimiento Quirúrgico / Sedación Veterinaria">Consentimiento Quirúrgico / Sedación Veterinaria</option>
                            </select>
                        </div>
                        <div class="p-3 rounded-3 bg-light border small text-muted mb-3" style="max-height: 110px; overflow-y: auto;">
                            Yo, <strong>${appt.patientName}</strong> con documento <strong>${appt.patientDni}</strong>, declaro haber sido informado/a de forma clara por <strong>${TENANTS[STATE.currentTenantKey].doctor}</strong> sobre los objetivos, beneficios y posibles riesgos del procedimiento clínico y autorizo su realización conforme al RGPD UE 2016/679 y Ley 41/2002 de Autonomía del Paciente.
                        </div>
                        <div class="d-flex justify-content-between align-items-center mb-1">
                            <span class="small fw-bold text-dark"><i class="fa-solid fa-pen-fancy text-emerald me-1"></i>Firme aquí con el dedo o con el ratón:</span>
                            <button class="btn btn-sm btn-link text-danger text-decoration-none p-0" onclick="clearModalCanvas()">Borrar trazo</button>
                        </div>
                        <div class="border border-2 border-emerald rounded-3 bg-white overflow-hidden">
                            <canvas id="modalSigCanvas" width="700" height="190" style="width: 100%; height: 190px; cursor: crosshair; touch-action: none;"></canvas>
                        </div>
                    </div>
                    <div class="modal-footer bg-light py-2 px-4">
                        <button class="btn btn-sm btn-outline-secondary rounded-pill px-3" onclick="closeModal()">Cancelar</button>
                        <button class="btn btn-sm btn-emerald text-white rounded-pill px-4 fw-bold" onclick="saveSignedConsentFromModal()">
                            <i class="fa-solid fa-shield-check me-1"></i>Sellar Consentimiento con Hash SHA-256
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.getElementById("modalRoot").innerHTML = html;
    setTimeout(initModalCanvas, 50);
}

function initModalCanvas() {
    const canvas = document.getElementById("modalSigCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.strokeStyle = "#0F172A";
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    let drawing = false;

    const getPos = (e) => {
        const r = canvas.getBoundingClientRect();
        const cx = e.touches ? e.touches[0].clientX : e.clientX;
        const cy = e.touches ? e.touches[0].clientY : e.clientY;
        return { x: (cx - r.left) * (canvas.width / r.width), y: (cy - r.top) * (canvas.height / r.height) };
    };
    canvas.addEventListener("mousedown", e => { drawing = true; const p = getPos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); });
    canvas.addEventListener("mousemove", e => { if (!drawing) return; const p = getPos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); });
    window.addEventListener("mouseup", () => drawing = false);
    canvas.addEventListener("touchstart", e => { drawing = true; const p = getPos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); e.preventDefault(); }, { passive: false });
    canvas.addEventListener("touchmove", e => { if (!drawing) return; const p = getPos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); e.preventDefault(); }, { passive: false });
    canvas.addEventListener("touchend", () => drawing = false);
}

function clearModalCanvas() {
    const canvas = document.getElementById("modalSigCanvas");
    if (canvas) canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
}

function saveSignedConsentFromModal() {
    const title = document.getElementById("consentTitleSelect")?.value || "Consentimiento Informado";
    const hash = Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
    STATE.episode.consents.unshift({
        id: Date.now(),
        title: title,
        signedAt: "25/11/2026 " + new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
        hash: hash,
        signed: true
    });
    closeModal();
    renderCurrentModule();
    showToast("Consentimiento firmado en tablet y sellado con hash SHA-256");
}

function openTelemedModal() {
    const appt = STATE.appointments.find(a => a.id === STATE.activeConsultationApptId) || STATE.appointments[0];
    const html = `
        <div class="modal fade show d-block" tabindex="-1" style="background: rgba(15,23,42,0.65);">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content border-0 shadow-lg rounded-4 overflow-hidden bg-dark text-white">
                    <div class="modal-header border-secondary py-3 px-4">
                        <h5 class="modal-title fw-bold"><i class="fa-solid fa-video text-info me-2"></i>Sala de Videoconsulta Segura WebRTC — ${appt.patientName}</h5>
                        <button type="button" class="btn-close btn-close-white" onclick="closeModal()"></button>
                    </div>
                    <div class="modal-body p-4 text-center">
                        <div class="rounded-4 p-5 mb-3 position-relative d-flex flex-column align-items-center justify-content-center" style="background: radial-gradient(circle, #1E293B 0%, #0F172A 100%); min-height: 280px; border: 1px solid #334155;">
                            <div class="rounded-circle bg-emerald text-white d-flex align-items-center justify-content-center mb-3 shadow-lg" style="width: 84px; height: 84px; font-size: 2rem;">
                                <i class="fa-solid fa-user-check"></i>
                            </div>
                            <h5 class="fw-bold mb-1">${appt.patientName}</h5>
                            <span class="badge bg-success rounded-pill px-3 py-1 mb-2">● Canal Cifrado Punto a Punto (DTLS-SRTP)</span>
                            <small class="text-white-50">Sala ID: verisuite-room-88492 &bull; Grabación deshabilitada por cumplimiento RGPD</small>
                        </div>
                        <div class="d-flex justify-content-center gap-3">
                            <button class="btn btn-outline-light rounded-circle p-3"><i class="fa-solid fa-microphone"></i></button>
                            <button class="btn btn-outline-light rounded-circle p-3"><i class="fa-solid fa-camera"></i></button>
                            <button class="btn btn-outline-info rounded-pill px-4" onclick="showToast('Enlace de videoconsulta reenviado por SMS/WhatsApp al paciente')">
                                <i class="fa-brands fa-whatsapp me-1"></i>Enviar Enlace al Paciente
                            </button>
                            <button class="btn btn-danger rounded-pill px-4 fw-bold" onclick="closeModal()">Finalizar Llamada</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.getElementById("modalRoot").innerHTML = html;
}

// ============================================================================
// 3. MÓDULO: WORKLIST DE LABORATORIO LIS (WorkList.razor)
// ============================================================================
function renderWorklistModule() {
    return `
        <div class="container-fluid py-1 px-2">
            <div class="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-3">
                <div>
                    <h3 class="fw-bold text-dark mb-0 d-flex align-items-center gap-2">
                        <i class="fa-solid fa-list-check text-emerald"></i> Worklist de Laboratorio Clínico (LIS)
                    </h3>
                    <small class="text-muted">Control en tiempo real de muestras recepcionadas, contenedores con código de barras, validación técnica y firma facultativa.</small>
                </div>
                <div class="d-flex gap-2">
                    <button class="btn btn-outline-primary rounded-pill px-3 fw-semibold" onclick="navigateModule('catalog')">
                        <i class="fa-solid fa-sliders me-1"></i> Configurar Catálogo (6.622 Tests)
                    </button>
                    <button class="btn btn-emerald text-white rounded-pill px-4 fw-bold shadow-sm" onclick="navigateModule('order-entry')">
                        <i class="fa-solid fa-circle-plus me-1"></i> + Nueva Muestra (F10)
                    </button>
                </div>
            </div>

            <!-- KPIs del Worklist -->
            <div class="row g-3 mb-4">
                <div class="col-6 col-md-3">
                    <div class="card border-0 shadow-sm rounded-4 p-3 bg-white kpi-card-primary h-100">
                        <div class="d-flex justify-content-between align-items-center">
                            <div>
                                <small class="text-muted text-uppercase fw-bold" style="font-size: 11px;">Total Muestras Activas</small>
                                <div class="fs-3 fw-bold text-primary font-monospace my-1">${STATE.sampleOrders.length}</div>
                                <small class="text-primary"><i class="fa-solid fa-barcode me-1"></i>Trazabilidad Barcode 100%</small>
                            </div>
                            <div class="p-3 bg-primary-subtle rounded-circle d-flex align-items-center justify-content-center" style="width:46px;height:46px;">
                                <i class="fa-solid fa-vials fs-5"></i>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-6 col-md-3">
                    <div class="card border-0 shadow-sm rounded-4 p-3 bg-white kpi-card-danger h-100">
                        <div class="d-flex justify-content-between align-items-center">
                            <div>
                                <small class="text-muted text-uppercase fw-bold" style="font-size: 11px;">Urgentes (STAT)</small>
                                <div class="fs-3 fw-bold text-danger font-monospace my-1">${STATE.sampleOrders.filter(o => o.isUrgent).length}</div>
                                <small class="text-danger"><i class="fa-solid fa-bolt me-1"></i>Prioridad en analizador</small>
                            </div>
                            <div class="p-3 bg-danger-subtle rounded-circle d-flex align-items-center justify-content-center" style="width:46px;height:46px;">
                                <i class="fa-solid fa-bell-concierge fs-5"></i>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-6 col-md-3">
                    <div class="card border-0 shadow-sm rounded-4 p-3 bg-white kpi-card-warning h-100">
                        <div class="d-flex justify-content-between align-items-center">
                            <div>
                                <small class="text-muted text-uppercase fw-bold" style="font-size: 11px;">Pendientes de Firma</small>
                                <div class="fs-3 fw-bold text-warning-emphasis font-monospace my-1">${STATE.sampleOrders.filter(o => o.status !== "Validado Facultativo").length}</div>
                                <small class="text-warning-emphasis"><i class="fa-solid fa-microscope me-1"></i>En Modo Foco Analítico</small>
                            </div>
                            <div class="p-3 bg-warning-subtle rounded-circle d-flex align-items-center justify-content-center" style="width:46px;height:46px;">
                                <i class="fa-solid fa-hourglass-half fs-5"></i>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-6 col-md-3">
                    <div class="card border-0 shadow-sm rounded-4 p-3 bg-white kpi-card-success h-100">
                        <div class="d-flex justify-content-between align-items-center">
                            <div>
                                <small class="text-muted text-uppercase fw-bold" style="font-size: 11px;">Informes Emitidos</small>
                                <div class="fs-3 fw-bold text-success font-monospace my-1">${STATE.sampleOrders.filter(o => o.status === "Validado Facultativo").length}</div>
                                <small class="text-success"><i class="fa-solid fa-file-pdf me-1"></i>QuestPDF + Portal SMS</small>
                            </div>
                            <div class="p-3 bg-success-subtle rounded-circle d-flex align-items-center justify-content-center" style="width:46px;height:46px;">
                                <i class="fa-solid fa-file-circle-check fs-5"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Tabla de Órdenes -->
            <div class="card border-0 shadow-sm rounded-4 bg-white overflow-hidden">
                <div class="card-header bg-white py-3 px-4 border-bottom d-flex justify-content-between align-items-center">
                    <div class="d-flex align-items-center gap-2">
                        <h5 class="fw-bold mb-0 text-dark">Listado de Peticiones y Muestras</h5>
                        <span class="badge bg-emerald-subtle rounded-pill font-monospace">${STATE.sampleOrders.length} muestras activas</span>
                    </div>
                    <span class="badge bg-light"><i class="fa-solid fa-circle-info text-emerald me-1"></i>Pulsa "Modo Foco" para editar y validar biomarcadores</span>
                </div>
                <div class="table-responsive">
                    <table class="table table-hover align-middle mb-0">
                        <thead class="table-light">
                            <tr>
                                <th class="ps-4">Código Muestra</th>
                                <th>Fecha / Origen</th>
                                <th>Paciente / Especie</th>
                                <th>Perfiles y Tubos Extraídos</th>
                                <th>Estado Validación</th>
                                <th class="text-end pe-4">Acciones LIS</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${STATE.sampleOrders.map(o => `
                                <tr>
                                    <td class="ps-4">
                                        <div class="d-flex align-items-center gap-2">
                                            <span class="badge bg-dark font-monospace px-3 py-1" style="font-size: 0.82rem;">
                                                <i class="fa-solid fa-barcode me-1 text-info"></i>${o.code}
                                            </span>
                                            ${o.isUrgent ? `<span class="badge bg-danger rounded-pill"><i class="fa-solid fa-bolt"></i> STAT</span>` : ""}
                                        </div>
                                    </td>
                                    <td>
                                        <div class="fw-bold text-dark small"><i class="fa-regular fa-calendar text-emerald me-1"></i>${o.date}</div>
                                        <span class="badge bg-secondary-subtle mt-1" style="font-size: 10.5px;">${o.origin}</span>
                                    </td>
                                    <td>
                                        <div class="d-flex align-items-center gap-2">
                                            <div class="rounded-circle text-white fw-bold d-flex align-items-center justify-content-center flex-shrink-0 shadow-sm"
                                                 style="width: 34px; height: 34px; font-size: 0.78rem; background: ${o.species !== 'Human' ? 'linear-gradient(135deg, #D97706, #B45309)' : 'linear-gradient(135deg, #05B292, #00735E)'};">
                                                ${getInitials(o.patientName)}
                                            </div>
                                            <div>
                                                <div class="fw-bold text-dark">
                                                    ${o.species !== "Human" ? `<i class="fa-solid fa-paw text-warning me-1"></i>` : ""}
                                                    ${o.patientName}
                                                </div>
                                                <div class="d-flex flex-wrap align-items-center gap-1 mt-1">
                                                    <span class="badge bg-light font-monospace" style="font-size: 10.5px;">${o.patientDni}</span>
                                                    <span class="badge ${o.patientGender === 'Hombre' || o.patientGender === 'Macho' ? 'bg-primary-subtle' : 'bg-pink-subtle'}" style="font-size: 10.5px;">
                                                        ${o.patientGender} &bull; ${o.patientAge} a
                                                    </span>
                                                    ${o.species !== "Human" ? `<span class="badge bg-warning-subtle" style="font-size: 10.5px;">${o.species}</span>` : ""}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div class="d-flex flex-wrap gap-1 mb-1">
                                            ${o.profiles.map(pr => `<span class="badge bg-emerald-subtle">${pr}</span>`).join("")}
                                        </div>
                                        <div class="d-flex flex-wrap gap-1">
                                            ${o.tubes.map(t => `
                                                <span class="badge bg-white font-monospace" style="font-size: 10.5px; border-left: 4px solid ${t.color} !important;">
                                                    <span class="d-inline-block rounded-circle me-1" style="width:8px;height:8px;background:${t.color};"></span>
                                                    ${t.barcode} (${t.type.split('(')[0].trim()})
                                                </span>
                                            `).join("")}
                                        </div>
                                    </td>
                                    <td>
                                        ${o.status === 'Validado Facultativo'
                                            ? `<span class="badge bg-success-subtle rounded-pill px-3 py-1"><i class="fa-solid fa-circle-check me-1"></i>Validado Facultativo</span>`
                                            : (o.status === 'Validado Técnico'
                                                ? `<span class="badge bg-info-subtle rounded-pill px-3 py-1"><i class="fa-solid fa-microscope me-1"></i>Validado Técnico</span>`
                                                : `<span class="badge bg-warning-subtle rounded-pill px-3 py-1"><i class="fa-solid fa-clock me-1"></i>${o.status}</span>`)}
                                    </td>
                                    <td class="text-end pe-4">
                                        <div class="btn-group btn-group-sm shadow-sm">
                                            <button class="btn btn-emerald text-white fw-bold px-3" onclick="openOrderInFocusMode('${o.code}')">
                                                <i class="fa-solid fa-vial-virus me-1"></i>Modo Foco
                                            </button>
                                            <button class="btn btn-white fw-semibold px-2" onclick="openLabReportPdfModal('${o.code}')" title="Previsualizar Informe PDF Oficial">
                                                <i class="fa-solid fa-file-pdf text-danger me-1"></i>PDF
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

function openOrderInFocusMode(orderCode) {
    STATE.activeOrderCode = orderCode;
    navigateModule("results");
}

// ============================================================================
// 4. MÓDULO: NUEVA MUESTRA F10 (OrderEntry.razor)
// ============================================================================
function renderOrderEntryModule() {
    const p = STATE.patients.find(x => x.id === STATE.orderEntrySelectedPatientId) || STATE.patients[0];

    // Calcular tubos requeridos según perfiles y pruebas marcados
    const requiredTubes = [];
    STATE.orderEntrySelectedProfiles.forEach(pCode => {
        const prof = STATE.catalogProfiles.find(x => x.code === pCode);
        if (prof && !requiredTubes.some(t => t.info === prof.tubeInfo)) {
            requiredTubes.push({ info: prof.tubeInfo, color: prof.tubeColor });
        }
    });
    STATE.orderEntrySelectedTests.forEach(tCode => {
        const tst = STATE.catalogTests.find(x => x.code === tCode);
        if (tst && !requiredTubes.some(t => t.info === tst.tubeInfo)) {
            requiredTubes.push({ info: tst.tubeInfo, color: tst.tubeColor });
        }
    });

    return `
        <div class="container-fluid py-1 px-2">
            <div class="row g-3">
                <!-- COLUMNA 1: PACIENTE / MASCOTA -->
                <div class="col-12 col-lg-3">
                    <div class="card border-0 shadow-sm rounded-4 h-100 bg-white">
                        <div class="card-header bg-white py-3 px-3 border-bottom d-flex justify-content-between align-items-center">
                            <span class="fw-bold text-dark small"><i class="fa-solid fa-user-check text-emerald me-1"></i>1. Filiación Paciente</span>
                            <span class="badge bg-success-subtle text-success border border-success-subtle">Asignado</span>
                        </div>
                        <div class="card-body p-3">
                            <label class="form-label small fw-bold text-muted">Cambiar Paciente o Mascota:</label>
                            <select class="form-select form-select-sm mb-3" onchange="STATE.orderEntrySelectedPatientId=parseInt(this.value); renderCurrentModule();">
                                ${STATE.patients.map(pat => `<option value="${pat.id}" ${pat.id === p.id ? 'selected' : ''}>${pat.species !== 'Human' ? '🐾 ' : ''}${pat.name} (${pat.dni})</option>`).join("")}
                            </select>

                            <div class="p-3 rounded-4 border border-success border-opacity-50 bg-success bg-opacity-10 mb-3">
                                <div class="fw-bold text-dark fs-6 mb-1">
                                    ${p.species !== "Human" ? `<i class="fa-solid fa-paw text-warning me-1"></i>` : ""}
                                    ${p.name}
                                </div>
                                <div class="d-flex flex-wrap gap-1 mb-2">
                                    <span class="badge bg-white text-dark border">${p.gender} &bull; ${p.age} años</span>
                                    <span class="badge bg-dark font-monospace">${p.dni}</span>
                                    ${p.species !== "Human" ? `<span class="badge bg-warning text-dark">${p.species} (${p.breed})</span>` : ""}
                                </div>
                                ${p.owner ? `<div class="small text-dark mb-1"><i class="fa-solid fa-user-shield text-emerald me-1"></i><strong>Tutor:</strong> ${p.owner}</div>` : ""}
                                <div class="small text-muted"><i class="fa-solid fa-phone me-1"></i>${p.phone}</div>
                                <div class="mt-2"><span class="badge bg-success text-white"><i class="fa-solid fa-shield-check me-1"></i>Consentimiento RGPD Vigente</span></div>
                            </div>

                            <div class="form-check form-switch mb-2">
                                <input class="form-check-input" type="checkbox" id="urgCheck" ${STATE.orderEntryUrgent ? 'checked' : ''} onchange="STATE.orderEntryUrgent=this.checked" />
                                <label class="form-check-label small fw-bold text-danger" for="urgCheck">Prioridad Urgente (STAT)</label>
                            </div>
                            <label class="form-label small fw-bold text-muted">Observaciones Pre-Analíticas</label>
                            <textarea rows="2" class="form-control form-control-sm" oninput="STATE.orderEntryNotes=this.value">${STATE.orderEntryNotes}</textarea>
                        </div>
                    </div>
                </div>

                <!-- COLUMNA 2: SELECCIÓN DE PERFILES Y BIOMARCADORES -->
                <div class="col-12 col-lg-5">
                    <div class="card border-0 shadow-sm rounded-4 h-100 bg-white">
                        <div class="card-header bg-white py-3 px-3 border-bottom d-flex justify-content-between align-items-center">
                            <span class="fw-bold text-dark small"><i class="fa-solid fa-layer-group text-emerald me-1"></i>2. Seleccionar Perfiles y Pruebas Analíticas</span>
                            <button class="btn btn-sm btn-link p-0 text-emerald text-decoration-none small" onclick="navigateModule('catalog')">+ Configurar Catálogo</button>
                        </div>
                        <div class="card-body p-3" style="max-height: 540px; overflow-y: auto;">
                            <div class="text-uppercase fw-bold text-muted mb-2" style="font-size: 11px;">Perfiles Analíticos Combinados:</div>
                            <div class="d-flex flex-column gap-2 mb-4">
                                ${STATE.catalogProfiles.filter(pr => pr.active).map(pr => {
                                    const checked = STATE.orderEntrySelectedProfiles.includes(pr.code);
                                    return `
                                        <div class="p-2.5 rounded-3 border ${checked ? 'border-emerald bg-emerald-subtle' : 'bg-light'} d-flex justify-content-between align-items-center"
                                             style="cursor: pointer;" onclick="toggleOrderEntryProfile('${pr.code}')">
                                            <div>
                                                <div class="fw-bold text-dark small">
                                                    <input type="checkbox" class="form-check-input me-2" ${checked ? 'checked' : ''} />
                                                    [${pr.code}] ${pr.name}
                                                </div>
                                                <div class="text-muted" style="font-size: 11px;">Incluye: ${pr.items.join(", ")}</div>
                                            </div>
                                            <span class="badge bg-white text-dark border">${pr.price.toFixed(2)} €</span>
                                        </div>
                                    `;
                                }).join("")}
                            </div>

                            <div class="text-uppercase fw-bold text-muted mb-2" style="font-size: 11px;">Pruebas / Biomarcadores Individuales:</div>
                            <div class="row g-2">
                                ${STATE.catalogTests.filter(t => t.active).map(t => {
                                    const checked = STATE.orderEntrySelectedTests.includes(t.code);
                                    return `
                                        <div class="col-6">
                                            <div class="p-2 rounded-3 border ${checked ? 'border-primary bg-primary-subtle' : 'bg-white'} d-flex align-items-center justify-content-between"
                                                 style="cursor: pointer;" onclick="toggleOrderEntryTest('${t.code}')">
                                                <div class="text-truncate small">
                                                    <input type="checkbox" class="form-check-input me-1" ${checked ? 'checked' : ''} />
                                                    <strong>${t.code}</strong> · ${t.shortName}
                                                </div>
                                                <span class="d-inline-block rounded-circle flex-shrink-0" style="width:10px;height:10px;background:${t.tubeColor};"></span>
                                            </div>
                                        </div>
                                    `;
                                }).join("")}
                            </div>
                        </div>
                    </div>
                </div>

                <!-- COLUMNA 3: CONTENEDORES / TUBOS CALCULADOS Y REGISTRO F10 -->
                <div class="col-12 col-lg-4">
                    <div class="card border-0 shadow-sm rounded-4 h-100 bg-white d-flex flex-column justify-content-between">
                        <div>
                            <div class="card-header bg-dark text-white py-3 px-3">
                                <span class="fw-bold small"><i class="fa-solid fa-barcode text-emerald me-2"></i>3. Contenedores y Etiquetas Barcode a Extraer</span>
                            </div>
                            <div class="card-body p-3">
                                <p class="text-muted small mb-3">El motor pre-analítico agrupa automáticamente las determinaciones en los siguientes tubos físicos:</p>
                                <div class="d-flex flex-column gap-2 mb-3">
                                    ${requiredTubes.length === 0 ? `<div class="alert alert-warning small">Selecciona al menos un perfil o prueba en la columna central.</div>` : ""}
                                    ${requiredTubes.map((t, idx) => `
                                        <div class="p-3 rounded-3 border bg-light d-flex align-items-center justify-content-between">
                                            <div class="d-flex align-items-center gap-3">
                                                <div class="rounded-3 shadow-sm d-flex align-items-center justify-content-center text-white"
                                                     style="width: 38px; height: 38px; background-color: ${t.color};">
                                                    <i class="fa-solid fa-vial"></i>
                                                </div>
                                                <div>
                                                    <div class="fw-bold text-dark small">${t.info}</div>
                                                    <div class="font-monospace text-muted" style="font-size: 11px;">
                                                        <i class="fa-solid fa-barcode me-1"></i>261125-00${STATE.sampleOrders.length + 42}-T0${idx + 1}
                                                    </div>
                                                </div>
                                            </div>
                                            <span class="badge bg-dark">1x Tubo</span>
                                        </div>
                                    `).join("")}
                                </div>
                            </div>
                        </div>

                        <div class="p-3 border-top bg-light">
                            <button class="btn btn-emerald text-white w-100 py-3 rounded-pill fw-bold shadow-sm fs-6" onclick="submitNewSampleOrderF10()">
                                <i class="fa-solid fa-print me-2"></i>Registrar Muestra e Imprimir Barcodes (F10)
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function toggleOrderEntryProfile(code) {
    const idx = STATE.orderEntrySelectedProfiles.indexOf(code);
    if (idx >= 0) STATE.orderEntrySelectedProfiles.splice(idx, 1);
    else STATE.orderEntrySelectedProfiles.push(code);
    renderCurrentModule();
}

function toggleOrderEntryTest(code) {
    const idx = STATE.orderEntrySelectedTests.indexOf(code);
    if (idx >= 0) STATE.orderEntrySelectedTests.splice(idx, 1);
    else STATE.orderEntrySelectedTests.push(code);
    renderCurrentModule();
}

function submitNewSampleOrderF10() {
    const p = STATE.patients.find(x => x.id === STATE.orderEntrySelectedPatientId) || STATE.patients[0];
    const newCode = "261125-00" + (STATE.sampleOrders.length + 42);

    const profNames = STATE.orderEntrySelectedProfiles.map(c => STATE.catalogProfiles.find(x => x.code === c)?.name || c);
    if (STATE.orderEntrySelectedTests.length > 0) {
        profNames.push("Pruebas: " + STATE.orderEntrySelectedTests.join(", "));
    }

    STATE.sampleOrders.unshift({
        code: newCode,
        patientId: p.id,
        patientName: p.name,
        patientDni: p.dni,
        patientAge: p.age,
        patientGender: p.gender,
        species: p.species,
        ownerName: p.owner,
        date: "25/11/2026 " + new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
        origin: "Recepción F10",
        isUrgent: STATE.orderEntryUrgent,
        status: "En Proceso",
        techValidatedBy: null,
        facultyValidatedBy: null,
        profiles: profNames.length ? profNames : ["Perfil Bioquímico General"],
        tubes: [
            { barcode: `${newCode}-T01`, type: "Tubo Tapón Oro (Suero Gel 5mL)", color: "#F59E0B" },
            { barcode: `${newCode}-T02`, type: "Tubo Tapón Lila (Sangre EDTA K3)", color: "#8B5CF6" }
        ],
        results: [
            { code: "GLU", name: "Glucosa Basal en Suero", value: 94, prevValue: 89, unit: "mg/dL", min: 70, max: 105, panicMin: 45, panicMax: 240, comment: "" },
            { code: "VITD", name: "Vitamina D (25-OH Colecalciferol)", value: 27.5, prevValue: 22.0, unit: "ng/mL", min: 30, max: 100, panicMin: 10, panicMax: 150, comment: "Déficit leve" },
            { code: "AMH", name: "Hormona Antimülleriana (AMH)", value: 3.10, prevValue: 3.05, unit: "ng/mL", min: 1.2, max: 4.5, panicMin: 0.1, panicMax: 12.0, comment: "" },
            { code: "PCRUS", name: "Proteína C Reactiva Ultrasensible", value: 0.45, prevValue: 0.60, unit: "mg/L", min: 0.0, max: 1.0, panicMin: 0.0, panicMax: 10.0, comment: "" }
        ]
    });

    STATE.activeOrderCode = newCode;
    showToast(`¡Muestra #${newCode} creada e impresa! Abriendo Modo Foco para validación...`);
    navigateModule("results");
}

// ============================================================================
// 5. MÓDULO: RESULTADOS MODO FOCO ANALÍTICO (ResultsEntry.razor)
// ============================================================================
function renderResultsFocusModule() {
    const order = STATE.sampleOrders.find(o => o.code === STATE.activeOrderCode) || STATE.sampleOrders[0];

    return `
        <div class="container-fluid py-1 px-2">
            <!-- Cabecera Modo Foco -->
            <div class="card border-0 shadow-sm rounded-4 bg-white p-3 mb-3">
                <div class="d-flex flex-wrap justify-content-between align-items-center gap-3">
                    <div class="d-flex align-items-center gap-3">
                        <button class="btn btn-outline-secondary btn-sm rounded-circle p-2" onclick="navigateModule('worklist')">
                            <i class="fa-solid fa-arrow-left"></i>
                        </button>
                        <div>
                            <div class="d-flex align-items-center gap-2">
                                <span class="badge bg-dark font-monospace fs-6">Orden #${order.code}</span>
                                <h4 class="fw-bold text-dark mb-0">${order.patientName}</h4>
                                <span class="badge bg-light text-dark border">${order.patientGender} &bull; ${order.patientAge} años</span>
                                ${order.species !== "Human" ? `<span class="badge bg-warning text-dark"><i class="fa-solid fa-paw me-1"></i>Especie: ${order.species}</span>` : ""}
                                <span class="badge ${order.status === 'Validado Facultativo' ? 'bg-success' : 'bg-warning text-dark'}">${order.status}</span>
                            </div>
                            <small class="text-muted">
                                Perfiles: <strong>${order.profiles.join(", ")}</strong>
                                ${order.ownerName ? ` &bull; Tutor: <strong>${order.ownerName}</strong>` : ""}
                            </small>
                        </div>
                    </div>

                    <!-- Selector rápido de orden + Botones de Validación Doble Firma -->
                    <div class="d-flex flex-wrap align-items-center gap-2">
                        <select class="form-select form-select-sm rounded-pill" style="width: 190px;" onchange="STATE.activeOrderCode=this.value; renderCurrentModule();">
                            ${STATE.sampleOrders.map(o => `<option value="${o.code}" ${o.code === order.code ? 'selected' : ''}>#${o.code} - ${o.patientName}</option>`).join("")}
                        </select>
                        <button class="btn btn-sm btn-outline-info rounded-pill px-3 fw-semibold" onclick="validateOrderTechnical('${order.code}')">
                            <i class="fa-solid fa-microscope me-1"></i> 1. Validar Técnico
                        </button>
                        <button class="btn btn-sm btn-emerald text-white rounded-pill px-3 fw-bold shadow-sm" onclick="validateOrderFaculty('${order.code}')">
                            <i class="fa-solid fa-signature me-1"></i> 2. Firma Facultativa (ISO 15189)
                        </button>
                        <button class="btn btn-sm btn-dark rounded-pill px-3 fw-semibold" onclick="openLabReportPdfModal('${order.code}')">
                            <i class="fa-solid fa-file-pdf text-danger me-1"></i> Informe QuestPDF
                        </button>
                    </div>
                </div>
            </div>

            <!-- Tabla Interactiva de Biomarcadores con Semáforo y Delta-Check -->
            <div class="card border-0 shadow-sm rounded-4 bg-white overflow-hidden">
                <div class="card-header bg-light py-2.5 px-4 d-flex justify-content-between align-items-center">
                    <span class="small fw-bold text-uppercase text-secondary">
                        <i class="fa-solid fa-keyboard text-emerald me-1"></i> Edita cualquier valor numérico para probar la Clasificación Automática (Normal / Bajo / Alto / Pánico)
                    </span>
                    <span class="badge bg-white text-dark border">Prueba a poner <strong>260</strong> en Glucosa para ver la Alerta de Pánico</span>
                </div>
                <div class="table-responsive">
                    <table class="table table-hover align-middle mb-0">
                        <thead class="table-light">
                            <tr>
                                <th class="ps-4">Código / Biomarcador</th>
                                <th style="width: 180px;">Resultado Actual</th>
                                <th>Unidades</th>
                                <th>Rango Referencia (${order.species})</th>
                                <th>Histórico (Delta-Check)</th>
                                <th>Semáforo Clínico</th>
                                <th class="pe-4">Nota / Interpretación</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${order.results.map((r, idx) => {
                                let flagBadge = `<span class="badge bg-success-subtle text-success border border-success-subtle px-3 py-1">NORMAL</span>`;
                                let rowClass = "";
                                if (r.value <= r.panicMin || r.value >= r.panicMax) {
                                    flagBadge = `<span class="badge bg-danger text-white px-3 py-1 fw-bold"><i class="fa-solid fa-triangle-exclamation me-1"></i>PÁNICO CRÍTICO [!!]</span>`;
                                    rowClass = "row-panic-alert";
                                } else if (r.value < r.min) {
                                    flagBadge = `<span class="badge bg-info-subtle text-info-emphasis border border-info-subtle px-3 py-1 fw-bold">BAJO [L] &darr;</span>`;
                                } else if (r.value > r.max) {
                                    flagBadge = `<span class="badge bg-warning-subtle text-warning-emphasis border border-warning-subtle px-3 py-1 fw-bold">ALTO [H] &uarr;</span>`;
                                }

                                const deltaPct = r.prevValue ? (((r.value - r.prevValue) / r.prevValue) * 100).toFixed(1) : "0.0";

                                return `
                                    <tr class="${rowClass}">
                                        <td class="ps-4">
                                            <span class="badge bg-dark font-monospace me-2">${r.code}</span>
                                            <span class="fw-bold text-dark">${r.name}</span>
                                        </td>
                                        <td>
                                            <input type="number" step="0.1" class="form-control form-control-sm font-monospace fw-bold fs-6 border-2"
                                                   value="${r.value}"
                                                   oninput="updateOrderResultValue('${order.code}', ${idx}, this.value)" />
                                        </td>
                                        <td class="small fw-semibold text-secondary">${r.unit}</td>
                                        <td class="font-monospace small text-muted">${r.min} — ${r.max} ${r.unit}</td>
                                        <td class="small">
                                            <span class="font-monospace text-muted">Prev: ${r.prevValue}</span>
                                            <span class="badge bg-light text-secondary border ms-1">${deltaPct > 0 ? '+' : ''}${deltaPct}%</span>
                                        </td>
                                        <td>${flagBadge}</td>
                                        <td class="pe-4">
                                            <input type="text" class="form-control form-control-sm" value="${r.comment || ''}"
                                                   placeholder="Comentario facultativo..."
                                                   oninput="updateOrderResultComment('${order.code}', ${idx}, this.value)" />
                                        </td>
                                    </tr>
                                `;
                            }).join("")}
                        </tbody>
                    </table>
                </div>
                <div class="card-footer bg-white py-3 px-4 d-flex flex-wrap justify-content-between align-items-center text-muted small">
                    <div>
                        <i class="fa-solid fa-check-double text-info me-1"></i> Validación Técnica: <strong>${order.techValidatedBy || "Pendiente"}</strong> &bull;
                        <i class="fa-solid fa-user-doctor text-emerald ms-2 me-1"></i> Validación Facultativa: <strong>${order.facultyValidatedBy || "Pendiente"}</strong>
                    </div>
                    <span class="font-monospace">Cumplimiento ISO 15189 &bull; 21 CFR Part 11</span>
                </div>
            </div>
        </div>
    `;
}

function updateOrderResultValue(orderCode, idx, val) {
    const num = parseFloat(val);
    if (isNaN(num)) return;
    const order = STATE.sampleOrders.find(o => o.code === orderCode);
    if (!order || !order.results[idx]) return;
    order.results[idx].value = num;
    renderCurrentModule();
}

function updateOrderResultComment(orderCode, idx, text) {
    const order = STATE.sampleOrders.find(o => o.code === orderCode);
    if (order && order.results[idx]) order.results[idx].comment = text;
}

function validateOrderTechnical(orderCode) {
    const order = STATE.sampleOrders.find(o => o.code === orderCode);
    if (!order) return;
    order.status = "Validado Técnico";
    order.techValidatedBy = "Téc. Analista Senior (" + new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }) + ")";
    renderCurrentModule();
    showToast(`Orden #${orderCode} validada técnicamente.`);
}

function validateOrderFaculty(orderCode) {
    const order = STATE.sampleOrders.find(o => o.code === orderCode);
    if (!order) return;
    if (!order.techValidatedBy) {
        order.techValidatedBy = "Téc. Analista Senior (" + new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }) + ")";
    }
    order.status = "Validado Facultativo";
    order.facultyValidatedBy = TENANTS[STATE.currentTenantKey].doctor + " (" + new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }) + ")";
    renderCurrentModule();
    showToast(`Orden #${orderCode} firmada facultativamente • Informe QuestPDF generado y SMS enviado al paciente/tutor.`);
}

function openLabReportPdfModal(orderCode) {
    const order = STATE.sampleOrders.find(o => o.code === orderCode) || STATE.sampleOrders[0];
    const t = TENANTS[STATE.currentTenantKey];
    const html = `
        <div class="modal fade show d-block" tabindex="-1" style="background: rgba(15,23,42,0.65);">
            <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
                <div class="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                    <div class="modal-header bg-dark text-white py-3 px-4">
                        <h5 class="modal-title fw-bold"><i class="fa-solid fa-file-pdf text-danger me-2"></i>Informe Analítico Oficial QuestPDF — #${order.code}</h5>
                        <button type="button" class="btn-close btn-close-white" onclick="closeModal()"></button>
                    </div>
                    <div class="modal-body p-4 bg-white">
                        <div class="border rounded-3 p-4">
                            <div class="d-flex justify-content-between align-items-start border-bottom pb-3 mb-3">
                                <div>
                                    <h4 class="fw-bold text-emerald mb-0">${t.shortName}</h4>
                                    <small class="text-muted">Laboratorio de Análisis Clínicos Acreditado ISO 15189 &bull; NICA: ${t.nica}</small>
                                </div>
                                <div class="text-end font-monospace small">
                                    <div class="fw-bold">MUESTRA: #${order.code}</div>
                                    <div>Fecha: ${order.date}</div>
                                </div>
                            </div>

                            <div class="row g-2 mb-3 p-2.5 bg-light rounded border small">
                                <div class="col-md-6">
                                    <div><strong>Paciente / Sujeto:</strong> ${order.patientName}</div>
                                    <div><strong>Identificador:</strong> ${order.patientDni} &bull; ${order.patientGender} (${order.patientAge} a)</div>
                                </div>
                                <div class="col-md-6">
                                    <div><strong>Especie:</strong> ${order.species}</div>
                                    <div><strong>Solicitante / Tutor:</strong> ${order.ownerName || order.origin}</div>
                                </div>
                            </div>

                            <table class="table table-sm table-bordered align-middle small mb-4">
                                <thead class="table-light">
                                    <tr>
                                        <th>Determinación / Biomarcador</th>
                                        <th class="text-end">Resultado</th>
                                        <th>Unidades</th>
                                        <th>Valores de Referencia</th>
                                        <th class="text-center">Clasificación</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${order.results.map(r => {
                                        const abnormal = r.value < r.min || r.value > r.max;
                                        return `
                                            <tr class="${abnormal ? 'fw-bold bg-warning-subtle' : ''}">
                                                <td>${r.name}</td>
                                                <td class="text-end font-monospace">${r.value}</td>
                                                <td>${r.unit}</td>
                                                <td class="font-monospace">${r.min} — ${r.max}</td>
                                                <td class="text-center">${r.value < r.min ? 'BAJO [L]' : (r.value > r.max ? 'ALTO [H]' : 'Normal')}</td>
                                            </tr>
                                        `;
                                    }).join("")}
                                </tbody>
                            </table>

                            <div class="d-flex justify-content-between align-items-center pt-3 border-top small text-muted">
                                <div>
                                    <div><strong>Validación Técnica:</strong> ${order.techValidatedBy || "Verificado en Analizador"}</div>
                                    <div><strong>Firma Facultativa Digital:</strong> ${order.facultyValidatedBy || t.doctor}</div>
                                </div>
                                <div class="text-center">
                                    <i class="fa-solid fa-qrcode fs-2 text-dark"></i>
                                    <div class="font-monospace" style="font-size: 9px;">VERIFICABLE ONLINE</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer bg-light py-2 px-4">
                        <button class="btn btn-sm btn-outline-secondary rounded-pill px-3" onclick="closeModal()">Cerrar</button>
                        <button class="btn btn-sm btn-emerald text-white rounded-pill px-4 fw-bold" onclick="window.print()">
                            <i class="fa-solid fa-print me-1"></i>Imprimir Informe PDF
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.getElementById("modalRoot").innerHTML = html;
}

// ============================================================================
// 6. MÓDULO: FACTURACIÓN, COBROS Y TPV (ClinicBilling.razor)
// ============================================================================
function renderBillingModule() {
    const totalToday = STATE.invoices.reduce((acc, i) => acc + i.total, 0);
    const paidToday = STATE.invoices.filter(i => i.status === "Paid").reduce((acc, i) => acc + i.total, 0);
    const pendingToday = totalToday - paidToday;

    return `
        <div class="container-fluid py-1 px-2">
            <div class="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
                <div>
                    <h3 class="fw-bold text-dark mb-0 d-flex align-items-center gap-2">
                        <i class="fa-solid fa-cash-register text-emerald"></i> Facturación, Cobros y TPV en Mostrador
                    </h3>
                    <small class="text-muted">Gestión de caja diaria, cobro de citas/analíticas, lector de banda magnética de aseguradoras y cálculo automático de copagos.</small>
                </div>
                <button class="btn btn-emerald text-white rounded-pill px-4 fw-bold shadow-sm" onclick="openNewInvoiceTpvModal()">
                    <i class="fa-solid fa-plus me-1"></i> Nuevo Cobro / Pasar Tarjeta Mutua (F9)
                </button>
            </div>

            <!-- Widgets de Caja Diaria (Idénticos a ClinicBilling.razor) -->
            <div class="row g-3 mb-4">
                <div class="col-md-3">
                    <div class="card border-0 shadow-sm rounded-4 p-3 bg-white border-start border-4 border-success h-100">
                        <small class="text-muted text-uppercase fw-bold" style="font-size: 11px;">Total Facturado Hoy</small>
                        <div class="fs-3 fw-bold text-dark my-1">${totalToday.toFixed(2)} €</div>
                        <div class="small text-muted"><i class="fa-solid fa-receipt me-1 text-success"></i> ${STATE.invoices.length} operaciones</div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="card border-0 shadow-sm rounded-4 p-3 bg-white border-start border-4 border-emerald h-100">
                        <small class="text-muted text-uppercase fw-bold" style="font-size: 11px;">Cobrado en Caja / TPV</small>
                        <div class="fs-3 fw-bold text-emerald my-1">${paidToday.toFixed(2)} €</div>
                        <div class="small text-muted"><i class="fa-solid fa-circle-check text-emerald me-1"></i> Liquidado en firme</div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="card border-0 shadow-sm rounded-4 p-3 bg-white border-start border-4 border-warning h-100">
                        <small class="text-muted text-uppercase fw-bold" style="font-size: 11px;">Pendiente de Cobro</small>
                        <div class="fs-3 fw-bold text-warning my-1">${pendingToday.toFixed(2)} €</div>
                        <div class="small text-muted"><i class="fa-solid fa-clock me-1 text-warning"></i> Citas / mutuas pendientes</div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="card border-0 shadow-sm rounded-4 p-3 bg-white border-start border-4 border-primary h-100">
                        <small class="text-muted text-uppercase fw-bold" style="font-size: 11px;">Lector Tarjetas Mutuas</small>
                        <div class="d-flex flex-wrap gap-1 mt-2">
                            <span class="badge bg-light text-dark border">Sanitas</span>
                            <span class="badge bg-light text-dark border">Adeslas</span>
                            <span class="badge bg-light text-dark border">Asisa</span>
                            <span class="badge bg-light text-dark border">DKV</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Tabla de Facturas y Tickets -->
            <div class="card border-0 shadow-sm rounded-4 bg-white overflow-hidden">
                <div class="card-header bg-white py-3 px-4 border-bottom d-flex justify-content-between align-items-center">
                    <h5 class="fw-bold text-dark mb-0"><i class="fa-solid fa-file-invoice-dollar me-2 text-emerald"></i>Operaciones, Facturas y Tickets Recientes</h5>
                    <span class="badge bg-emerald-subtle rounded-pill font-monospace">${STATE.invoices.length} transacciones hoy</span>
                </div>
                <div class="table-responsive">
                    <table class="table table-hover align-middle mb-0">
                        <thead class="table-light">
                            <tr>
                                <th class="ps-4">Nº Documento</th>
                                <th>Fecha &amp; Hora</th>
                                <th>Paciente / Titular</th>
                                <th>Conceptos Facturados</th>
                                <th>Método / Aseguradora</th>
                                <th class="text-end">Copago / Total</th>
                                <th class="text-center">Estado</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${STATE.invoices.map(inv => {
                                const methodBadge = inv.method === "Aseguradora"
                                    ? `<span class="badge bg-info-subtle"><i class="fa-solid fa-building-shield me-1"></i>Mutua: ${inv.insurer}</span>`
                                    : (inv.method === "Bizum"
                                        ? `<span class="badge bg-emerald-subtle"><i class="fa-solid fa-mobile-screen-button me-1"></i>Bizum Instant</span>`
                                        : `<span class="badge bg-primary-subtle"><i class="fa-solid fa-credit-card me-1"></i>${inv.method}</span>`);
                                return `
                                <tr>
                                    <td class="ps-4">
                                        <div class="fw-bold text-dark font-monospace">${inv.number}</div>
                                        <span class="badge ${inv.type === 'Ticket' ? 'bg-secondary-subtle' : 'bg-primary-subtle'}" style="font-size: 10px;">
                                            <i class="fa-solid fa-receipt me-1"></i>${inv.type}
                                        </span>
                                    </td>
                                    <td class="small fw-semibold text-secondary">${inv.date}</td>
                                    <td>
                                        <div class="fw-bold text-dark">${inv.customer}</div>
                                        <span class="badge bg-light font-monospace" style="font-size: 10.5px;">NIF: ${inv.taxId}</span>
                                    </td>
                                    <td>
                                        <span class="fw-semibold text-dark">${inv.concept}</span>
                                    </td>
                                    <td>
                                        ${methodBadge}
                                        ${inv.authCode ? `<div class="mt-1"><span class="badge bg-success-subtle font-monospace" style="font-size: 10px;"><i class="fa-solid fa-check me-1"></i>${inv.authCode}</span></div>` : ""}
                                    </td>
                                    <td class="text-end">
                                        <div class="fw-bold text-dark fs-6 font-monospace">${inv.total.toFixed(2)} €</div>
                                        ${inv.covered > 0 ? `<span class="badge bg-emerald-subtle" style="font-size: 10px;">Copago: ${inv.copay.toFixed(2)} € | Mutua: ${inv.covered.toFixed(2)} €</span>` : ""}
                                    </td>
                                    <td class="text-center">
                                        ${inv.status === 'Paid'
                                            ? `<span class="badge bg-success-subtle rounded-pill px-3 py-1"><i class="fa-solid fa-circle-check me-1"></i>Cobrado</span>`
                                            : `<span class="badge bg-warning-subtle rounded-pill px-3 py-1"><i class="fa-solid fa-clock me-1"></i>Pendiente</span>`}
                                    </td>
                                </tr>
                            `}).join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

function openNewInvoiceTpvModal() {
    const html = `
        <div class="modal fade show d-block" tabindex="-1" style="background: rgba(15,23,42,0.55);">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                    <div class="modal-header bg-dark text-white py-3 px-4">
                        <h5 class="modal-title fw-bold"><i class="fa-solid fa-cash-register text-emerald me-2"></i>Terminal TPV Mostrador y Lector de Tarjetas de Aseguradoras</h5>
                        <button type="button" class="btn-close btn-close-white" onclick="closeModal()"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="row g-3">
                            <div class="col-md-6">
                                <label class="form-label small fw-bold">Paciente / Cliente</label>
                                <select id="tpvPatientSelect" class="form-select form-select-sm">
                                    ${STATE.patients.map(p => `<option value="${p.name}|${p.dni}">${p.name} (${p.dni})</option>`).join("")}
                                </select>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label small fw-bold">Servicio / Perfil Analítico a Cobrar</label>
                                <select id="tpvConceptSelect" class="form-select form-select-sm" onchange="recalcModalTpvAmounts()">
                                    <option value="Perfil Longevidad & Biohacking 360|145">Perfil Longevidad & Biohacking 360 (145,00 €)</option>
                                    <option value="Consulta Especialista + Ecografía|110">Consulta Especialista + Ecografía (110,00 €)</option>
                                    <option value="Perfil Reserva Ovárica AMH|120">Perfil Reserva Ovárica AMH (120,00 €)</option>
                                    <option value="Consulta Veterinaria + Perfil Renal SDMA|85">Consulta Veterinaria + Perfil Renal SDMA (85,00 €)</option>
                                </select>
                            </div>

                            <!-- Simulador de Pase de Tarjeta de Aseguradora -->
                            <div class="col-12">
                                <div class="p-3 rounded-4 bg-light border">
                                    <div class="d-flex justify-content-between align-items-center mb-2">
                                        <span class="small fw-bold text-dark"><i class="fa-solid fa-credit-card text-primary me-1"></i>Simular Pase de Tarjeta en Lector de Mostrador:</span>
                                        <span id="tpvModalAuthBadge" class="badge bg-secondary">Esperando lectura o pago privado</span>
                                    </div>
                                    <div class="d-flex flex-wrap gap-2">
                                        <button type="button" class="btn btn-sm btn-outline-primary fw-bold" onclick="applyModalCardSwipe('Sanitas', 12)">
                                            <i class="fa-solid fa-id-card me-1"></i>Pasar Tarjeta SANITAS (Copago 12 €)
                                        </button>
                                        <button type="button" class="btn btn-sm btn-outline-info text-dark fw-bold" onclick="applyModalCardSwipe('Adeslas', 9)">
                                            <i class="fa-solid fa-id-card me-1"></i>Pasar Tarjeta ADESLAS (Copago 9 €)
                                        </button>
                                        <button type="button" class="btn btn-sm btn-outline-success fw-bold" onclick="applyModalCardSwipe('Privado', 145)">
                                            <i class="fa-solid fa-credit-card me-1"></i>Pago 100% Tarjeta / Bizum Privado
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div class="col-md-4">
                                <label class="form-label small fw-bold">Aseguradora / Modalidad</label>
                                <input id="tpvModalInsurer" type="text" class="form-control form-control-sm fw-bold" value="Privado" readonly />
                            </div>
                            <div class="col-md-4">
                                <label class="form-label small fw-bold text-emerald">A Cobrar al Paciente (€)</label>
                                <input id="tpvModalCopay" type="number" class="form-control form-control-sm fw-bold border-emerald" value="145" />
                            </div>
                            <div class="col-md-4">
                                <label class="form-label small fw-bold text-primary">Cubierto por Mutua (€)</label>
                                <input id="tpvModalCovered" type="number" class="form-control form-control-sm fw-bold" value="0" />
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer bg-light py-2 px-4">
                        <button class="btn btn-sm btn-outline-secondary rounded-pill px-3" onclick="closeModal()">Cancelar</button>
                        <button class="btn btn-sm btn-emerald text-white rounded-pill px-4 fw-bold" onclick="saveNewInvoiceFromModal()">
                            <i class="fa-solid fa-check-circle me-1"></i>Confirmar Cobro y Emitir Factura
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.getElementById("modalRoot").innerHTML = html;
}

function applyModalCardSwipe(insurer, copay) {
    const conceptVal = document.getElementById("tpvConceptSelect").value.split("|");
    const total = parseFloat(conceptVal[1]) || 145;
    document.getElementById("tpvModalInsurer").value = insurer;
    if (insurer === "Privado") {
        document.getElementById("tpvModalCopay").value = total;
        document.getElementById("tpvModalCovered").value = 0;
        document.getElementById("tpvModalAuthBadge").className = "badge bg-success";
        document.getElementById("tpvModalAuthBadge").textContent = "TPV Bancario Listo";
    } else {
        document.getElementById("tpvModalCopay").value = copay;
        document.getElementById("tpvModalCovered").value = (total - copay).toFixed(2);
        const auth = "AUTH-" + insurer.substring(0, 3).toUpperCase() + "-" + Math.floor(10000 + Math.random() * 89999);
        document.getElementById("tpvModalAuthBadge").className = "badge bg-primary font-monospace";
        document.getElementById("tpvModalAuthBadge").textContent = `Tarjeta ****4829 OK • ${auth}`;
    }
}

function recalcModalTpvAmounts() {
    const insurer = document.getElementById("tpvModalInsurer")?.value || "Privado";
    applyModalCardSwipe(insurer, insurer === "Privado" ? 0 : 12);
}

function saveNewInvoiceFromModal() {
    const patParts = document.getElementById("tpvPatientSelect").value.split("|");
    const conceptParts = document.getElementById("tpvConceptSelect").value.split("|");
    const insurer = document.getElementById("tpvModalInsurer").value;
    const copay = parseFloat(document.getElementById("tpvModalCopay").value) || 0;
    const covered = parseFloat(document.getElementById("tpvModalCovered").value) || 0;

    STATE.invoices.unshift({
        id: Date.now(),
        number: "FAC-2026-08" + (STATE.invoices.length + 45),
        type: "Factura",
        date: "25/11/2026 " + new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }),
        customer: patParts[0],
        taxId: patParts[1],
        concept: conceptParts[0],
        method: insurer === "Privado" ? "Tarjeta TPV" : "Aseguradora",
        insurer: insurer,
        copay: copay,
        covered: covered,
        total: copay + covered,
        status: "Paid",
        authCode: insurer === "Privado" ? "" : "AUTH-" + insurer.substring(0, 3).toUpperCase() + "-99812"
    });
    closeModal();
    renderCurrentModule();
    showToast(`Cobro registrado con éxito por ${(copay + covered).toFixed(2)} €`);
}

// ============================================================================
// 7. MÓDULO: CONFIGURACIÓN DEL CATÁLOGO LIS (PanelConfiguration.razor)
// ============================================================================
function renderCatalogConfigModule() {
    let tabBody = "";
    if (STATE.catalogActiveTab === "tests") {
        tabBody = `
            <div class="card border-0 shadow-sm rounded-4 bg-white overflow-hidden">
                <div class="card-header bg-white py-3 px-4 d-flex justify-content-between align-items-center">
                    <span class="fw-bold text-dark"><i class="fa-solid fa-vial text-emerald me-2"></i>Pruebas Individuales y Biomarcadores Configurados (${STATE.catalogTests.length})</span>
                    <button class="btn btn-sm btn-emerald text-white rounded-pill px-3 fw-bold" onclick="openNewCatalogTestModal()">+ Añadir Nueva Prueba</button>
                </div>
                <div class="table-responsive">
                    <table class="table table-hover align-middle mb-0">
                        <thead class="table-light">
                            <tr>
                                <th class="ps-4">Código / LOINC</th>
                                <th>Nombre del Biomarcador</th>
                                <th>Departamento</th>
                                <th>Contenedor / Muestra</th>
                                <th>Unidades</th>
                                <th>Tarifa TPV</th>
                                <th class="text-center">Activa</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${STATE.catalogTests.map((t, idx) => `
                                <tr>
                                    <td class="ps-4">
                                        <span class="badge bg-dark font-monospace px-2 py-1">${t.code}</span>
                                        <div class="text-muted font-monospace mt-1" style="font-size: 10.5px;">LOINC: ${t.loinc}</div>
                                    </td>
                                    <td>
                                        <div class="fw-bold text-dark">${t.name}</div>
                                        <small class="text-muted">Nombre corto: <strong>${t.shortName}</strong></small>
                                    </td>
                                    <td>${getDeptBadgeHtml(t.dept)}</td>
                                    <td>
                                        <span class="badge bg-white" style="border-left: 4px solid ${t.tubeColor} !important;">
                                            <span class="d-inline-block rounded-circle me-1" style="width:10px;height:10px;background:${t.tubeColor};"></span>
                                            ${t.tubeInfo}
                                        </span>
                                    </td>
                                    <td><span class="badge bg-secondary-subtle font-monospace">${t.unit}</span></td>
                                    <td><span class="badge bg-success-subtle font-monospace fs-6">${t.price.toFixed(2)} €</span></td>
                                    <td class="text-center">
                                        <div class="form-check form-switch d-inline-block mb-0">
                                            <input type="checkbox" class="form-check-input" ${t.active ? 'checked' : ''} onchange="STATE.catalogTests[${idx}].active=this.checked; showToast('Estado de prueba actualizado');" />
                                        </div>
                                    </td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    } else if (STATE.catalogActiveTab === "profiles") {
        tabBody = `
            <div class="row g-3">
                ${STATE.catalogProfiles.map(p => `
                    <div class="col-md-6">
                        <div class="card border-0 shadow-sm rounded-4 p-4 bg-white h-100">
                            <div class="d-flex justify-content-between align-items-center mb-2">
                                <span class="badge bg-dark font-monospace">${p.code}</span>
                                <span class="badge bg-success-subtle text-success border border-success-subtle">TPV: ${p.price.toFixed(2)} € (Mutua: ${p.insurancePrice.toFixed(2)} €)</span>
                            </div>
                            <h5 class="fw-bold text-dark mb-1">${p.name}</h5>
                            <p class="text-muted small mb-3">${p.desc}</p>
                            <div class="mb-3">
                                <div class="text-muted text-uppercase fw-bold mb-1" style="font-size: 10px;">Biomarcadores incluidos (${p.items.length}) — Haz clic en + para añadir más:</div>
                                <div class="d-flex flex-wrap gap-1">
                                    ${p.items.map(code => `<span class="badge bg-light text-dark border px-2 py-1">${code}</span>`).join("")}
                                </div>
                            </div>
                            <div class="d-flex gap-2 mt-auto pt-2 border-top">
                                <select id="addTestToProf_${p.id}" class="form-select form-select-sm">
                                    ${STATE.catalogTests.map(t => `<option value="${t.code}">+ Añadir [${t.code}] ${t.shortName}</option>`).join("")}
                                </select>
                                <button class="btn btn-sm btn-emerald text-white rounded-pill px-3 fw-bold flex-shrink-0" onclick="addTestToCatalogProfile(${p.id})">Añadir</button>
                            </div>
                        </div>
                    </div>
                `).join("")}
            </div>
        `;
    } else {
        tabBody = `
            <div class="card border-0 shadow-sm rounded-4 bg-white overflow-hidden">
                <div class="card-header bg-white py-3 px-4">
                    <span class="fw-bold text-dark"><i class="fa-solid fa-gauge-high text-emerald me-2"></i>Rangos Fisiológicos Estratificados por Edad, Sexo y Especie (Humana &amp; Veterinaria)</span>
                </div>
                <div class="table-responsive">
                    <table class="table table-hover align-middle mb-0">
                        <thead class="table-light">
                            <tr>
                                <th class="ps-4">Biomarcador</th>
                                <th>Especie</th>
                                <th>Sexo</th>
                                <th>Tramo de Edad</th>
                                <th>Rango Fisiológico Normal</th>
                                <th>Umbral Pánico Crítico</th>
                                <th>Comentario Clínico</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${STATE.catalogRanges.map(r => `
                                <tr>
                                    <td class="ps-4"><span class="badge bg-dark font-monospace me-1">${r.testCode}</span><strong>${r.testName}</strong></td>
                                    <td><span class="badge ${r.species === 'Human' ? 'bg-info-subtle text-info-emphasis' : 'bg-warning-subtle text-warning-emphasis'}">${r.species}</span></td>
                                    <td><span class="badge bg-light text-dark border">${r.gender}</span></td>
                                    <td class="small">${r.ageSpan}</td>
                                    <td><span class="badge bg-success-subtle text-success font-monospace">${r.min} — ${r.max} ${r.unit}</span></td>
                                    <td><span class="badge bg-danger-subtle text-danger font-monospace">&lt; ${r.panicMin} | &gt; ${r.panicMax} ${r.unit}</span></td>
                                    <td class="small text-muted">${r.comment}</td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }

    return `
        <div class="container-fluid py-1 px-2">
            <div class="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                <div>
                    <h3 class="fw-bold text-dark mb-0"><i class="fa-solid fa-sliders text-emerald me-2"></i>Configuración del Catálogo Analítico LIS</h3>
                    <small class="text-muted">Gestión de Biomarcadores, Constructor de Perfiles Analíticos, Rangos de Referencia y Diccionario Maestro de 6.622 pruebas.</small>
                </div>
                <div class="segmented-pill-container shadow-sm">
                    <button class="nav-pill-btn ${STATE.catalogActiveTab === 'tests' ? 'active' : ''}" onclick="STATE.catalogActiveTab='tests'; renderCurrentModule();">
                        <i class="fa-solid fa-vial me-1"></i>1. Pruebas (${STATE.catalogTests.length})
                    </button>
                    <button class="nav-pill-btn ${STATE.catalogActiveTab === 'profiles' ? 'active' : ''}" onclick="STATE.catalogActiveTab='profiles'; renderCurrentModule();">
                        <i class="fa-solid fa-layer-group me-1"></i>2. Perfiles Analíticos (${STATE.catalogProfiles.length})
                    </button>
                    <button class="nav-pill-btn ${STATE.catalogActiveTab === 'ranges' ? 'active' : ''}" onclick="STATE.catalogActiveTab='ranges'; renderCurrentModule();">
                        <i class="fa-solid fa-sliders me-1"></i>3. Rangos y Pánico (${STATE.catalogRanges.length})
                    </button>
                </div>
            </div>
            ${tabBody}
        </div>
    `;
}

function addTestToCatalogProfile(profId) {
    const prof = STATE.catalogProfiles.find(p => p.id === profId);
    const code = document.getElementById(`addTestToProf_${profId}`)?.value;
    if (!prof || !code) return;
    if (!prof.items.includes(code)) {
        prof.items.push(code);
        renderCurrentModule();
        showToast(`Biomarcador [${code}] añadido al perfil ${prof.name}`);
    } else {
        showToast(`El biomarcador [${code}] ya forma parte de este perfil`);
    }
}

function openNewCatalogTestModal() {
    const html = `
        <div class="modal fade show d-block" tabindex="-1" style="background: rgba(15,23,42,0.55);">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                    <div class="modal-header bg-dark text-white py-3 px-4">
                        <h5 class="modal-title fw-bold"><i class="fa-solid fa-vial text-emerald me-2"></i>Alta de Biomarcador en Catálogo LIS</h5>
                        <button type="button" class="btn-close btn-close-white" onclick="closeModal()"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="row g-3">
                            <div class="col-4">
                                <label class="form-label small fw-bold">Código *</label>
                                <input id="newCatCode" type="text" class="form-control form-control-sm font-monospace text-uppercase" value="DHEAS" />
                            </div>
                            <div class="col-8">
                                <label class="form-label small fw-bold">Nombre del Biomarcador *</label>
                                <input id="newCatName" type="text" class="form-control form-control-sm" value="DHEA-Sulfato (Hormona Longevidad)" />
                            </div>
                            <div class="col-6">
                                <label class="form-label small fw-bold">Departamento</label>
                                <input id="newCatDept" type="text" class="form-control form-control-sm" value="Longevidad & Biohacking" />
                            </div>
                            <div class="col-3">
                                <label class="form-label small fw-bold">Unidades</label>
                                <input id="newCatUnit" type="text" class="form-control form-control-sm" value="µg/dL" />
                            </div>
                            <div class="col-3">
                                <label class="form-label small fw-bold">Precio TPV (€)</label>
                                <input id="newCatPrice" type="number" class="form-control form-control-sm" value="26" />
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer bg-light py-2 px-4">
                        <button class="btn btn-sm btn-outline-secondary rounded-pill px-3" onclick="closeModal()">Cancelar</button>
                        <button class="btn btn-sm btn-emerald text-white rounded-pill px-4 fw-bold" onclick="saveNewCatalogTestFromModal()">Guardar Prueba</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.getElementById("modalRoot").innerHTML = html;
}

function saveNewCatalogTestFromModal() {
    const code = document.getElementById("newCatCode").value.trim().toUpperCase();
    const name = document.getElementById("newCatName").value.trim();
    const dept = document.getElementById("newCatDept").value.trim();
    const unit = document.getElementById("newCatUnit").value.trim();
    const price = parseFloat(document.getElementById("newCatPrice").value) || 20;

    STATE.catalogTests.unshift({
        id: Date.now(),
        code: code,
        loinc: "2191-5",
        name: name,
        shortName: code,
        dept: dept,
        sample: "Suero",
        tubeInfo: "Tubo Tapón Oro (Suero Gel)",
        tubeColor: "#F59E0B",
        unit: unit,
        type: "Numeric",
        decimals: 1,
        price: price,
        active: true
    });
    closeModal();
    renderCurrentModule();
    showToast(`Prueba [${code}] ${name} añadida al catálogo y sincronizada con Recepción F10 y TPV`);
}

// ============================================================================
// 8. MÓDULO: DIRECTORIO DE PACIENTES / MASCOTAS Y TUTORES (PatientsDirectory.razor)
// ============================================================================
function renderPatientsDirectoryModule() {
    const isVet = TENANTS[STATE.currentTenantKey].sector === "Veterinary";
    const vetPets = STATE.patients.filter(p => p.species !== "Human");
    const activePet = vetPets[STATE.selectedVetPetIdx] || vetPets[0];

    return `
        <div class="container-fluid py-1 px-2">
            <div class="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                <div>
                    <h3 class="fw-bold text-dark mb-0">
                        <i class="fa-solid ${isVet ? 'fa-paw text-warning' : 'fa-hospital-user text-emerald'} me-2"></i>
                        ${isVet ? "Directorio Veterinario: Propietarios (Tutores 1:N) y Mascotas" : "Directorio de Pacientes e Historia Clínica 360°"}
                    </h3>
                    <small class="text-muted">Puedes alternar entre el modo Humano y el modo Veterinario (1 Tutor con múltiples mascotas de distintas especies).</small>
                </div>
                <div class="d-flex gap-2">
                    <button class="btn btn-sm ${isVet ? 'btn-outline-primary' : 'btn-warning fw-bold'} rounded-pill px-3"
                            onclick="switchTenant('${isVet ? 'madrid' : 'vet'}')">
                        <i class="fa-solid ${isVet ? 'fa-user-doctor' : 'fa-paw'} me-1"></i>
                        ${isVet ? "Cambiar a Vista Clínica Humana" : "Ver Jerarquía Veterinaria (Tutor -> 3 Mascotas)"}
                    </button>
                </div>
            </div>

            <!-- Bloque Destacado Veterinario 1:N -->
            <div class="card border-0 shadow-sm rounded-4 bg-white p-4 mb-4 border-start border-4 border-warning">
                <div class="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                    <div>
                        <span class="badge bg-warning text-dark mb-1"><i class="fa-solid fa-user-shield me-1"></i>PROPIETARIO / TUTOR (Relación 1:N Mascotas)</span>
                        <h5 class="fw-bold text-dark mb-0">Laura Gómez Sánchez &bull; DNI: 48291044Z &bull; Tel: +34 611 294 810</h5>
                    </div>
                    <span class="badge bg-light text-dark border">Recibe SMS e Informes PDF especificando cada mascota</span>
                </div>

                <div class="row g-3">
                    ${vetPets.map((pet, idx) => `
                        <div class="col-md-4">
                            <div class="p-3 rounded-4 border-2 ${idx === STATE.selectedVetPetIdx ? 'border-warning bg-warning-subtle' : 'border bg-light'}"
                                 style="cursor: pointer;" onclick="STATE.selectedVetPetIdx=${idx}; renderCurrentModule();">
                                <div class="d-flex justify-content-between align-items-center mb-1">
                                    <span class="badge bg-dark">${pet.species.toUpperCase()}</span>
                                    <span class="font-monospace small text-muted">Chip: ${pet.chip}</span>
                                </div>
                                <h5 class="fw-bold text-dark mb-1"><i class="fa-solid fa-paw text-warning me-1"></i>${pet.name}</h5>
                                <div class="small text-secondary">${pet.breed} &bull; ${pet.gender} &bull; ${pet.weight} kg</div>
                                <div class="mt-2 pt-2 border-top d-flex justify-content-between align-items-center">
                                    <span class="small fw-semibold text-emerald">${pet.totalOrders} analíticas</span>
                                    <button class="btn btn-sm btn-dark rounded-pill py-0 px-2" style="font-size: 11px;"
                                            onclick="event.stopPropagation(); STATE.orderEntrySelectedPatientId=${pet.id}; navigateModule('order-entry');">
                                        + Pedir Analítica
                                    </button>
                                </div>
                            </div>
                        </div>
                    `).join("")}
                </div>
            </div>

            <!-- Tarjetas KPI del Directorio de Pacientes (Idénticas a PatientsDirectory.razor) -->
            <div class="row g-3 mb-4">
                <div class="col-6 col-md-3">
                    <div class="card border-0 shadow-sm rounded-4 bg-white p-3 kpi-card-primary h-100">
                        <div class="d-flex align-items-center justify-content-between">
                            <div>
                                <span class="text-muted fw-bold small text-uppercase" style="font-size: 0.7rem;">Censo Total</span>
                                <h2 class="fw-bold text-primary mt-1 mb-0 font-monospace">${STATE.patients.length}</h2>
                                <small class="text-muted"><i class="fa-solid fa-users text-primary me-1"></i>Sujetos registrados</small>
                            </div>
                            <div class="p-3 bg-primary-subtle rounded-circle d-flex align-items-center justify-content-center" style="width: 46px; height: 46px;">
                                <i class="fa-solid fa-address-book fs-5"></i>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-6 col-md-3">
                    <div class="card border-0 shadow-sm rounded-4 bg-white p-3 kpi-card-success h-100">
                        <div class="d-flex align-items-center justify-content-between">
                            <div>
                                <span class="text-muted fw-bold small text-uppercase" style="font-size: 0.7rem;">Consentimiento RGPD</span>
                                <h2 class="fw-bold text-success mt-1 mb-0 font-monospace">${STATE.patients.filter(p => p.consent).length}</h2>
                                <small class="text-success"><i class="fa-solid fa-shield-check me-1"></i>Ley 41/2002 concedida</small>
                            </div>
                            <div class="p-3 bg-success-subtle rounded-circle d-flex align-items-center justify-content-center" style="width: 46px; height: 46px;">
                                <i class="fa-solid fa-file-shield fs-5"></i>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-6 col-md-3">
                    <div class="card border-0 shadow-sm rounded-4 bg-white p-3 kpi-card-info h-100">
                        <div class="d-flex align-items-center justify-content-between">
                            <div>
                                <span class="text-muted fw-bold small text-uppercase" style="font-size: 0.7rem;">Con Analíticas LIS</span>
                                <h2 class="fw-bold text-info mt-1 mb-0 font-monospace">${STATE.patients.reduce((a, b) => a + b.totalOrders, 0)}</h2>
                                <small class="text-info"><i class="fa-solid fa-vial me-1"></i>Muestras en histórico</small>
                            </div>
                            <div class="p-3 bg-info-subtle rounded-circle d-flex align-items-center justify-content-center" style="width: 46px; height: 46px;">
                                <i class="fa-solid fa-vials fs-5"></i>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-6 col-md-3">
                    <div class="card border-0 shadow-sm rounded-4 bg-white p-3 kpi-card-warning h-100">
                        <div class="d-flex align-items-center justify-content-between">
                            <div>
                                <span class="text-muted fw-bold small text-uppercase" style="font-size: 0.7rem;">Mascotas (Vet 1:N)</span>
                                <h2 class="fw-bold text-warning-emphasis mt-1 mb-0 font-monospace">${vetPets.length}</h2>
                                <small class="text-warning-emphasis"><i class="fa-solid fa-paw me-1"></i>Vinculadas a Tutor</small>
                            </div>
                            <div class="p-3 bg-warning-subtle rounded-circle d-flex align-items-center justify-content-center" style="width: 46px; height: 46px;">
                                <i class="fa-solid fa-paw fs-5"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Tabla General de Pacientes (Idéntica a PatientsDirectory.razor) -->
            <div class="card border-0 shadow-sm rounded-4 bg-white overflow-hidden">
                <div class="card-header bg-white py-3 px-4 border-bottom d-flex justify-content-between align-items-center">
                    <div class="d-flex align-items-center gap-2">
                        <h5 class="fw-bold text-dark mb-0">Listado General de Pacientes y Mascotas</h5>
                        <span class="badge bg-secondary-subtle rounded-pill font-monospace">${STATE.patients.length} sujetos encontrados</span>
                    </div>
                    <span class="badge bg-emerald-subtle"><i class="fa-solid fa-lock me-1"></i>Aislamiento Multi-Tenant Activo</span>
                </div>
                <div class="table-responsive">
                    <table class="table table-hover align-middle mb-0">
                        <thead class="table-light">
                            <tr>
                                <th class="ps-4">Paciente / Mascota</th>
                                <th>DNI / Microchip</th>
                                <th>Especie / Raza</th>
                                <th>Edad / Sexo</th>
                                <th>Tutor / Contacto</th>
                                <th>Historial Analítico</th>
                                <th>Consentimiento</th>
                                <th class="text-end pe-4">Acciones Rápidas</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${STATE.patients.map(p => {
                                const isMale = p.gender.includes("Hombre") || p.gender.includes("Macho");
                                return `
                                <tr>
                                    <td class="ps-4">
                                        <div class="d-flex align-items-center gap-3">
                                            <div class="d-flex align-items-center justify-content-center text-white rounded-circle shadow-sm fw-bold flex-shrink-0"
                                                 style="width: 38px; height: 38px; font-size: 0.82rem; background: ${p.species !== 'Human' ? 'linear-gradient(135deg, #D97706, #B45309)' : 'linear-gradient(135deg, #05B292, #00735E)'};">
                                                ${getInitials(p.name)}
                                            </div>
                                            <div>
                                                <div class="fw-bold text-dark">
                                                    ${p.species !== 'Human' ? '<i class="fa-solid fa-paw text-warning me-1"></i>' : ''}
                                                    ${p.name}
                                                </div>
                                                <div class="d-flex align-items-center gap-1 mt-1">
                                                    <span class="badge bg-light font-monospace" style="font-size: 10px;">ID: #${p.id}</span>
                                                    <span class="badge bg-secondary-subtle font-monospace" style="font-size: 10px;">ENS: 8f4e2b${p.id}a...</span>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <span class="badge bg-light font-monospace" style="font-size: 0.78rem;">
                                            <i class="fa-regular fa-id-card text-secondary me-1"></i>${p.dni}
                                        </span>
                                    </td>
                                    <td>
                                        <span class="badge ${p.species === 'Human' ? 'bg-info-subtle' : 'bg-warning-subtle'} rounded-pill">
                                            <i class="fa-solid ${p.species === 'Human' ? 'fa-user' : 'fa-paw'} me-1"></i>
                                            ${p.species} ${p.breed ? `(${p.breed})` : ''}
                                        </span>
                                    </td>
                                    <td>
                                        <span class="badge ${isMale ? 'bg-primary-subtle' : 'bg-pink-subtle'} rounded-pill">
                                            <i class="fa-solid ${isMale ? 'fa-mars' : 'fa-venus'} me-1"></i>
                                            ${p.gender} &bull; ${p.age} años
                                        </span>
                                    </td>
                                    <td class="small">
                                        ${p.owner ? `<div class="fw-bold text-dark"><i class="fa-solid fa-user-shield text-emerald me-1"></i>${p.owner}</div>` : ""}
                                        <div class="text-muted"><i class="fa-solid fa-phone text-emerald me-1"></i>${p.phone}</div>
                                    </td>
                                    <td>
                                        <span class="badge bg-primary-subtle rounded-pill">
                                            <i class="fa-solid fa-vial me-1"></i>${p.totalOrders} peticiones
                                        </span>
                                    </td>
                                    <td>
                                        <span class="badge bg-success-subtle rounded-pill">
                                            <i class="fa-solid fa-shield-check me-1"></i>RGPD Vigente
                                        </span>
                                    </td>
                                    <td class="text-end pe-4">
                                        <div class="btn-group btn-group-sm shadow-sm">
                                            <button class="btn btn-white fw-semibold" onclick="STATE.orderEntrySelectedPatientId=${p.id}; navigateModule('order-entry');" title="Crear Nueva Muestra F10">
                                                <i class="fa-solid fa-circle-plus text-primary me-1"></i>F10
                                            </button>
                                            <button class="btn btn-emerald text-white fw-bold" onclick="navigateModule('consultation')">
                                                <i class="fa-solid fa-notes-medical me-1"></i>HCE
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            `}).join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

// ============================================================================
// 9. MÓDULO: PORTAL DEL PACIENTE & LONGEVIDAD (PatientResultsPortal.razor)
// ============================================================================
function renderLongevityPortalModule() {
    const vitD = STATE.portalVitD;
    const crp = STATE.portalCrp / 10;
    const homa = STATE.portalHoma / 10;

    let delta = 0;
    delta += (vitD >= 50) ? -3.4 : (vitD < 30 ? +2.5 : -1.1);
    delta += (crp <= 0.8) ? -2.3 : (crp > 2.5 ? +3.0 : +0.4);
    delta += (homa <= 1.4) ? -2.2 : (homa > 2.5 ? +2.9 : +0.5);

    const chronoAge = 44.0;
    const bioAge = (chronoAge + delta).toFixed(1);
    const score = Math.max(45, Math.min(99, Math.round(86 - delta * 3)));

    return `
        <div class="container-fluid py-1 px-2">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden mb-4" style="background: linear-gradient(135deg, #070D1E 0%, #0F172A 100%); color: white;">
                <div class="card-body p-4">
                    <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom border-secondary pb-3">
                        <div class="d-flex align-items-center gap-3">
                            <div class="rounded-3 p-3 bg-emerald text-white"><i class="fa-solid fa-heart-pulse fs-3"></i></div>
                            <div>
                                <h4 class="fw-bold mb-0 text-white">Portal del Paciente &amp; Biomarcadores de Longevidad</h4>
                                <small class="text-white-50">Paciente: Elena Domínguez Vega &bull; Verificación 2FA Superada &bull; Muestra #261125-0041</small>
                            </div>
                        </div>
                        <button class="btn btn-sm btn-light rounded-pill px-3 fw-bold" onclick="openLabReportPdfModal('261125-0041')">
                            <i class="fa-solid fa-file-pdf text-danger me-1"></i> Descargar Informe PDF Oficial
                        </button>
                    </div>

                    <div class="row g-4 align-items-center">
                        <div class="col-lg-5 text-center">
                            <div class="p-4 rounded-4 border border-emerald" style="background: rgba(5, 178, 146, 0.1);">
                                <span class="badge bg-emerald text-white rounded-pill px-3 py-1 mb-3">ALGORITMO DE EDAD BIOLÓGICA</span>
                                <div class="row g-2 mb-3">
                                    <div class="col-6">
                                        <div class="p-3 rounded-3 bg-dark">
                                            <div class="small text-white-50">Edad Cronológica</div>
                                            <div class="fs-2 fw-bold text-white">${chronoAge.toFixed(1)} <small class="fs-6">a</small></div>
                                        </div>
                                    </div>
                                    <div class="col-6">
                                        <div class="p-3 rounded-3 bg-dark border border-emerald">
                                            <div class="small text-emerald fw-bold">Edad Biológica</div>
                                            <div class="fs-2 fw-bold text-emerald">${bioAge} <small class="fs-6">a</small></div>
                                        </div>
                                    </div>
                                </div>
                                <div class="p-2 rounded-3 ${delta < 0 ? 'bg-success text-white' : 'bg-danger text-white'} fw-bold small mb-2">
                                    ${delta < 0 ? `${delta.toFixed(1)} años más joven que su edad cronológica` : `+${delta.toFixed(1)} años de envejecimiento biológico`}
                                </div>
                                <div class="small text-white-50">Longevity Health Score: <strong class="text-white">${score} / 100</strong></div>
                            </div>
                        </div>

                        <div class="col-lg-7">
                            <h6 class="fw-bold text-emerald text-uppercase small mb-3">
                                <i class="fa-solid fa-sliders me-1"></i> Simulador Interactivo: Mueve los deslizadores para ver el impacto en su Edad Biológica
                            </h6>

                            <div class="mb-3">
                                <div class="d-flex justify-content-between small mb-1">
                                    <span>Vitamina D (25-OH) — Rango Óptimo Longevidad: 50 - 80 ng/mL</span>
                                    <strong class="text-emerald font-monospace">${vitD} ng/mL</strong>
                                </div>
                                <input type="range" class="form-range" min="15" max="90" value="${vitD}"
                                       oninput="STATE.portalVitD=parseInt(this.value); renderCurrentModule();" />
                            </div>

                            <div class="mb-3">
                                <div class="d-flex justify-content-between small mb-1">
                                    <span>Inflamación Sistémica (PCR Ultrasensible) — Óptimo &lt; 0.8 mg/L</span>
                                    <strong class="text-info font-monospace">${crp.toFixed(1)} mg/L</strong>
                                </div>
                                <input type="range" class="form-range" min="2" max="45" value="${STATE.portalCrp}"
                                       oninput="STATE.portalCrp=parseInt(this.value); renderCurrentModule();" />
                            </div>

                            <div class="mb-2">
                                <div class="d-flex justify-content-between small mb-1">
                                    <span>Índice HOMA-IR (Sensibilidad a la Insulina) — Óptimo &lt; 1.4</span>
                                    <strong class="text-warning font-monospace">${homa.toFixed(1)}</strong>
                                </div>
                                <input type="range" class="form-range" min="6" max="40" value="${STATE.portalHoma}"
                                       oninput="STATE.portalHoma=parseInt(this.value); renderCurrentModule();" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ============================================================================
// 10. MÓDULO: TÓTEM TÁCTIL DE AUTO CHECK-IN (ClinicKioskCheckIn.razor)
// ============================================================================
function renderKioskModule() {
    return `
        <div class="container py-3">
            <div class="card border-0 shadow-lg rounded-5 p-4 p-md-5 bg-white text-center mx-auto" style="max-width: 640px;">
                <div class="d-flex justify-content-between align-items-center border-bottom pb-3 mb-4">
                    <div class="d-flex align-items-center gap-2">
                        <div class="rounded-circle bg-emerald text-white d-flex align-items-center justify-content-center" style="width:42px;height:42px;">
                            <i class="fa-solid fa-tablet-screen-button"></i>
                        </div>
                        <div class="text-start">
                            <h5 class="fw-bold text-dark mb-0">Veri<span class="text-emerald">Suite</span> Tótem Check-In</h5>
                            <small class="text-muted">Auto-recepción táctil con ticket anonimizado RGPD</small>
                        </div>
                    </div>
                    <button class="btn btn-sm btn-outline-dark rounded-pill" onclick="navigateModule('agenda')">Ir a Agenda &rarr;</button>
                </div>

                ${STATE.kioskTicketResult ? `
                    <div class="py-4">
                        <div class="rounded-circle bg-success-subtle text-success mx-auto mb-3 d-flex align-items-center justify-content-center" style="width:76px;height:76px;">
                            <i class="fa-solid fa-check fs-1"></i>
                        </div>
                        <h3 class="fw-bold text-dark">¡Llegada Confirmada!</h3>
                        <p class="text-muted">Hola <strong>${STATE.kioskTicketResult.patient}</strong>, su médico ya ha sido notificado. Su código de llamada en pantalla TV es:</p>
                        <div class="p-4 rounded-4 bg-dark text-white my-3 mx-auto" style="max-width: 320px;">
                            <div class="small text-white-50 text-uppercase">TURNO ASIGNADO</div>
                            <div class="display-4 fw-bold font-monospace text-emerald">${STATE.kioskTicketResult.ticket}</div>
                            <div class="small text-warning mt-1"><i class="fa-solid fa-door-open me-1"></i>${STATE.kioskTicketResult.room}</div>
                        </div>
                        <div class="d-flex justify-content-center gap-2 mt-3">
                            <button class="btn btn-outline-secondary rounded-pill px-4" onclick="STATE.kioskTicketResult=null; STATE.kioskInput=''; renderCurrentModule();">Nuevo Check-In</button>
                            <button class="btn btn-emerald text-white rounded-pill px-4 fw-bold" onclick="navigateModule('tv')">Ver en Monitor TV &rarr;</button>
                        </div>
                    </div>
                ` : `
                    <h3 class="fw-bold text-dark mb-1">¡Bienvenido/a a la Clínica!</h3>
                    <p class="text-muted small mb-3">Introduce tu DNI en el teclado táctil o pulsa un paciente de prueba abajo:</p>

                    <div class="d-flex flex-wrap justify-content-center gap-2 mb-3">
                        <button class="btn btn-sm btn-outline-primary rounded-pill" onclick="STATE.kioskInput='48291044Z'; renderCurrentModule();">DNI Elena (48291044Z)</button>
                        <button class="btn btn-sm btn-outline-primary rounded-pill" onclick="STATE.kioskInput='09481233T'; renderCurrentModule();">DNI Javier (09481233T)</button>
                    </div>

                    <input type="text" class="form-control form-control-lg text-center font-monospace fw-bold fs-3 mb-3"
                           value="${STATE.kioskInput}" placeholder="DNI o Teléfono" readonly />

                    <div class="row g-2 mx-auto mb-4" style="max-width: 320px;">
                        ${["1","2","3","4","5","6","7","8","9","Borrar","0","Z"].map(k => `
                            <div class="col-4">
                                <button class="btn ${k === 'Borrar' ? 'btn-outline-danger' : 'btn-outline-secondary'} w-100 py-2.5 rounded-3 fw-bold fs-5"
                                        onclick="handleKioskKey('${k}')">${k}</button>
                            </div>
                        `).join("")}
                    </div>

                    <button class="btn btn-emerald text-white w-100 py-3 rounded-pill fw-bold fs-5 shadow" onclick="submitKioskCheckIn()">
                        <i class="fa-solid fa-check-circle me-2"></i>He Llegado · Obtener Ticket de Turno
                    </button>
                `}
            </div>
        </div>
    `;
}

function handleKioskKey(k) {
    if (k === "Borrar") STATE.kioskInput = STATE.kioskInput.slice(0, -1);
    else STATE.kioskInput += k;
    renderCurrentModule();
}

function submitKioskCheckIn() {
    const appt = STATE.appointments.find(a => a.patientDni.includes(STATE.kioskInput)) || STATE.appointments[3] || STATE.appointments[0];
    if (!appt.ticket) appt.ticket = "CLM-" + Math.floor(120 + Math.random() * 800);
    appt.status = "WaitingRoom";
    appt.arrivalMinAgo = 1;

    STATE.kioskTicketResult = {
        patient: appt.patientName,
        ticket: appt.ticket,
        room: appt.boxName
    };
    renderCurrentModule();
    showToast(`Check-In completado en Tótem • Turno ${appt.ticket}`);
}

// ============================================================================
// 11. MÓDULO: MONITOR TV SALA DE ESPERA CON VOZ REAL (ClinicWaitingTv.razor)
// ============================================================================
function renderWaitingTvModule() {
    const call = STATE.tvCurrentCall;
    const waiting = STATE.appointments.filter(a => a.status === "WaitingRoom");

    return `
        <div class="tv-waiting-wrapper rounded-4">
            <div class="d-flex flex-wrap justify-content-between align-items-center border-bottom border-secondary pb-3 mb-4 gap-3">
                <div class="d-flex align-items-center gap-3">
                    <div class="rounded-3 p-3 bg-emerald text-white"><i class="fa-solid fa-tv fs-3"></i></div>
                    <div>
                        <h3 class="fw-bold text-white mb-0">${TENANTS[STATE.currentTenantKey].shortName}</h3>
                        <small class="text-white-50">Monitor de Llamada a Consulta en Tiempo Real (Cumplimiento RGPD)</small>
                    </div>
                </div>
                <div class="d-flex align-items-center gap-2">
                    <button class="btn btn-warning fw-bold rounded-pill px-4" onclick="triggerDemoTvCallWithVoice()">
                        <i class="fa-solid fa-volume-high me-2"></i>Simular Nueva Llamada por Voz Ahora
                    </button>
                    <button class="btn btn-outline-light rounded-pill px-3" onclick="navigateModule('agenda')">Volver a Agenda</button>
                </div>
            </div>

            <div class="row g-4">
                <div class="col-lg-7">
                    <div class="tv-hero-call-card tv-flash-active">
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <span class="badge bg-emerald text-white px-3 py-1.5 rounded-pill fs-6">● TURNO LLAMADO AHORA</span>
                            <span class="font-monospace text-white-50">Llamado a las ${call.calledAt} h</span>
                        </div>
                        <div class="text-white-50 text-uppercase small fw-bold">Código de Turno</div>
                        <div class="display-1 fw-bold font-monospace mb-2" style="color: #00E5C0;">${call.ticket}</div>
                        <div class="fs-5 text-white-50 font-monospace mb-4"><i class="fa-solid fa-user-shield me-2"></i>Paciente: ${call.patientMasked}</div>

                        <div class="p-4 rounded-4 bg-dark border border-secondary">
                            <div class="small text-warning text-uppercase fw-bold">ACUDA A LA SALA / CONSULTORIO:</div>
                            <div class="fs-2 fw-bold text-white mt-1"><i class="fa-solid fa-door-open text-emerald me-2"></i>${call.room}</div>
                            <div class="text-white-50 mt-1"><i class="fa-solid fa-user-doctor me-2"></i>${call.doctor}</div>
                        </div>
                    </div>
                </div>

                <div class="col-lg-5">
                    <div class="p-4 rounded-4 bg-dark border border-secondary mb-3">
                        <h6 class="fw-bold text-warning text-uppercase mb-3"><i class="fa-solid fa-bullhorn me-2"></i>Últimos Turnos Llamados</h6>
                        ${STATE.tvRecentCalls.slice(0, 3).map(c => `
                            <div class="d-flex justify-content-between align-items-center py-2 border-bottom border-secondary">
                                <span class="badge bg-secondary font-monospace fs-6">${c.ticket}</span>
                                <span class="text-white small fw-semibold">${c.room}</span>
                                <span class="text-white-50 font-monospace small">${c.time} h</span>
                            </div>
                        `).join("")}
                    </div>

                    <div class="p-4 rounded-4 bg-dark border border-secondary">
                        <h6 class="fw-bold text-info text-uppercase mb-3"><i class="fa-solid fa-users-clock me-2"></i>En Preparación (Sala de Espera)</h6>
                        ${waiting.map(w => `
                            <div class="d-flex justify-content-between align-items-center py-2 border-bottom border-secondary">
                                <span class="font-monospace fw-bold text-emerald">${w.ticket || "CLM-109"}</span>
                                <span class="text-white-50 small">${w.boxName}</span>
                                <button class="btn btn-sm btn-outline-warning py-0 px-2" onclick="callAppointmentOnTv(${w.id})">Llamar</button>
                            </div>
                        `).join("")}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function triggerDemoTvCallWithVoice() {
    const waiting = STATE.appointments.find(a => a.status === "WaitingRoom") || STATE.appointments[0];
    callAppointmentOnTv(waiting.id);
}

// ============================================================================
// 12. MÓDULO: AJUSTES DE CENTRO Y FEATURE-FLAGS (ClinicSettings.razor)
// ============================================================================
function renderClinicSettingsModule() {
    const t = TENANTS[STATE.currentTenantKey];
    const hasClinic = t.modules.includes("Clinica");
    const hasLab = t.modules.includes("Laboratorio");

    return `
        <div class="container-fluid py-1 px-2">
            <div class="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h3 class="fw-bold text-dark mb-0"><i class="fa-solid fa-gear text-emerald me-2"></i>Ajustes del Centro, Boxes y Módulos (Feature-Flags)</h3>
                    <small class="text-muted">Activa o desactiva módulos en caliente y comprueba cómo se adapta el menú lateral de VeriSuite al instante.</small>
                </div>
            </div>

            <div class="row g-4">
                <div class="col-lg-6">
                    <div class="card border-0 shadow-sm rounded-4 p-4 bg-white h-100">
                        <h5 class="fw-bold text-dark border-bottom pb-2 mb-3"><i class="fa-solid fa-building text-emerald me-2"></i>Identidad Sanitaria del Tenant</h5>
                        <div class="mb-3">
                            <label class="form-label small fw-bold">Nombre Comercial del Centro</label>
                            <input type="text" class="form-control form-control-sm fw-bold" value="${t.shortName}"
                                   oninput="TENANTS[STATE.currentTenantKey].shortName=this.value" />
                        </div>
                        <div class="row g-2 mb-3">
                            <div class="col-6">
                                <label class="form-label small fw-bold">Código Registro Sanitario (NICA)</label>
                                <input type="text" class="form-control form-control-sm font-monospace" value="${t.nica}" />
                            </div>
                            <div class="col-6">
                                <label class="form-label small fw-bold">NIF / CIF</label>
                                <input type="text" class="form-control form-control-sm font-monospace" value="${t.taxId}" />
                            </div>
                        </div>
                        <div class="mb-3">
                            <label class="form-label small fw-bold">Sector Clínico</label>
                            <select class="form-select form-select-sm" onchange="TENANTS[STATE.currentTenantKey].sector=this.value; applyTenantHeaderUI();">
                                <option value="Human" ${t.sector === 'Human' ? 'selected' : ''}>Salud Humana (Pacientes)</option>
                                <option value="Veterinary" ${t.sector === 'Veterinary' ? 'selected' : ''}>Salud Veterinaria (Propietario 1:N Mascotas)</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div class="col-lg-6">
                    <div class="card border-0 shadow-sm rounded-4 p-4 bg-white h-100">
                        <h5 class="fw-bold text-dark border-bottom pb-2 mb-3"><i class="fa-solid fa-cubes text-emerald me-2"></i>Módulos Contratados (Feature-Flags en Vivo)</h5>
                        <p class="small text-muted">Conmuta los interruptores para ver cómo se muestran u ocultan los módulos en la barra lateral izquierda:</p>

                        <div class="p-3 rounded-3 border bg-light mb-3 d-flex justify-content-between align-items-center">
                            <div>
                                <div class="fw-bold text-dark">Módulo Clínica (Agenda Multi-Box, HCE, e-Receta, TPV)</div>
                                <small class="text-muted">Habilita gestión de citas, historia clínica y facturación</small>
                            </div>
                            <div class="form-check form-switch">
                                <input class="form-check-input fs-4" type="checkbox" ${hasClinic ? 'checked' : ''} onchange="toggleTenantModule('Clinica', this.checked)" />
                            </div>
                        </div>

                        <div class="p-3 rounded-3 border bg-light d-flex justify-content-between align-items-center">
                            <div>
                                <div class="fw-bold text-dark">Módulo Laboratorio Clínico (LIS, F10, Modo Foco, QuestPDF)</div>
                                <small class="text-muted">Habilita Worklist, recepción de muestras, tubos y catálogo LIS</small>
                            </div>
                            <div class="form-check form-switch">
                                <input class="form-check-input fs-4" type="checkbox" ${hasLab ? 'checked' : ''} onchange="toggleTenantModule('Laboratorio', this.checked)" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function toggleTenantModule(modKey, enabled) {
    const t = TENANTS[STATE.currentTenantKey];
    if (enabled && !t.modules.includes(modKey)) t.modules.push(modKey);
    if (!enabled && t.modules.length > 1) t.modules = t.modules.filter(m => m !== modKey);
    applyTenantHeaderUI();
    renderCurrentModule();
    showToast(`Módulos activos del centro actualizados: ${t.modules.join(" + ")}`);
}

// ============================================================================
// UTILIDADES DE AUDIO, VOZ Y MODALES
// ============================================================================
function playHospitalChime() {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const note = (freq, start, dur) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
            gain.gain.setValueAtTime(0.2, ctx.currentTime + start);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + dur);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(ctx.currentTime + start);
            osc.stop(ctx.currentTime + start + dur);
        };
        note(783.99, 0, 0.35);
        note(659.25, 0.32, 0.55);
    } catch (e) {}
}

function speakSpanishTurn(ticket, room) {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        setTimeout(() => {
            const msg = new SpeechSynthesisUtterance(`Atención por favor. Turno ${ticket.split("").join(" ")}, pase a ${room}.`);
            msg.lang = "es-ES";
            msg.rate = 0.98;
            window.speechSynthesis.speak(msg);
        }, 600);
    }
}

function handleGlobalSearch(term) {
    if (!term) return;
    navigateModule("patients");
    showToast(`Buscando '${term}' en el directorio clínico...`);
}

function closeModal() {
    document.getElementById("modalRoot").innerHTML = "";
}

let appToastTimer;
function showToast(msg) {
    const el = document.getElementById("appToast");
    const txt = document.getElementById("appToastMsg");
    if (!el || !txt) return;
    txt.textContent = msg;
    el.classList.remove("d-none");
    el.classList.add("d-flex");
    clearTimeout(appToastTimer);
    appToastTimer = setTimeout(() => {
        el.classList.add("d-none");
        el.classList.remove("d-flex");
    }, 3500);
}
