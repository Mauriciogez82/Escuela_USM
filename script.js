// Función para obtener miniatura de YouTube
function miniaturaYT(url) {
    let videoId;

    if (url.includes("youtu.be/")) {
        // Para short URLs
        videoId = url.split("youtu.be/")[1].split("?")[0];
    } else if (url.includes("v=")) {
        // Para URLs largas normales
        videoId = url.split("v=")[1].split("&")[0];
    } else {
        videoId = "";
    }

    return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}



// Datos de los módulos
const modulos = [
    {
        nombre: "Módulo 1",
        enlaces: [
            "https://www.youtube.com/watch?v=1A3trFKR-7Y",
            "https://www.youtube.com/watch?v=AYDOuRYEDos",
            "https://www.youtube.com/watch?v=BW1Hjnw09JY",
            "https://www.youtube.com/watch?v=q_fFay7IBQU",
            "https://www.youtube.com/watch?v=g_QAzzr47kU",
            "https://www.youtube.com/watch?v=1kA-BUf-ykI",
            "https://www.youtube.com/watch?v=Iy30LsKElqs",
            "https://www.youtube.com/watch?v=lOMLR_Y5G6k",
            "https://www.youtube.com/watch?v=k6xh98Bx4H0",
            "https://www.youtube.com/watch?v=MtZu1Je7sow",
            "https://www.youtube.com/watch?v=BQXHvlbW2Ps",
            "https://www.youtube.com/watch?v=tG9dln-MPXI",
            "https://www.youtube.com/watch?v=4O2cc7HNWo8",
            "https://www.youtube.com/watch?v=YGJxCRskNhg"
        ]
    },
    {
        nombre: "Módulo 2",
        enlaces: [
           "https://youtu.be/xBPwhmb6zng?si=DHQIZge3suRiOPQ7",                    
            "https://youtu.be/mDl1sTpdugI?si=-Te-2ueTZ17RuLVN",
            "https://youtu.be/KW-AIvTLE8M?si=rwot79wkGjmo8f6H",
           "https://youtu.be/wuX7WYaXutw?si=AOFimSpSQo8z6ysL",
            "https://youtu.be/DzvP9V4NkNU?si=E7_q6bMOMkw2mSIW", 
           "https://youtu.be/eLUdU5HAjAI?si=sLxQ9HppRCNciAXA",
           "https://youtu.be/0OEgoaJ_tUI?si=LxGBuR9-EsxzdlTK",
            "https://youtu.be/1RsqukL3vF8?si=hQOMj4SMOA-T4dTx",
            "https://youtu.be/FGC0TYuwBd0?si=3LHe96LpIgGDrbkY",
            "https://youtu.be/DzvP9V4NkNU?si=E7_q6bMOMkw2mSIW", //duplicado
            "https://youtu.be/d_r8tbixLvQ?si=N-FpkH5Qn_mXk_F1",
            "https://youtu.be/5SyaDrT61-k?si=JqzsGYfNhY3gK215",
            "https://youtu.be/Df66TclYUJ4?si=MT54Vv8gPHhQCWev",
            "https://youtu.be/ZTt6Q3Y73Kk?si=bnfQA1zCHq-1MRbf",
            "https://youtu.be/uPJHjQJlXLc?si=55SOUFWO88BGKftm"
        ]
    },
    { nombre: "Módulo 3", enlaces: [
            // * La obediencia
            "https://youtu.be/q4gIW3Ly5ao?si=g8vGOmd8ktmRPLDe,",
            //* Cómo escuchar la Voz de Dios 
            "https://youtu.be/xF55cMYPywI?si=Q9yACQicGk1tLGoB",
            //* Las Fortalezas 
            "https://youtu.be/R0pa0DGCKhs?si=2Smb3GucMrMkgweB",
            //* El péndulo Hechicero 
            "https://youtu.be/Lp7PNF11Roo?si=zRBf6FI5YSl2aTif",
            //* Espíritus de Conspiración,
            "https://youtu.be/gWD8QlhM0c4?si=llxh8N9DHtAZNorg",
            //* Los calabozos celestiales
            "https://youtu.be/-1IDxYvM-bE?si=oy99YAMMQZxOfa0O",
            //* Como hacer una administracion estrategica
            "https://youtu.be/NpdI_w6Mrkk?si=THkocUeBYEUxEGfq",
            //* No omitir información
            "https://youtu.be/I4PiYRNiQoM?si=zkE6vRrzsC-XUfIy",
            //* Mentes enajenadas
            "https://youtu.be/TNx9qEhic4s?si=wWLmTcxkU0UansVK",
            // Sintomas de Brujeria
            "https://youtu.be/IZOzCwqRoVc?si=KEbhp_CPYf_OceH_",
            //* Carceles Infernales Parte 1
            "https://youtu.be/LRS_MH7uEro?si=zHRRhURpw9lN_ZtP",
            //* Carceles infernales Parte 2
            "https://youtu.be/ZWkH5VRdFoU?si=EEbQg6VhsSMmRYII",
            //* Atrapados en una fotografia
            "https://youtu.be/ZzdxzFoKb1I?si=6nqPeMGRB7Ib8JMD",
            //* Recuperando oportunidades 
            "https://youtu.be/dvYjBm9JpTE?si=wCSWloL2OBxHWHFd"
        ] },
    
    { nombre: "Módulo 4", enlaces: [] },
    { nombre: "Módulo 5", enlaces: [] },
    { nombre: "Módulo 6", enlaces: [] }
];

// Generar módulos dinámicamente
const contenedor = document.getElementById("modulosContainer");

modulos.forEach(mod => {
    const moduloDiv = document.createElement("div");
    moduloDiv.className = "modulo";

    const titulo = document.createElement("h2");
    titulo.textContent = mod.nombre;
    moduloDiv.appendChild(titulo);

    const carrusel = document.createElement("div");
    carrusel.className = "carrusel";

    mod.enlaces.forEach((url, i) => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta";
        tarjeta.innerHTML = `
            <img src="${miniaturaYT(url)}" alt="Clase ${i+1}">
            <p>Clase ${i+1}</p>
        `;
        tarjeta.onclick = () => window.open(url, "_blank");
        carrusel.appendChild(tarjeta);
    });

    moduloDiv.appendChild(carrusel);
    contenedor.appendChild(moduloDiv);
});
