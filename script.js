const allQuestions = [
    { q: "¿Quién construyó el arca?", options: ["Moisés", "Noé", "Abraham", "Isaac"], correct: 1 },
    { q: "¿Cuántos discípulos tenía Jesús?", options: ["10", "12", "7", "14"], correct: 1 },
    { q: "¿Quién fue tragado por un gran pez?", options: ["Jonás", "Pedro", "Daniel", "Elías"], correct: 0 },
    { q: "¿Cuál es el primer libro de la Biblia?", options: ["Éxodo", "Salmos", "Génesis", "Mateo"], correct: 2 },
    { q: "¿Quién mató a Goliat?", options: ["Saúl", "Salomón", "Sansón", "David"], correct: 3 },
    { q: "¿Cómo se llamaba la esposa de Adán?", options: ["Sara", "Eva", "Raquel", "María"], correct: 1 },
    { q: "¿Quién recibió los 10 Mandamientos?", options: ["Aarón", "Josué", "Moisés", "Gedeón"], correct: 2 },
    { q: "¿Cuál es el libro más largo de la Biblia?", options: ["Isaías", "Salmos", "Génesis", "Apocalipsis"], correct: 1 },
    { q: "¿Quién fue el hombre más sabio?", options: ["David", "Job", "Salomón", "Daniel"], correct: 2 },
    { q: "¿En qué río fue bautizado Jesús?", options: ["Nilo", "Éufrates", "Jordán", "Tigris"], correct: 2 },
    { q: "¿Quién traicionó a Jesús?", options: ["Pedro", "Juan", "Tomás", "Judas Iscariote"], correct: 3 },
    { q: "¿Cuántos días y noches llovió en el diluvio?", options: ["7", "40", "12", "100"], correct: 1 },
    { q: "¿Quién fue el primer rey de Israel?", options: ["David", "Salomón", "Saúl", "Samuel"], correct: 2 },
    { q: "¿Qué mar dividió Moisés?", options: ["Mar Muerto", "Mar Rojo", "Mar Mediterráneo", "Mar de Galilea"], correct: 1 },
    { q: "¿Quién fue el padre de Isaac?", options: ["Jacob", "Abraham", "Lot", "Noé"], correct: 1 },
    { q: "¿Cuál es el último libro del Nuevo Testamento?", options: ["Judas", "Hebreos", "Apocalipsis", "Hechos"], correct: 2 },
    { q: "¿Quién interpretó los sueños del Faraón?", options: ["Benjamín", "José", "Efraín", "Judá"], correct: 1 },
    { q: "¿Cómo se llamaba el lugar donde nació Jesús?", options: ["Nazaret", "Jerusalén", "Belén", "Egipto"], correct: 2 },
    { q: "¿Quién era el hermano de Moisés?", options: ["Aarón", "Caleb", "Jetro", "Esaú"], correct: 0 },
    { q: "¿Quién fue lanzado al foso de los leones?", options: ["Sadrac", "Ezequiel", "Daniel", "Misael"], correct: 2 },
    { q: "¿Qué instrumento tocaba David?", options: ["Flauta", "Trompeta", "Arpa", "Pandereta"], correct: 2 },
    { q: "¿Quién escribió la mayoría de las epístolas?", options: ["Pedro", "Pablo", "Santiago", "Juan"], correct: 1 },
    { q: "¿Cómo se llama el monte de la crucifixión?", options: ["Sinaí", "Carmelo", "Gólgota", "Olivos"], correct: 2 },
    { q: "¿A quién resucitó Jesús tras 4 días?", options: ["Lázaro", "Esteban", "Bartimeo", "Zaqueo"], correct: 0 },
    { q: "¿Cuántas plagas cayeron sobre Egipto?", options: ["7", "12", "10", "3"], correct: 2 },
    { q: "¿Quién perdió su fuerza al cortarse el pelo?", options: ["Gedeón", "Sansón", "Absalón", "Saúl"], correct: 1 },
    { q: "¿Cuál era la profesión de Pedro?", options: ["Carpintero", "Recaudador", "Pescador", "Médico"], correct: 2 },
    { q: "¿Quién fue la madre de Juan el Bautista?", options: ["Isabel", "Ana", "María", "Marta"], correct: 0 },
    { q: "¿Qué ciudad cayó al sonar trompetas?", options: ["Nínive", "Jericó", "Sodoma", "Tiro"], correct: 1 },
    { q: "¿Quién negó a Jesús tres veces?", options: ["Andrés", "Tomás", "Pedro", "Felipe"], correct: 2 },
    { q: "¿En qué idioma se escribió el N.T.?", options: ["Latín", "Hebreo", "Griego", "Arameo"], correct: 2 },
    { q: "¿Quién fue el sucesor de Moisés?", options: ["Caleb", "Josué", "Eleazar", "Aarón"], correct: 1 },
    { q: "¿Cómo se llamaba la esposa de Abraham?", options: ["Agar", "Rebeca", "Sara", "Lea"], correct: 2 },
    { q: "¿Quién vio una zarza ardiendo?", options: ["Elías", "Moisés", "Ezequiel", "Jacob"], correct: 1 },
    { q: "¿Quién fue el hombre que vivió más años?", options: ["Matusalén", "Adán", "Noé", "Enoc"], correct: 0 },
    { q: "¿Qué regalo trajeron los magos además de Oro e Incienso?", options: ["Plata", "Mirra", "Joyas", "Seda"], correct: 1 },
    { q: "¿Quién se convirtió en estatua de sal?", options: ["Mujer de Lot", "Mujer de Job", "Jezabel", "Dalila"], correct: 0 },
    { q: "¿Dónde vivían Adán y Eva?", options: ["Edén", "Paraíso", "Sinaí", "Egipto"], correct: 0 },
    { q: "¿Quién subió al cielo en carro de fuego?", options: ["Eliseo", "Enoc", "Elías", "Isaías"], correct: 2 },
    { q: "¿Quién escribió Apocalipsis?", options: ["Pablo", "Juan", "Pedro", "Mateo"], correct: 1 },
    { q: "¿Qué torre construyeron para llegar al cielo?", options: ["Templo", "Babel", "Egipto", "Sinaí"], correct: 1 },
    { q: "¿Quién fue el primer mártir cristiano?", options: ["Santiago", "Esteban", "Pedro", "Andrés"], correct: 1 },
    { q: "¿Cuál es el capítulo más corto?", options: ["Salmo 117", "Salmo 23", "Juan 11", "Salmo 1"], correct: 0 },
    { q: "¿Quién fue el primer hijo de Adán y Eva?", options: ["Abel", "Set", "Caín", "Enoc"], correct: 2 },
    { q: "¿Cómo se llamaba el padre de Noé?", options: ["Matusalén", "Lamec", "Enoc", "Set"], correct: 1 },
    { q: "¿Qué ave envió Noé primero fuera del arca?", options: ["Paloma", "Águila", "Cuervo", "Halcón"], correct: 2 },
    { q: "¿Cuántos hijos tuvo Jacob?", options: ["10", "12", "7", "3"], correct: 1 },
    { q: "¿Quién fue vendido por sus hermanos?", options: ["Benjamín", "Rubén", "José", "Judá"], correct: 2 },
    { q: "¿Qué pidió Salomón a Dios?", options: ["Riquezas", "Larga vida", "Sabiduría", "Victoria"], correct: 2 },
    { q: "¿Quién fue la mujer de Isaac?", options: ["Lea", "Raquel", "Rebeca", "Sara"], correct: 2 },
    { q: "¿A quién llamó Jesús 'Hijo del Trueno'?", options: ["Pedro", "Andrés y Felipe", "Jacobo y Juan", "Tomás"], correct: 2 },
    { q: "¿Quién era el rey de Babilonia?", options: ["Ciro", "Nabucodonosor", "Darío", "Herodes"], correct: 1 },
    { q: "¿Qué animal habló a Balaam?", options: ["Perro", "Serpiente", "Asna", "León"], correct: 2 },
    { q: "¿Cuántos panes usó Jesús para alimentar a los 5000?", options: ["2", "5", "7", "12"], correct: 1 },
    { q: "¿Quién era el recaudador de impuestos bajito?", options: ["Zaqueo", "Mateo", "Lucas", "Bartimeo"], correct: 0 },
    { q: "¿En qué isla estuvo preso Juan?", options: ["Creta", "Chipre", "Patmos", "Malta"], correct: 2 },
    { q: "¿Quién fue la reina que salvó a los judíos?", options: ["Rut", "Ester", "Jezabel", "Vasti"], correct: 1 },
    { q: "¿Qué significa Emanuel?", options: ["Dios es amor", "Dios con nosotros", "Salvador", "Rey"], correct: 1 },
    { q: "¿Quién fue el compañero de Pablo en viajes?", options: ["Bernabé", "Pedro", "Juan", "Herodes"], correct: 0 },
    { q: "¿Cuál es la raíz de todos los males según Pablo?", options: ["El orgullo", "La mentira", "El amor al dinero", "El odio"], correct: 2 },
    { q: "¿Quién reconstruyó los muros de Jerusalén?", options: ["Esdras", "Nehemías", "Zorobabel", "Josué"], correct: 1 },
    { q: "¿Cómo se llamaba el suegro de Moisés?", options: ["Jetro", "Aarón", "Labán", "Caleb"], correct: 0 },
    { q: "¿A qué ciudad huía Jonás?", options: ["Nínive", "Tarsis", "Jericó", "Damasco"], correct: 1 },
    { q: "¿Quién fue la bisabuela del Rey David?", options: ["Ester", "Rut", "Noemí", "Rahab"], correct: 1 },
    { q: "¿Qué apóstol era médico?", options: ["Mateo", "Lucas", "Juan", "Marcos"], correct: 1 },
    { q: "¿Cuál fue el primer milagro de Jesús?", options: ["Sanar ciego", "Vino en Caná", "Caminar agua", "Pesca"], correct: 1 },
    { q: "¿Quién fue el profeta que retó a los profetas de Baal?", options: ["Eliseo", "Jeremías", "Elías", "Isaías"], correct: 2 },
    { q: "¿Cómo murió Juan el Bautista?", options: ["Crucificado", "Decapitado", "Lapidado", "Vejez"], correct: 1 },
    { q: "¿Quién era el sumo sacerdote cuando Jesús murió?", options: ["Caifás", "Anás", "Herodes", "Pilato"], correct: 0 },
    { q: "¿Cuántos años vagó Israel en el desierto?", options: ["7", "12", "40", "100"], correct: 2 },
    { q: "¿Qué mar caminó Jesús?", options: ["Rojo", "Muerto", "Galilea", "Mediterráneo"], correct: 2 },
    { q: "¿Quién escribió el libro de Hechos?", options: ["Pablo", "Pedro", "Lucas", "Esteban"], correct: 2 },
    { q: "¿Quién fue el 'precursor' de Jesús?", options: ["Juan Bautista", "Elías", "Malaquías", "José"], correct: 0 },
    { q: "¿Cómo se llamaba la madre de Samuel?", options: ["Ana", "Penina", "Isabel", "Marta"], correct: 0 },
    { q: "¿Qué tribu de Israel servía en el templo?", options: ["Judá", "Benjamín", "Leví", "Dan"], correct: 2 },
    { q: "¿Quién dudó de la resurrección?", options: ["Pedro", "Tomás", "Juan", "Felipe"], correct: 1 },
    { q: "¿Qué ciudad vio la conversión de Pablo?", options: ["Jerusalén", "Roma", "Damasco", "Tarso"], correct: 2 },
    { q: "¿Quién era el esposo de María?", options: ["Zacarías", "José", "Jacob", "Lázaro"], correct: 1 },
    { q: "¿Cómo se llama el último libro del A.T.?", options: ["Malaquías", "Apocalipsis", "Salmos", "Génesis"], correct: 0 },
    { q: "¿Quién sanó a Pablo de su ceguera?", options: ["Pedro", "Ananías", "Bernabé", "Silas"], correct: 1 },
    { q: "¿Cuál era el nombre de la madre de Jesús?", options: ["María", "Marta", "Magdalena", "Sara"], correct: 0 },
    { q: "¿Quién fue el sucesor de Elías?", options: ["Eliseo", "Isaías", "Ezequiel", "Josué"], correct: 0 },
    { q: "¿Cuántas veces perdonar según Jesús?", options: ["7", "70", "70 veces 7", "Siempre"], correct: 2 },
    { q: "¿Quién mató a mil hombres con quijada de asno?", options: ["David", "Sansón", "Gedeón", "Saúl"], correct: 1 },
    { q: "¿Qué apóstol era cobrador de impuestos?", options: ["Pedro", "Andrés", "Mateo", "Juan"], correct: 2 },
    { q: "¿Quién fue puesto en una canasta en el Nilo?", options: ["José", "Moisés", "Isaac", "Samuel"], correct: 1 },
    { q: "¿Cómo se llamaba el monte donde Dios dio la ley?", options: ["Sinaí", "Horeb", "Ambos", "Carmelo"], correct: 2 },
    { q: "¿Quién era la hermana de Moisés?", options: ["María (Miriam)", "Débora", "Rut", "Ana"], correct: 0 },
    { q: "¿Qué rey mandó matar a los niños en Belén?", options: ["Herodes", "Pilato", "Agripa", "César"], correct: 0 },
    { q: "¿Quién fue arrojado al horno de fuego?", options: ["Daniel", "Sadrac y amigos", "Ezequiel", "Elías"], correct: 1 },
    { q: "¿Qué significa Gólgota?", options: ["Lugar Santo", "Lugar Calavera", "Monte Alto", "Huerto"], correct: 1 },
    { q: "¿Quién ungió a Saúl como rey?", options: ["Samuel", "Natán", "Elías", "Moisés"], correct: 0 },
    { q: "¿Cuántos años tenía Abraham al nacer Isaac?", options: ["75", "90", "100", "120"], correct: 2 },
    { q: "¿Quién escribió Eclesiastés?", options: ["David", "Salomón", "Moisés", "Isaías"], correct: 1 },
    { q: "¿Qué mar cruzó Josué con el pueblo?", options: ["Rojo", "Jordán (río)", "Muerto", "Galilea"], correct: 1 },
    { q: "¿Cómo se llamaba el padre de David?", options: ["Isaí", "Saúl", "Salomón", "Booz"], correct: 0 },
    { q: "¿Qué madera usó Noé para el arca?", options: ["Cedro", "Pino", "Gofer", "Roble"], correct: 2 },
    { q: "¿Quién fue el profeta de las lamentaciones?", options: ["Ezequiel", "Isaías", "Jeremías", "Daniel"], correct: 2 },
    { q: "¿Quién era el compañero de Silas en cárcel?", options: ["Pedro", "Pablo", "Juan", "Lucas"], correct: 1 },
    { q: "¿Cuál es el 'Gran Mandamiento'?", options: ["No matar", "Honrar padres", "Amar a Dios", "Dar diezmo"], correct: 2 }
];

