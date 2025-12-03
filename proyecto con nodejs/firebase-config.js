// firebase-config.js

// 1. Configuración de tu proyecto (con las nuevas credenciales)
const firebaseConfig = {
    apiKey: "AIzaSyDJkh8NgZqlTJ_hcN3__46sdz4NvQEPCmI",
    authDomain: "tiendatruckservi.firebaseapp.com",
    projectId: "tiendatruckservi",
    storageBucket: "tiendatruckservi.firebasestorage.app",
    messagingSenderId: "819875295913",
    appId: "1:819875295913:web:6b995beb672a93be90efb8",
    measurementId: "G-3Q2HRFX3KZ"
};

// 2. Inicializa Firebase (requiere que el SDK de App se haya cargado en index.html)
const app = firebase.initializeApp(firebaseConfig);

// 3. Define la variable global 'auth' (¡CLAVE! Lo usa app.js y logout.js)
const auth = app.auth();