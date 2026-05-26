/* =========================
   STORAGE
========================= */

let folders =
  getData("folders");

/* FAVORITOS */

const favoriteExists =
  folders.some(
    folder =>
      folder.id === "favorites"
  );

/* PAPELERA */

const trashExists =
  folders.some(
    folder =>
      folder.id === "trash"
  );

if(!favoriteExists){

  folders.unshift({

    id:"favorites",

    name:"Favoritos"

  });

}

if(!trashExists){

  folders.push({

    id:"trash",

    name:"Papelera"

  });

}

saveData(
  "folders",
  folders
);

let songs =
  getData("songs");

let currentSong = null;

let currentFolder = null;

/* =========================
   ELEMENTOS
========================= */

const foldersDiv =
  document.getElementById(
    "folders"
  );

const songsDiv =
  document.getElementById(
    "songs"
  );

const editor =
  document.getElementById(
    "editor"
  );

const songTitle =
  document.getElementById(
    "songTitle"
  );

const newFolderBtn =
  document.getElementById(
    "newFolderBtn"
  );

const newSongBtn =
  document.getElementById(
    "newSongBtn"
  );

const themeBtn =
  document.getElementById(
    "themeBtn"
  );

const fontIncrease =
  document.getElementById(
    "fontIncrease"
  );

const fontDecrease =
  document.getElementById(
    "fontDecrease"
  );

const semiUp =
  document.getElementById(
    "semiUp"
  );

const semiDown =
  document.getElementById(
    "semiDown"
  );

const toneUp =
  document.getElementById(
    "toneUp"
  );

const toneDown =
  document.getElementById(
    "toneDown"
  );

const menuBtn =
  document.getElementById(
    "menuBtn"
  );

const sidebar =
  document.getElementById(
    "sidebar"
  );

const overlay =
  document.getElementById(
    "overlay"
  );

/* =========================
   MENU
========================= */

menuBtn.onclick = () => {

  sidebar.classList.toggle(
    "active"
  );

  overlay.classList.toggle(
    "active"
  );

};

overlay.onclick = () => {

  sidebar.classList.remove(
    "active"
  );

  overlay.classList.remove(
    "active"
  );

};

/* =========================
   THEME
========================= */

let theme =
  localStorage.getItem(
    "theme"
  ) || "light";

document.body.classList.add(
  theme
);

updateThemeButton();

themeBtn.onclick = () => {

  document.body.classList.toggle(
    "dark"
  );

  document.body.classList.toggle(
    "light"
  );

  theme =
    document.body.classList.contains(
      "dark"
    )
    ? "dark"
    : "light";

  localStorage.setItem(
    "theme",
    theme
  );

  updateThemeButton();

};

function updateThemeButton(){

  if(
    document.body.classList.contains(
      "dark"
    )
  ){

    themeBtn.textContent =
      "☀️ Tema";

  }else{

    themeBtn.textContent =
      "🌙 Tema";

  }

}

/* =========================
   FOLDERS
========================= */

function renderFolders(){

  foldersDiv.innerHTML = "";

  folders.forEach(folder => {

    const row =
      document.createElement(
        "div"
      );

    row.className =
      "folder-row";

    /* TITULO */

    const title =
      document.createElement(
        "div"
      );

    title.className =
      "folder-item";

    if(
      currentFolder === folder.id
    ){

      title.classList.add(
        "active-item"
      );

    }

    if(
      folder.id === "favorites"
      ||
      folder.id === "trash"
    ){

      title.textContent =
        folder.name;

    }else{

      title.textContent =
        "📁 " + folder.name;

    }

    title.onclick = () => {

      currentFolder =
        folder.id;

      currentSong = null;

      songTitle.value = "";

      editor.value = "";

      renderFolders();

      renderSongs();

    };

    row.appendChild(title);

    /* BORRAR */

    if(
      folder.id !== "favorites"
      &&
      folder.id !== "trash"
    ){

      const deleteBtn =
        document.createElement(
          "button"
        );

      deleteBtn.className =
        "delete-btn";

      deleteBtn.textContent =
        "🗑";

      deleteBtn.onclick = () => {

        songs =
          songs.filter(
            song =>
              song.folderId !==
              folder.id
          );

        folders =
          folders.filter(
            f =>
              f.id !== folder.id
          );

        saveData(
          "songs",
          songs
        );

        saveData(
          "folders",
          folders
        );

        currentSong = null;

        songTitle.value = "";

        editor.value = "";

        renderFolders();

        renderSongs();

      };

      row.appendChild(
        deleteBtn
      );

    }

    foldersDiv.appendChild(
      row
    );

  });

}