let gameQuestions = [];
let currentQuestionIndex = 0;
let highScore = localStorage.getItem("biblia_high_score") || 0;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function startGame() {
    // Mezclamos las 100 preguntas para que el orden sea siempre distinto
    gameQuestions = shuffle([...allQuestions]);
    currentQuestionIndex = 0;
    
    updateScoreUI();
    resetComodin();
    loadQuestion();
}

function updateScoreUI() {
    document.getElementById("current-score").innerText = currentQuestionIndex;
    document.getElementById("high-score").innerText = highScore;
}

function loadQuestion() {
    const q = gameQuestions[currentQuestionIndex];
    document.getElementById("status").innerText = `Pregunta ${currentQuestionIndex + 1} de ${gameQuestions.length}`;
    document.getElementById("question-text").innerText = q.q;
    
    const botones = document.querySelectorAll(".option-btn");
    botones.forEach((btn, i) => {
        btn.innerText = `${String.fromCharCode(65 + i)}: ${q.options[i]}`;
        btn.style.visibility = "visible";
        btn.blur(); // Quita el foco visual del navegador
    });
}

function checkAnswer(index) {
    if (index === gameQuestions[currentQuestionIndex].correct) {
        currentQuestionIndex++;
        
        // Actualizar Récord Máximo
        if (currentQuestionIndex > highScore) {
            highScore = currentQuestionIndex;
            localStorage.setItem("biblia_high_score", highScore);
        }
        updateScoreUI();

        if (currentQuestionIndex < gameQuestions.length) {
            // Continúa a la siguiente pregunta automáticamente para mayor fluidez
            loadQuestion();
        } else {
            // MENSAJE DE VICTORIA FINAL
            alert("¡GLORIA Y VICTORIA TOTAL!\n\n" +
                  "¡Has respondido las 100 preguntas correctamente! 🏆\n\n" +
                  "Tu perseverancia y conocimiento son admirables. Como dice la Escritura: " +
                  "'He peleado la buena batalla, he acabado la carrera, he guardado la fe'.\n\n" +
                  "¡Eres oficialmente un Maestro de la Biblia!");
            startGame();
        }
    } else {
        // MENSAJE DE PERSEVERANCIA AL FALLAR
        alert("¡INCORRECTO! No te rindas, la perseverancia es clave para el éxito. El juego se reiniciará para que lo intentes de nuevo con un nuevo orden.");
        startGame();
    }
}

function use5050() {
    const correctIdx = gameQuestions[currentQuestionIndex].correct;
    let removed = 0;
    let indices = [0, 1, 2, 3];
    shuffle(indices);

    const botones = document.querySelectorAll(".option-btn");
    for (let idx of indices) {
        if (idx !== correctIdx && removed < 2) {
            botones[idx].style.visibility = "hidden";
            removed++;
        }
    }
    const btn50 = document.getElementById("btn-50");
    btn50.disabled = true;
    btn50.style.opacity = "0.5";
}

function resetHighScore() {
    if(confirm("¿Seguro que quieres borrar tu récord máximo y empezar de cero?")) {
        highScore = 0;
        localStorage.setItem("biblia_high_score", 0);
        updateScoreUI();
    }
}

function resetComodin() {
    const btn50 = document.getElementById("btn-50");
    btn50.disabled = false;
    btn50.style.opacity = "1";
}

// Iniciar juego al cargar la ventana
window.onload = startGame;
