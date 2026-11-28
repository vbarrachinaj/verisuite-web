/**
 * VeriSuite — Asesor Comercial Interactivo (100% Serverless + Voz)
 * Responde exclusivamente sobre producto, beneficios clínicos, planes, normativa y demo.
 */
(function () {
    "use strict";

    if (window.__verisuiteSalesBotLoaded) return;
    window.__verisuiteSalesBotLoaded = true;

    const QUICK_TOPICS = [
        { label: "💰 Planes y precios", query: "¿Qué planes y precios tenéis?" },
        { label: "🏥 Clínica y Agenda", query: "¿Qué incluye para una clínica médica?" },
        { label: "🧪 Laboratorio LIS", query: "¿Cómo funciona el módulo de laboratorio LIS?" },
        { label: "📜 Receta y Firmas", query: "¿Tenéis receta oficial y consentimientos con firma?" },
        { label: "🧬 Longevidad y Portal", query: "¿Cómo es el portal del paciente y longevidad?" },
        { label: "🐾 Clínica Veterinaria", query: "¿Sirve para clínicas veterinarias?" },
        { label: "🔒 Normativa y RGPD", query: "¿Cumple con RGPD, ISO 15189 y seguridad?" },
        { label: "🚀 Implantación", query: "¿Cuánto se tarda en implantar y migrar datos?" },
        { label: "🎯 Solicitar Demo", query: "Quiero probar la demo o hablar con un asesor" }
    ];

    const KNOWLEDGE_BASE = [
        {
            id: "greeting",
            keywords: ["hola", "buenos dias", "buenas tardes", "buenas", "ey", "saludos", "quien eres", "ayuda"],
            answer:
                "¡Hola! Soy **Elena**, asesora comercial de **VeriSuite**.\n\n" +
                "Ayudo a clínicas privadas, centros de longevidad, laboratorios y hospitales veterinarios a unificar toda su operativa en una sola plataforma en la nube.\n\n" +
                "¿Qué tipo de centro gestionas o qué módulo te gustaría conocer primero?",
            ctas: [
                { text: "Probar Suite Clínica", url: "demo-app.html?module=agenda&tenant=madrid" },
                { text: "Ver Planes (desde 79 €)", url: "#slide-5", sameTab: true }
            ]
        },
        {
            id: "pricing",
            keywords: ["precio", "precios", "cuanto cuesta", "cuesta", "coste", "tarifa", "tarifas", "plan", "planes", "mensual", "licencia", "pagar", "presupuesto", "caro", "barato", "euro", "euros"],
            answer:
                "Nuestro licenciamiento es **por centro y sin costes por usuario adicional** ni servidores locales:\n\n" +
                "• **VeriLab LIS — 79 €/mes:** Ideal para laboratorios y centros de extracción (catálogo de 6.622 pruebas, tubos, etiquetas, Modo Foco F10 e informes PDF).\n" +
                "• **VeriVet Suite — 119 €/mes:** Diseñado para clínicas y hospitales veterinarios (gestión Tutor 1:N Mascotas, rangos por especie y agenda vet).\n" +
                "• **VeriSuite Full OS — 149 €/mes (Recomendado):** Toda la suite completa: Clínica + Agenda Multi-Box + HCE + e-Receta + Consentimientos + Telemedicina + TPV/Mutuas + Tótem/TV + Portal Longevidad + LIS.\n\n" +
                "Puedes activar o ampliar módulos en 1 clic conforme crece tu centro.",
            ctas: [
                { text: "Ver tabla de planes", url: "#slide-5", sameTab: true },
                { text: "Probar Suite Full OS", url: "demo-app.html?module=agenda&tenant=madrid" }
            ]
        },
        {
            id: "clinic_agenda",
            keywords: ["clinica", "agenda", "cita", "citas", "box", "boxes", "sala", "salas", "hueco", "huecos", "totem", "kiosk", "tv", "espera", "recepcion", "absentismo", "medico", "policlinica"],
            answer:
                "Para clínicas y policlínicas, **VeriSuite** optimiza todo el flujo desde que el paciente pide cita hasta que sale:\n\n" +
                "• **Agenda Inteligente Multi-Box:** Vista matricial por facultativo y por sala/box en tiempo real.\n" +
                "• **Rescate de Huecos:** Detecta espacios libres para cubrir cancelaciones y evitar horas muertas.\n" +
                "• **Tótem Auto Check-In:** El paciente confirma su llegada con DNI o QR sin hacer cola en recepción.\n" +
                "• **Pantalla TV de Sala de Espera:** Avisos en pantalla y voz con códigos anónimos respetando el RGPD.",
            ctas: [
                { text: "Probar Agenda Multi-Box", url: "demo-app.html?module=agenda&tenant=madrid" },
                { text: "Ver Tótem Check-In", url: "demo-app.html?module=kiosk&tenant=madrid" }
            ]
        },
        {
            id: "ehr_consultation",
            keywords: ["consulta", "historia", "hce", "ehr", "soap", "constantes", "imc", "evolucion", "antecedentes", "diagnostico", "episodio", "doctor", "facultativo"],
            answer:
                "El módulo de **Consulta Médica e Historia Clínica (HCE)** está pensado para que el facultativo no pierda tiempo entre pantallas:\n\n" +
                "• **Notas evolutivas SOAP** (Subjetivo, Objetivo, Análisis y Plan) y antecedentes patológicos.\n" +
                "• **Constantes vitales** con cálculo automático de IMC y alertas fisiológicas.\n" +
                "• **Petición directa al laboratorio LIS** desde la misma consulta, sin volver a dar de alta al paciente.\n" +
                "• Acceso inmediato a recetas, consentimientos y videoconsulta en la misma vista.",
            ctas: [
                { text: "Abrir Consulta Médica", url: "demo-app.html?module=consultation&tenant=madrid" }
            ]
        },
        {
            id: "prescriptions_consents",
            keywords: ["receta", "e-receta", "prescripcion", "medicamento", "rd 1718", "1718", "csv", "colegiado", "farmacia", "consentimiento", "consentimientos", "firma", "firmar", "tablet", "tactil", "papel"],
            answer:
                "Con VeriSuite eliminas el papel en consulta cumpliendo la normativa española y europea:\n\n" +
                "• **e-Prescripción Oficial (RD 1718/2010):** Emite recetas médicas privadas con los datos del facultativo, número de colegiado, código de barras y **Código Seguro de Verificación (CSV)**.\n" +
                "• **Consentimientos Informados Digitales:** Incluye plantillas legales listas (RGPD, extracción analítica, terapias de longevidad, pruebas especiales). El paciente firma directamente en **tablet o pantalla táctil** y el documento queda sellado en PDF con fecha, hora e IP.",
            ctas: [
                { text: "Probar Recetas y Firma", url: "demo-app.html?module=consultation&tenant=madrid" }
            ]
        },
        {
            id: "telemedicine",
            keywords: ["telemedicina", "videoconsulta", "video", "videollamada", "remoto", "online", "distancia"],
            answer:
                "Sí, incluimos **Telemedicina nativa integrada** dentro de la propia consulta:\n\n" +
                "• Genera una sala privada y cifrada punto a punto con 1 clic desde la cita.\n" +
                "• El paciente se conecta desde su móvil u ordenador sin instalar ninguna aplicación.\n" +
                "• Mientras hablas con el paciente, puedes revisar su analítica, firmar notas SOAP y emitir su receta oficial.",
            ctas: [
                { text: "Ver Módulo de Consulta", url: "demo-app.html?module=consultation&tenant=madrid" }
            ]
        },
        {
            id: "lis_lab",
            keywords: ["lis", "laboratorio", "muestra", "muestras", "tubo", "tubos", "etiqueta", "barcode", "f10", "modo foco", "analitica", "analisis", "biomarcador", "biomarcadores", "6622", "6.622", "catalogo", "rangos"],
            answer:
                "Nuestro núcleo **VeriLab LIS** está diseñado para máxima velocidad en laboratorio:\n\n" +
                "• **Catálogo precargado de 6.622 pruebas** y paneles configurables.\n" +
                "• **Recepción ágil (atajo F10):** Calcula automáticamente los tubos necesarios e imprime etiquetas de código de barras.\n" +
                "• **Modo Foco:** Entrada de resultados por teclado tipo hoja de cálculo con alertas automáticas Normal / Alto / Bajo según **edad y sexo biológico**.\n" +
                "• **Informes PDF vectoriales** listos para firmar y entregar con código QR.",
            ctas: [
                { text: "Probar Worklist LIS", url: "demo-app.html?module=worklist&tenant=inlab" },
                { text: "Ver Modo Foco", url: "demo-app.html?module=results&tenant=inlab" }
            ]
        },
        {
            id: "longevity_portal",
            keywords: ["longevidad", "biohacking", "portal", "paciente", "pacientes", "preventiva", "salud", "velocimetro", "optimo", "pdf", "resultados", "sms", "pin"],
            answer:
                "El **Portal del Paciente & Longevidad** es uno de nuestros mayores diferenciales comerciales:\n\n" +
                "• **Entrega segura 2FA (sin adjuntos en email):** El paciente accede con su código de analítica y verificación PIN.\n" +
                "• **Score de Salud Celular y Velocímetros:** No solo muestra si un valor es 'normal de hospital', sino si está en el **rango preventivo óptimo** de longevidad.\n" +
                "• **Evolución histórica** comparativa y botón directo para **agendar consulta de revisión** con tu clínica.",
            ctas: [
                { text: "Ver Portal del Paciente", url: "demo-app.html?module=portal&tenant=madrid" }
            ]
        },
        {
            id: "billing_tpv",
            keywords: ["factura", "facturacion", "tpv", "cobro", "cobros", "caja", "ticket", "iva", "mutua", "mutuas", "aseguradora", "aseguradoras", "copago", "pago", "tarjeta", "efectivo"],
            answer:
                "El módulo de **Facturación y TPV** centraliza la caja diaria de la clínica:\n\n" +
                "• Emisión de tickets y facturas simplificadas por consultas, terapias y analíticas.\n" +
                "• Gestión automática de **exención de IVA médico (Art. 20 LIVA)** y desglose de conceptos.\n" +
                "• Cobro multicanal: Efectivo, Tarjeta TPV, Transferencia y **Aseguradoras / Mutuas** con control de copagos.",
            ctas: [
                { text: "Probar Facturación & TPV", url: "demo-app.html?module=billing&tenant=madrid" }
            ]
        },
        {
            id: "veterinary",
            keywords: ["veterinaria", "veterinario", "vet", "mascota", "mascotas", "perro", "gato", "animal", "tutor", "propietario", "microchip", "especie", "raza"],
            answer:
                "Contamos con una vertical específica, **VeriVet Suite (119 €/mes)**, adaptada al 100% a medicina animal:\n\n" +
                "• **Estructura Tutor 1:N Mascotas:** Un propietario puede tener múltiples animales asociados con un único historial de facturación y avisos.\n" +
                "• **Ficha Veterinaria:** Especie, raza, peso, microchip y antecedentes.\n" +
                "• **Rangos analíticos por especie** en laboratorio y agenda veterinaria con avisos al tutor.",
            ctas: [
                { text: "Probar Demo Veterinaria", url: "demo-app.html?module=patients&tenant=vet" }
            ]
        },
        {
            id: "security_compliance",
            keywords: ["seguridad", "rgpd", "gdpr", "lopd", "iso", "15189", "cfr", "part 11", "auditoria", "privacidad", "multi-centro", "multicentro", "multi-tenant", "permisos", "roles", "usuarios"],
            answer:
                "VeriSuite cumple los estándares más exigentes del sector sanitario:\n\n" +
                "• **Normativa:** RGPD / LOPD-GDD, **ISO 15189**, **21 CFR Part 11** y **RD 1718/2010**.\n" +
                "• **Auditoría Inmutable:** Cada consulta, modificación o validación médica queda registrada con usuario, fecha/hora exacta e IP.\n" +
                "• **Gestión Multi-Centro y Roles:** Si tienes varias clínicas, cada sede tiene sus datos aislados, marca blanca propia y control granular de permisos para médicos, recepción, enfermería y laboratorio.",
            ctas: [
                { text: "Ver Ajustes Multi-Centro", url: "demo-app.html?module=settings&tenant=madrid" }
            ]
        },
        {
            id: "onboarding_migration",
            keywords: ["implantar", "implantacion", "instalar", "instalacion", "migrar", "migracion", "datos", "excel", "tarda", "tiempo", "formacion", "soporte", "personalizar", "logo", "marca"],
            answer:
                "La puesta en marcha es **inmediata y sin obras ni servidores locales**, porque funciona 100% en la nube:\n\n" +
                "• **Configuración sin código:** En pocos minutos subes el logotipo de tu clínica, colores, datos fiscales, das de alta tus boxes, facultativos y tarifas.\n" +
                "• **Migración sencilla:** Importamos tu cartera de pacientes y catálogo de pruebas desde Excel o tu software anterior.\n" +
                "• **Acompañamiento:** Incluimos formación inicial al equipo de recepción, médicos y laboratorio.",
            ctas: [
                { text: "Ver Configurador Sin Código", url: "demo-app.html?module=settings&tenant=madrid" }
            ]
        },
        {
            id: "comparison",
            keywords: ["competencia", "diferencia", "mejor", "ventaja", "ventajas", "por que", "porque", "doctoralia", "cliniccloud", "otros", "cambiar"],
            answer:
                "La mayoría de clínicas acaban pagando **3 o 4 herramientas distintas** (una para agenda, otra para facturar, otra para el laboratorio y papel para consentimientos).\n\n" +
                "**¿Qué te aporta VeriSuite frente a otras soluciones?**\n" +
                "1. **Todo en uno real:** Clínica + Laboratorio LIS + Portal de Longevidad conectados en tiempo real.\n" +
                "2. **Sin coste por usuario:** No te penalizamos por añadir más médicos o recepcionistas.\n" +
                "3. **Experiencia prémium para el paciente:** Tótem, TV, firma en tablet y Portal de Longevidad que fidelizan y diferencian a tu centro.",
            ctas: [
                { text: "Probar Simulador Completo", url: "demo-app.html?module=agenda&tenant=madrid" }
            ]
        },
        {
            id: "demo_contact",
            keywords: ["demo", "probar", "prueba", "gratis", "contacto", "contactar", "llamar", "telefono", "email", "correo", "reunion", "asesor", "comercial", "contratar", "empezar"],
            answer:
                "¡Perfecto! Tienes dos formas de avanzar ahora mismo:\n\n" +
                "1. **Probar el simulador interactivo al instante** (sin registro ni tarjeta) para tocar la agenda, la consulta, la receta o el laboratorio.\n" +
                "2. **Solicitar una demo guiada de 15 minutos** adaptada a tu centro dejándome tus datos aquí abajo.",
            showLeadForm: true,
            ctas: [
                { text: "Abrir Simulador Ahora", url: "demo-app.html?module=agenda&tenant=madrid" }
            ]
        },
        {
            id: "technical_guardrail",
            keywords: ["codigo", "programado", "lenguaje", "c#", "csharp", "dotnet", ".net", "blazor", "react", "sql", "base de datos", "arquitectura", "github", "backend", "frontend", "servidor", "api", "fuente", "como esta hecho"],
            answer:
                "Como asesora comercial me centro en lo que importa para el día a día de tu clínica: **rapidez, disponibilidad 24/7 en la nube, cero mantenimiento informático en tu centro y cumplimiento estricto de RGPD, ISO 15189 y 21 CFR Part 11**.\n\n" +
                "Si tu equipo necesita validar requisitos de seguridad o integración con equipos médicos, podemos agendar una breve sesión con nuestro equipo de implantación. ¿Qué tipo de centro estás evaluando?",
            showLeadForm: true
        }
    ];

    function normalize(text) {
        return (text || "")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[¿?¡!.,;:()"]/g, " ")
            .replace(/\s+/g, " ")
            .trim();
    }

    function findBestResponse(userText) {
        const clean = normalize(userText);
        if (!clean) return null;

        let bestMatch = null;
        let bestScore = 0;

        for (const entry of KNOWLEDGE_BASE) {
            let score = 0;
            for (const kw of entry.keywords) {
                const normKw = normalize(kw);
                if (clean === normKw) {
                    score += 10;
                } else if (clean.includes(normKw)) {
                    score += normKw.includes(" ") ? 5 : 3;
                } else {
                    const words = normKw.split(" ");
                    if (words.length > 1 && words.every((w) => clean.includes(w))) {
                        score += 4;
                    }
                }
            }
            if (score > bestScore) {
                bestScore = score;
                bestMatch = entry;
            }
        }

        if (bestMatch && bestScore > 0) {
            return bestMatch;
        }

        return {
            id: "fallback",
            answer:
                "Entiendo tu consulta. Para darte la respuesta exacta como asesor de **VeriSuite**, cuéntame un poco más: ¿buscas información sobre **precios**, **gestión clínica (agenda, HCE, e-receta)**, **laboratorio LIS**, **veterinaria** o quieres **probar la demo**?\n\n" +
                "También puedes dejarme tu contacto y un especialista te llamará con una propuesta a medida.",
            showLeadForm: true,
            ctas: [
                { text: "Probar Demo Interactiva", url: "demo-app.html?module=agenda&tenant=madrid" }
            ]
        };
    }

    function formatMarkdownSimple(text) {
        return text
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
            .replace(/\n/g, "<br>");
    }

    function stripForSpeech(text) {
        return (text || "")
            .replace(/\*\*/g, "")
            .replace(/•/g, ". ")
            .replace(/€/g, " euros")
            .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "")
            .replace(/\s+/g, " ")
            .trim();
    }

    const speechSupported = typeof window !== "undefined" && "speechSynthesis" in window;
    const SpeechRec = typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);
    let voiceAutoEnabled = false;
    let activeUtterance = null;
    let recognition = null;
    let isListening = false;

    function stopSpeaking() {
        if (speechSupported) {
            window.speechSynthesis.cancel();
        }
        activeUtterance = null;
        document.querySelectorAll(".vs-speak-btn.speaking").forEach((el) => {
            el.classList.remove("speaking");
            el.innerHTML = '<i class="fa-solid fa-volume-high"></i> Escuchar';
        });
    }

    function speakText(text, btnEl) {
        if (!speechSupported) return;
        const wasSame = btnEl && btnEl.classList.contains("speaking");
        stopSpeaking();
        if (wasSame) return;

        const cleanText = stripForSpeech(text);
        if (!cleanText) return;

        const utter = new SpeechSynthesisUtterance(cleanText);
        utter.lang = "es-ES";
        utter.rate = 1.03;
        utter.pitch = 1.02;

        const voices = window.speechSynthesis.getVoices();
        const esVoice =
            voices.find((v) => v.lang.toLowerCase().startsWith("es-es") && /natural|helena|laura|monica|elena|google/i.test(v.name)) ||
            voices.find((v) => v.lang.toLowerCase().startsWith("es-es")) ||
            voices.find((v) => v.lang.toLowerCase().startsWith("es"));
        if (esVoice) utter.voice = esVoice;

        if (btnEl) {
            btnEl.classList.add("speaking");
            btnEl.innerHTML = '<i class="fa-solid fa-stop"></i> Detener';
        }
        utter.onend = () => stopSpeaking();
        utter.onerror = () => stopSpeaking();

        activeUtterance = utter;
        window.speechSynthesis.speak(utter);
    }

    function injectStyles() {
        const style = document.createElement("style");
        style.textContent = `
            #vs-bot-root {
                position: fixed;
                bottom: 22px;
                right: 22px;
                z-index: 9999;
                font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            }
            #vs-bot-proactive {
                position: absolute;
                bottom: 74px;
                right: 0;
                width: 295px;
                background: #FFFFFF;
                border: 1px solid #CBD5E1;
                border-radius: 16px;
                padding: 14px 16px;
                box-shadow: 0 20px 40px -12px rgba(15, 23, 42, 0.22);
                cursor: pointer;
                animation: vsSlideUp 0.35s ease-out;
            }
            #vs-bot-proactive::after {
                content: "";
                position: absolute;
                bottom: -7px;
                right: 28px;
                width: 12px;
                height: 12px;
                background: #FFFFFF;
                border-right: 1px solid #CBD5E1;
                border-bottom: 1px solid #CBD5E1;
                transform: rotate(45deg);
            }
            #vs-bot-trigger {
                display: flex;
                align-items: center;
                gap: 10px;
                background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%);
                color: #FFFFFF;
                border: 2px solid #05B292;
                border-radius: 9999px;
                padding: 10px 18px 10px 12px;
                cursor: pointer;
                box-shadow: 0 14px 32px -6px rgba(5, 178, 146, 0.48), 0 4px 12px rgba(15, 23, 42, 0.25);
                transition: transform 0.2s ease, box-shadow 0.2s ease;
                position: relative;
            }
            #vs-bot-trigger:hover {
                transform: translateY(-2px) scale(1.02);
                box-shadow: 0 18px 36px -6px rgba(5, 178, 146, 0.62);
            }
            .vs-bot-avatar {
                width: 38px;
                height: 38px;
                border-radius: 9999px;
                background: linear-gradient(135deg, #05B292 0%, #047857 100%);
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 16px;
                color: #FFFFFF;
                position: relative;
                flex-shrink: 0;
            }
            .vs-bot-pulse {
                position: absolute;
                top: -2px;
                right: -2px;
                width: 12px;
                height: 12px;
                border-radius: 9999px;
                background: #10B981;
                border: 2px solid #0F172A;
                animation: vsPulse 1.8s infinite;
            }
            #vs-bot-window {
                position: absolute;
                bottom: 72px;
                right: 0;
                width: 405px;
                max-width: calc(100vw - 28px);
                height: 585px;
                max-height: calc(100vh - 110px);
                background: #FFFFFF;
                border: 1px solid #CBD5E1;
                border-radius: 22px;
                box-shadow: 0 25px 60px -15px rgba(15, 23, 42, 0.28);
                display: none;
                flex-direction: column;
                overflow: hidden;
                animation: vsSlideUp 0.22s ease-out;
            }
            #vs-bot-window.open {
                display: flex;
            }
            .vs-bot-header {
                background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%);
                color: #FFFFFF;
                padding: 13px 15px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                border-bottom: 2px solid #05B292;
            }
            .vs-hdr-btn {
                background: rgba(255,255,255,0.1);
                border: none;
                color: #E2E8F0;
                height: 28px;
                padding: 0 8px;
                border-radius: 8px;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                gap: 5px;
                font-size: 11px;
                font-weight: 600;
                transition: background 0.15s ease;
            }
            .vs-hdr-btn:hover { background: rgba(255,255,255,0.2); }
            .vs-hdr-btn.active { background: #05B292; color: #FFFFFF; }
            .vs-bot-messages {
                flex: 1;
                overflow-y: auto;
                padding: 14px;
                background: #F8FAFC;
                display: flex;
                flex-direction: column;
                gap: 12px;
                scroll-behavior: smooth;
            }
            .vs-msg {
                max-width: 90%;
                padding: 11px 14px;
                border-radius: 16px;
                font-size: 13px;
                line-height: 1.5;
                word-wrap: break-word;
                scroll-margin-top: 10px;
            }
            .vs-msg-bot {
                align-self: flex-start;
                background: #FFFFFF;
                color: #0F172A;
                border: 1px solid #E2E8F0;
                border-bottom-left-radius: 4px;
                box-shadow: 0 2px 6px rgba(15, 23, 42, 0.04);
            }
            .vs-msg-user {
                align-self: flex-end;
                background: linear-gradient(135deg, #05B292 0%, #047857 100%);
                color: #FFFFFF;
                border-bottom-right-radius: 4px;
                box-shadow: 0 4px 10px rgba(5, 178, 146, 0.25);
            }
            .vs-speak-btn {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                margin-top: 8px;
                padding: 4px 9px;
                border-radius: 9999px;
                border: 1px solid #E2E8F0;
                background: #F8FAFC;
                color: #475569;
                font-size: 11px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.15s ease;
            }
            .vs-speak-btn:hover { background: #E2E8F0; color: #0F172A; }
            .vs-speak-btn.speaking { background: #FEF2F2; border-color: #FCA5A5; color: #DC2626; }
            .vs-chips-bar {
                padding: 8px 12px;
                background: #FFFFFF;
                border-top: 1px solid #E2E8F0;
                display: flex;
                gap: 6px;
                overflow-x: auto;
                scrollbar-width: none;
            }
            .vs-chips-bar::-webkit-scrollbar { display: none; }
            .vs-chip {
                white-space: nowrap;
                font-size: 11.5px;
                font-weight: 600;
                padding: 6px 10px;
                border-radius: 9999px;
                background: #F1F5F9;
                color: #0F172A;
                border: 1px solid #E2E8F0;
                cursor: pointer;
                transition: all 0.15s ease;
            }
            .vs-chip:hover {
                background: #E6F9F3;
                color: #047857;
                border-color: #05B292;
            }
            .vs-cta-row {
                display: flex;
                flex-wrap: wrap;
                gap: 6px;
                margin-top: 10px;
            }
            .vs-cta-btn {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                font-size: 11.5px;
                font-weight: 700;
                padding: 6px 11px;
                border-radius: 8px;
                background: #E6F9F3;
                color: #047857;
                border: 1px solid #A7F3D0;
                text-decoration: none;
                transition: all 0.15s ease;
            }
            .vs-cta-btn:hover {
                background: #05B292;
                color: #FFFFFF;
                border-color: #05B292;
            }
            .vs-bot-input-row {
                padding: 10px 12px;
                background: #FFFFFF;
                border-top: 1px solid #E2E8F0;
                display: flex;
                gap: 7px;
                align-items: center;
            }
            .vs-bot-input {
                flex: 1;
                border: 1px solid #CBD5E1;
                border-radius: 12px;
                padding: 9px 12px;
                font-size: 13px;
                outline: none;
                color: #0F172A;
            }
            .vs-bot-input:focus {
                border-color: #05B292;
                box-shadow: 0 0 0 3px rgba(5, 178, 146, 0.15);
            }
            .vs-bot-mic {
                width: 38px;
                height: 38px;
                border-radius: 12px;
                border: 1px solid #CBD5E1;
                background: #F8FAFC;
                color: #334155;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.15s ease;
                flex-shrink: 0;
            }
            .vs-bot-mic:hover { background: #E6F9F3; color: #047857; border-color: #05B292; }
            .vs-bot-mic.listening {
                background: #DC2626;
                color: #FFFFFF;
                border-color: #DC2626;
                animation: vsPulse 1.2s infinite;
            }
            .vs-bot-send {
                width: 38px;
                height: 38px;
                border-radius: 12px;
                border: none;
                background: #05B292;
                color: #FFFFFF;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: background 0.15s ease;
                flex-shrink: 0;
            }
            .vs-bot-send:hover { background: #047857; }
            .vs-lead-box {
                margin-top: 10px;
                padding: 10px;
                border-radius: 12px;
                background: #F8FAFC;
                border: 1px solid #CBD5E1;
                display: flex;
                flex-direction: column;
                gap: 7px;
            }
            .vs-lead-box input {
                width: 100%;
                padding: 7px 10px;
                font-size: 12px;
                border: 1px solid #CBD5E1;
                border-radius: 8px;
                outline: none;
            }
            .vs-lead-box button {
                padding: 8px;
                border-radius: 8px;
                border: none;
                background: #0F172A;
                color: #FFFFFF;
                font-size: 12px;
                font-weight: 700;
                cursor: pointer;
            }
            .vs-lead-box button:hover { background: #05B292; }
            @keyframes vsSlideUp {
                from { opacity: 0; transform: translateY(12px); }
                to { opacity: 1; transform: translateY(0); }
            }
            @keyframes vsPulse {
                0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
                70% { box-shadow: 0 0 0 8px rgba(16, 185, 129, 0); }
                100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
            }
        `;
        document.head.appendChild(style);
    }

    function buildUI() {
        const root = document.createElement("div");
        root.id = "vs-bot-root";

        root.innerHTML = `
            <div id="vs-bot-proactive" style="display:none;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                    <div style="font-size:12.5px; color:#0F172A; line-height:1.45;">
                        <strong style="color:#047857;">👋 ¡Hola! Soy Elena, asesora de VeriSuite.</strong><br>
                        ¿Quieres saber precios, módulos o ver cómo se adapta a tu clínica? Pregúntame por texto o voz.
                    </div>
                    <button id="vs-proactive-close" type="button" aria-label="Cerrar aviso" style="background:none;border:none;color:#94A3B8;cursor:pointer;font-size:14px;line-height:1;">&times;</button>
                </div>
            </div>

            <div id="vs-bot-window" role="dialog" aria-label="Asesor Comercial VeriSuite">
                <div class="vs-bot-header">
                    <div style="display:flex; align-items:center; gap:10px;">
                        <div class="vs-bot-avatar">
                            <i class="fa-solid fa-user-tie"></i>
                            <span class="vs-bot-pulse"></span>
                        </div>
                        <div>
                            <div style="font-weight:700; font-size:14px; line-height:1.2;">Elena &middot; Asesora VeriSuite</div>
                            <div style="font-size:11px; color:#6EE7B7;">En línea &bull; Texto y Voz</div>
                        </div>
                    </div>
                    <div style="display:flex; align-items:center; gap:6px;">
                        ${speechSupported ? `
                        <button id="vs-bot-voice-toggle" type="button" class="vs-hdr-btn" title="Activar/desactivar lectura automática por voz">
                            <i class="fa-solid fa-volume-xmark"></i> <span>Voz</span>
                        </button>` : ""}
                        <button id="vs-bot-reset" type="button" class="vs-hdr-btn" title="Reiniciar conversación">
                            <i class="fa-solid fa-rotate-right"></i>
                        </button>
                        <button id="vs-bot-close" type="button" class="vs-hdr-btn" title="Cerrar">
                            <i class="fa-solid fa-xmark" style="font-size:14px;"></i>
                        </button>
                    </div>
                </div>

                <div id="vs-bot-messages" class="vs-bot-messages"></div>

                <div id="vs-bot-chips" class="vs-chips-bar"></div>

                <form id="vs-bot-form" class="vs-bot-input-row">
                    <input id="vs-bot-input" class="vs-bot-input" type="text" placeholder="Escribe o usa el micrófono..." autocomplete="off" />
                    ${SpeechRec ? `
                    <button id="vs-bot-mic" type="button" class="vs-bot-mic" title="Hablar por micrófono">
                        <i class="fa-solid fa-microphone" style="font-size:14px;"></i>
                    </button>` : ""}
                    <button type="submit" class="vs-bot-send" aria-label="Enviar">
                        <i class="fa-solid fa-paper-plane" style="font-size:13px;"></i>
                    </button>
                </form>
            </div>

            <button id="vs-bot-trigger" type="button" aria-label="Abrir asesor comercial VeriSuite">
                <div class="vs-bot-avatar">
                    <i class="fa-solid fa-comments"></i>
                    <span class="vs-bot-pulse"></span>
                </div>
                <div style="text-align:left;">
                    <div style="font-size:13px; font-weight:700; line-height:1.15;">¿Dudas? Habla con Elena</div>
                    <div style="font-size:10.5px; color:#A7F3D0; line-height:1.2;">Asesora Comercial &bull; Texto y Voz</div>
                </div>
            </button>
        `;

        document.body.appendChild(root);

        const win = document.getElementById("vs-bot-window");
        const trigger = document.getElementById("vs-bot-trigger");
        const closeBtn = document.getElementById("vs-bot-close");
        const resetBtn = document.getElementById("vs-bot-reset");
        const voiceToggleBtn = document.getElementById("vs-bot-voice-toggle");
        const micBtn = document.getElementById("vs-bot-mic");
        const proactive = document.getElementById("vs-bot-proactive");
        const proactiveClose = document.getElementById("vs-proactive-close");
        const messagesEl = document.getElementById("vs-bot-messages");
        const chipsEl = document.getElementById("vs-bot-chips");
        const form = document.getElementById("vs-bot-form");
        const input = document.getElementById("vs-bot-input");

        function updateVoiceToggleUI() {
            if (!voiceToggleBtn) return;
            voiceToggleBtn.classList.toggle("active", voiceAutoEnabled);
            voiceToggleBtn.innerHTML = voiceAutoEnabled
                ? '<i class="fa-solid fa-volume-high"></i> <span>Voz ON</span>'
                : '<i class="fa-solid fa-volume-xmark"></i> <span>Voz</span>';
        }

        function appendBotMessage(payload, autoSpeakNow) {
            const msg = document.createElement("div");
            msg.className = "vs-msg vs-msg-bot";
            msg.innerHTML = formatMarkdownSimple(payload.answer);

            if (payload.ctas && payload.ctas.length) {
                const row = document.createElement("div");
                row.className = "vs-cta-row";
                payload.ctas.forEach((cta) => {
                    const a = document.createElement("a");
                    a.className = "vs-cta-btn";
                    a.href = cta.url;
                    if (!cta.sameTab) {
                        a.target = "_blank";
                        a.rel = "noopener";
                    } else {
                        a.addEventListener("click", () => toggleWindow(false));
                    }
                    a.innerHTML = `${cta.text} <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:10px;"></i>`;
                    row.appendChild(a);
                });
                msg.appendChild(row);
            }

            let speakBtn = null;
            if (speechSupported) {
                const controls = document.createElement("div");
                speakBtn = document.createElement("button");
                speakBtn.type = "button";
                speakBtn.className = "vs-speak-btn";
                speakBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i> Escuchar';
                speakBtn.addEventListener("click", () => speakText(payload.answer, speakBtn));
                controls.appendChild(speakBtn);
                msg.appendChild(controls);
            }

            if (payload.showLeadForm) {
                const box = document.createElement("div");
                box.className = "vs-lead-box";
                box.innerHTML = `
                    <div style="font-size:11.5px; font-weight:700; color:#0F172A;">📅 Solicitar demo guiada gratuita</div>
                    <input type="text" placeholder="Tu nombre y centro médico" class="vs-lead-name" required />
                    <input type="text" placeholder="Email o teléfono de contacto" class="vs-lead-contact" required />
                    <button type="button" class="vs-lead-submit">Solicitar que me contacten</button>
                `;
                const btn = box.querySelector(".vs-lead-submit");
                btn.addEventListener("click", () => {
                    const name = box.querySelector(".vs-lead-name").value.trim();
                    const contact = box.querySelector(".vs-lead-contact").value.trim();
                    if (!name || !contact) {
                        btn.textContent = "Rellena nombre y contacto por favor";
                        btn.style.background = "#DC2626";
                        return;
                    }
                    box.innerHTML = `<div style="font-size:12px; color:#047857; font-weight:600;"><i class="fa-solid fa-circle-check"></i> ¡Gracias, ${name}! Hemos registrado tu solicitud (${contact}). Mientras tanto puedes probar el simulador en 1 clic.</div>`;
                });
                msg.appendChild(box);
            }

            messagesEl.appendChild(msg);
            // Enfocar al PRINCIPIO de la respuesta para no tener que subir haciendo scroll
            requestAnimationFrame(() => {
                msg.scrollIntoView({ behavior: "smooth", block: "start" });
            });

            if (autoSpeakNow && speechSupported) {
                speakText(payload.answer, speakBtn);
            }
        }

        function appendUserMessage(text) {
            const msg = document.createElement("div");
            msg.className = "vs-msg vs-msg-user";
            msg.textContent = text;
            messagesEl.appendChild(msg);
            requestAnimationFrame(() => {
                msg.scrollIntoView({ behavior: "smooth", block: "nearest" });
            });
        }

        function handleQuery(text, fromVoice = false) {
            if (!text.trim()) return;
            stopSpeaking();
            appendUserMessage(text);
            const reply = findBestResponse(text);
            setTimeout(() => {
                appendBotMessage(reply, voiceAutoEnabled || fromVoice);
            }, 200);
        }

        function seedWelcome() {
            stopSpeaking();
            messagesEl.innerHTML = "";
            appendBotMessage({
                answer:
                    "👋 ¡Bienvenido a **VeriSuite**! Soy **Elena**, tu asesora comercial.\n\n" +
                    "Pregúntame cualquier duda por texto o micrófono sobre **planes y precios**, **agenda médica**, **receta oficial**, **consentimientos con firma**, **laboratorio LIS**, **longevidad** o **veterinaria**.",
                ctas: [
                    { text: "Probar Simulador 1-Clic", url: "demo-app.html?module=agenda&tenant=madrid" }
                ]
            }, false);
        }

        function toggleWindow(forceState) {
            const shouldOpen = typeof forceState === "boolean" ? forceState : !win.classList.contains("open");
            win.classList.toggle("open", shouldOpen);
            if (!shouldOpen) {
                stopSpeaking();
                if (recognition && isListening) recognition.stop();
            } else {
                proactive.style.display = "none";
                input.focus();
            }
        }

        if (voiceToggleBtn) {
            voiceToggleBtn.addEventListener("click", () => {
                voiceAutoEnabled = !voiceAutoEnabled;
                if (!voiceAutoEnabled) stopSpeaking();
                updateVoiceToggleUI();
            });
        }

        if (micBtn && SpeechRec) {
            recognition = new SpeechRec();
            recognition.lang = "es-ES";
            recognition.continuous = false;
            recognition.interimResults = false;
            recognition.maxAlternatives = 1;

            let handledSpeechTurn = false;

            recognition.onstart = () => {
                handledSpeechTurn = false;
                isListening = true;
                stopSpeaking();
                micBtn.classList.add("listening");
                input.placeholder = "Escuchando... habla ahora";
            };
            recognition.onend = () => {
                isListening = false;
                micBtn.classList.remove("listening");
                input.placeholder = "Escribe o usa el micrófono...";
            };
            recognition.onerror = () => {
                isListening = false;
                micBtn.classList.remove("listening");
                input.placeholder = "No se pudo oír. Inténtalo o escribe...";
            };
            recognition.onresult = (event) => {
                if (handledSpeechTurn) return;
                const resIndex = event.resultIndex ?? 0;
                const result = event.results?.[resIndex];
                if (!result || result.isFinal === false) return;

                const transcript = result[0]?.transcript?.trim();
                if (!transcript) return;

                handledSpeechTurn = true;
                try { recognition.stop(); } catch {}

                // Esperar un instante a que cierre el micro antes de responder y hablar
                setTimeout(() => {
                    handleQuery(transcript, true);
                }, 180);
            };

            micBtn.addEventListener("click", () => {
                if (isListening) {
                    try { recognition.stop(); } catch {}
                } else {
                    stopSpeaking();
                    try {
                        recognition.start();
                    } catch {
                        // Evita error si ya está iniciado
                    }
                }
            });
        }

        QUICK_TOPICS.forEach((topic) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "vs-chip";
            btn.textContent = topic.label;
            btn.addEventListener("click", () => handleQuery(topic.query, false));
            chipsEl.appendChild(btn);
        });

        trigger.addEventListener("click", () => toggleWindow());
        closeBtn.addEventListener("click", () => toggleWindow(false));
        resetBtn.addEventListener("click", seedWelcome);
        proactive.addEventListener("click", (e) => {
            if (e.target !== proactiveClose) toggleWindow(true);
        });
        proactiveClose.addEventListener("click", (e) => {
            e.stopPropagation();
            proactive.style.display = "none";
        });

        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const val = input.value.trim();
            if (!val) return;
            input.value = "";
            handleQuery(val, false);
        });

        seedWelcome();

        setTimeout(() => {
            if (!win.classList.contains("open")) {
                proactive.style.display = "block";
            }
        }, 2500);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => {
            injectStyles();
            buildUI();
        });
    } else {
        injectStyles();
        buildUI();
    }
})();