/* =========================
   CREAR CARPETA
========================= */

newFolderBtn.onclick =
  createFolder;

function createFolder(){

  const name =
    prompt(
      "Nombre de la carpeta"
    );

  if(!name) return;

  const folder = {

    id: Date.now(),

    name

  };

  folders.push(folder);

  saveData(
    "folders",
    folders
  );

  renderFolders();

}

/* =========================
   SONGS
========================= */

function renderSongs(){

  songsDiv.innerHTML = "";

  let filteredSongs = [];

  /* FAVORITOS */

  if(
    currentFolder ===
    "favorites"
  ){

    filteredSongs =
      songs.filter(
        song =>
          song.favorite
          &&
          !song.deleted
      );

  }

  /* PAPELERA */

  else if(
    currentFolder ===
    "trash"
  ){

    filteredSongs =
      songs.filter(
        song =>
          song.deleted
      );

  }

  /* NORMAL */

  else{

    filteredSongs =
      songs.filter(
        song =>

          song.folderId ===
          currentFolder

          &&

          !song.deleted
      );

  }

  filteredSongs.forEach(song => {

    const row =
      document.createElement(
        "div"
      );

    row.className =
      "song-row";

    /* TITULO */

    const title =
      document.createElement(
        "div"
      );

    title.className =
      "song-item";

    if(
      currentSong &&
      currentSong.id === song.id
    ){

      title.classList.add(
        "active-item"
      );

    }

    title.textContent =
      song.title ||
      "Sin título";

    title.onclick = () => {

      openSong(song.id);

      renderSongs();

      renderFolders();

      sidebar.classList.remove(
        "active"
      );

      overlay.classList.remove(
        "active"
      );

    };

    row.appendChild(title);

    /* FAVORITO */

    if(
      currentFolder !== "trash"
    ){

      const favoriteBtn =
        document.createElement(
          "button"
        );

      favoriteBtn.className =
        "favorite-btn";

      favoriteBtn.innerHTML =
        song.favorite
        ? "⭐"
        : "☆";

      favoriteBtn.onclick = () => {

        song.favorite =
          !song.favorite;

        saveData(
          "songs",
          songs
        );

        renderSongs();

      };

      row.appendChild(
        favoriteBtn
      );

    }

    /* RESTAURAR */

    if(
      currentFolder === "trash"
    ){

      const restoreBtn =
        document.createElement(
          "button"
        );

      restoreBtn.className =
        "restore-btn";

      restoreBtn.textContent =
        "↺";

      restoreBtn.onclick = () => {

        song.deleted = false;

        saveData(
          "songs",
          songs
        );

        renderSongs();

      };

      row.appendChild(
        restoreBtn
      );

    }

    /* BORRAR */

    const deleteBtn =
      document.createElement(
        "button"
      );

    deleteBtn.className =
      "delete-btn";

    deleteBtn.textContent =
      "🗑";

    deleteBtn.onclick = () => {

      if(
        currentFolder ===
        "trash"
      ){

        songs =
          songs.filter(
            s =>
              s.id !== song.id
          );

      }else{

        song.deleted = true;

      }

      saveData(
        "songs",
        songs
      );

      currentSong = null;

      songTitle.value = "";

      editor.value = "";

      renderSongs();

    };

    row.appendChild(
      deleteBtn
    );

    songsDiv.appendChild(
      row
    );

  });

}

/* =========================
   NUEVA CANCION
========================= */

