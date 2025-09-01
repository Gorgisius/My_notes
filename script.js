document.addEventListener("DOMContentLoaded", () => {
    //Elementos
    const notesContainer = document.getElementById("notes-container");
    const overlay = document.getElementById("overlay");
    const newNoteTitle = document.getElementById("note-title");
    const newNoteBody = document.getElementById("note-content");
    const searchBar = document.getElementById("search-note");

    //Botones
    const newNote = document.getElementById("new-note");
    const editNote = document.getElementById("edit-note");
    const closeNote = document.getElementById("close-note");
    const finishNote = document.getElementById("finish-note");

    //Extras
    let currentNote = null;

    
    // Inicializamos Packery
    const pckry = new Packery(notesContainer, {
        itemSelector: '.note',
        gutter: 10,
    });
    
    // Función para guardar las notas en localStorage
    function saveData() {
        localStorage.setItem("notesData", notesContainer.innerHTML);
    }
    
    // Mostrar las notas guardadas
    function showTask() {
        const notesData = localStorage.getItem("notesData");
        if (!notesData) return;
        
        notesContainer.innerHTML = notesData;
        
        // Reagregar notas al layout de Packery
        const notes = notesContainer.querySelectorAll(".note");
        notes.forEach(note => {
            pckry.appended(note);
        });
        
        pckry.layout();
    }
    
    // Delegación de eventos para eliminar y editar notas
    notesContainer.addEventListener("click", (e) => {
        if (e.target.classList.contains("delete")) {
            const note = e.target.closest(".note");
            if (note) {
                pckry.remove(note);
                pckry.layout();
                note.remove(); // eliminar del DOM
                saveData();
            }
        } else if (e.target.classList.contains("edit")) {
            currentNote = e.target.closest(".note");
            const note = e.target.closest(".note");
            overlay.style.display = "block";
            editNote.style.display = "block";
            newNoteTitle.value = note.querySelector('.title').innerText;
            newNoteBody.value = note.querySelector('.content').innerText;
        }
    });
    
    // Abrir el editor
    newNote.addEventListener("click", function () {
        overlay.style.display = "block";
        editNote.style.display = "block";
    });
    
    // Cerrar el editor
    closeNote.addEventListener("click", function () {
        overlay.style.display = "none";
        editNote.style.display = "none";
        newNoteTitle.value = "";
        newNoteBody.value = "";
    });
    
    // Crear una nueva nota
    finishNote.addEventListener("click", function () {
        const noteTitle = newNoteTitle.value.trim();
        const noteBody = newNoteBody.value.trim();
        
        // Evitar crear notas vacías
        if (noteTitle === "" && noteBody === "") {
            overlay.style.display = "none";
            editNote.style.display = "none";
            return;
        }
        
        // Si estamos editando una nota existente, reemplazar su contenido
        if (currentNote) {
            currentNote.querySelector('.title').innerText = noteTitle;
            currentNote.querySelector('.content').innerText = noteBody;
            currentNote = null;
            overlay.style.display = "none";
            editNote.style.display = "none";
            newNoteTitle.value = "";
            newNoteBody.value = "";
            saveData();
            pckry.layout();
            return;
        }
        
        // Crear la nota
        const note = document.createElement("div");
        note.classList.add("note");
        note.innerHTML = `
        <h2 class="title">${noteTitle}</h2><br>
        <div class="note-content">
        <p class="content">${noteBody}</p><br>
        <button class="delete">Delete</button>
        <button class="edit">Edit</button>
        </div>
        `;
        
        
        notesContainer.appendChild(note);
        pckry.appended(note);
        pckry.layout();
        saveData();
        
        overlay.style.display = "none";
        editNote.style.display = "none";
        newNoteTitle.value = "";
        newNoteBody.value = "";
    });
    
    // Finalmente, cargar notas guardadas
    showTask();
    // Barra de busqueda
    searchBar.addEventListener("input", (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const notes = notesContainer.querySelectorAll(".note");
        notes.forEach(note => {
            const title = note.querySelector('.title').innerText.toLowerCase();
            const content = note.querySelector('.content').innerText.toLowerCase();
            if (title.includes(searchTerm) || content.includes(searchTerm)) {
                note.style.display = "block";
            } else {
                note.style.display = "none";
            }
        });
        pckry.layout();
    });
    
});