newSongBtn.onclick = () => {

  const validFolders =
    folders.filter(
      folder =>

        folder.id !== "favorites"
        &&

        folder.id !== "trash"
    );

  if(
    validFolders.length === 0
  ){

    alert(
      "📁 Primero selecciona o crea una carpeta para comenzar"
    );

    createFolder();

    return;

  }

  if(
    !currentFolder
    ||

    currentFolder ===
    "favorites"

    ||

    currentFolder ===
    "trash"
  ){

    alert(
      "📁 Primero selecciona o crea una carpeta para comenzar"
    );

    return;

  }

  const newSong = {

    id: Date.now(),

    folderId:
      currentFolder,

    title: "",

    content: "",

    fontSize: 20,

    favorite:false,

    deleted:false

  };

  songs.push(newSong);

  saveData(
    "songs",
    songs
  );

  openSong(
    newSong.id
  );

  renderFolders();

  renderSongs();

  sidebar.classList.remove(
    "active"
  );

  overlay.classList.remove(
    "active"
  );

};

/* =========================
   OPEN SONG
========================= */

function openSong(id){

  currentSong =
    songs.find(
      song =>
        song.id === id
    );

  if(!currentSong)
    return;

  currentFolder =
    currentSong.folderId;

  editor.removeAttribute(
    "readonly"
  );

  songTitle.value =
    currentSong.title;

  editor.value =
    currentSong.content;

  editor.style.fontSize =
    currentSong.fontSize
    + "px";

  renderFolders();

  renderSongs();

}

/* =========================
   AUTOSAVE
========================= */

function saveCurrentSong(){

  if(!currentSong)
    return;

  currentSong.title =
    songTitle.value;

  currentSong.content =
    editor.value;

  currentSong.fontSize =
    parseInt(
      editor.style.fontSize
    ) || 20;

  saveData(
    "songs",
    songs
  );

  renderSongs();

}

editor.addEventListener(
  "input",
  saveCurrentSong
);

songTitle.addEventListener(
  "input",
  saveCurrentSong
);

/* =========================
   FONT SIZE
========================= */

fontIncrease.onclick = () => {

  let size =
    parseInt(
      editor.style.fontSize
    ) || 20;

  size += 2;

  editor.style.fontSize =
    size + "px";

  saveCurrentSong();

};

fontDecrease.onclick = () => {

  let size =
    parseInt(
      editor.style.fontSize
    ) || 20;

  size -= 2;

  editor.style.fontSize =
    size + "px";

  saveCurrentSong();

};

/* =========================
   TRANSPOSICION
========================= */

const notes = [

  "C","C#","D",
  "D#","E","F",
  "F#","G","G#",
  "A","A#","B"

];

function transposeChord(
  chord,
  steps
){

  const regex =
    /^([A-G]#?)(.*)$/;

  const match =
    chord.match(regex);

  if(!match)
    return chord;

  const root =
    match[1];

  const suffix =
    match[2];

  let index =
    notes.indexOf(root);

  if(index === -1)
    return chord;

  index += steps;

  while(index < 0){

    index += notes.length;

  }

  index =
    index % notes.length;

  return (
    notes[index]
    + suffix
  );

}

function transposeText(
  steps
){

  if(!currentSong)
    return;

  const words =
    editor.value.split(
      /(\s+)/
    );

  editor.value =
    words.map(word =>

      transposeChord(
        word,
        steps
      )

    ).join("");

  saveCurrentSong();

}

semiUp.onclick = () =>
  transposeText(1);

semiDown.onclick = () =>
  transposeText(-1);

toneUp.onclick = () =>
  transposeText(2);

toneDown.onclick = () =>
  transposeText(-2);

/* =========================
   EVITAR DOBLE TAP ZOOM
========================= */

document.addEventListener(
  "dblclick",
  function(event){

    event.preventDefault();

  },
  { passive:false }
);

/* =========================
   PANTALLA INICIAL
========================= */

currentFolder = null;

currentSong = null;

songTitle.value = "";

editor.value =

`Music Notebook 🎵

Bienvenido
Es hora de crear tus versiones..

Despliega el panel en ☰
para comenzar.

`;

editor.setAttribute(
  "readonly",
  true
);

renderFolders();

renderSongs();