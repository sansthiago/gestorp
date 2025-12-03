// app.js

// 1. Obtener referencias a los elementos del DOM
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const messageElement = document.getElementById('message');

// 👁️ Referencia al icono de ojo para mostrar/ocultar contraseña
const togglePassword = document.getElementById('togglePassword');

// ------------------------------------------------------------------
// Lógica para Redirección si la Sesión ya está Activa
// ------------------------------------------------------------------

/**
 * Verifica si ya hay una sesión activa de Firebase.
 * Si la hay, redirige inmediatamente para que el usuario no vea la página de login.
 * ESTA ES LA LÍNEA QUE CAUSABA TU REDIRECCIÓN INMEDIATA.
 * * NOTA IMPORTANTE: Si un usuario ya está logueado, esta función lo redirige
 * automáticamente. Si deseas ver el formulario, debes cerrar sesión primero 
 * (desde bienvenida.html) o comentar la llamada a esta función al final.
 */
function checkLoginStatus() {
    // Usamos onAuthStateChanged para verificar el estado de autenticación de Firebase
    auth.onAuthStateChanged((user) => {
        if (user) {
            // Si hay un usuario logeado, redirigir automáticamente a la página de bienvenida
            console.log(`Usuario ya logeado: ${user.email}. Redirigiendo a bienvenida.html`);
            window.location.href = 'bienvenida.html';
        }
        // Si no hay usuario, la función simplemente termina y muestra el formulario de login.
    });
}

// ------------------------------------------------------------------
// Lógica de UI (Mostrar/Ocultar Contraseña)
// ------------------------------------------------------------------

if (togglePassword) {
    togglePassword.addEventListener('click', function (e) {
        // Alternar el tipo del input: 'password' <-> 'text'
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);

        // Alternar el icono de ojo (cerrado/abierto)
        this.classList.toggle('fa-eye');
        this.classList.toggle('fa-eye-slash');
    });
}


// ------------------------------------------------------------------
// Lógica de Mensajes
// ------------------------------------------------------------------

const showMessage = (text, isError = false) => {
    messageElement.textContent = text;
    // Cambiar el color para diferenciar errores de mensajes normales
    messageElement.style.color = isError ? 'red' : 'green'; 
};


// ------------------------------------------------------------------
// Lógica de Autenticación de Firebase
// ------------------------------------------------------------------

// Manejar el Registro de Nuevo Usuario
signupBtn.addEventListener('click', async (e) => {
    e.preventDefault(); 
    const email = emailInput.value;
    const password = passwordInput.value;

    if (!email || !password) {
        showMessage("Por favor, introduce un correo y una contraseña.", true);
        return;
    }

    try {
        const userCredential = await auth.createUserWithEmailAndPassword(email, password);
        
        showMessage(`¡Registro exitoso! Usuario: ${userCredential.user.email}. Ya puedes iniciar sesión.`, false);
        emailInput.value = ''; 
        passwordInput.value = '';

    } catch (error) {
        showMessage(`Error de registro: ${error.message}`, true);
        console.error("Error de registro:", error);
    }
});


// Manejar el Inicio de Sesión
loginBtn.addEventListener('click', async (e) => {
    e.preventDefault(); 
    const email = emailInput.value;
    const password = passwordInput.value;

    if (!email || !password) {
        showMessage("Por favor, introduce un correo y una contraseña.", true);
        return;
    }

    try {
        await auth.signInWithEmailAndPassword(email, password);
        
        // *** ÉXITO: Redirección a la página de bienvenida ***
        window.location.href = 'bienvenida.html'; 

    } catch (error) {
        showMessage(`Error de inicio de sesión: ${error.message}`, true);
        console.error("Error de inicio de sesión:", error);
    }
});

// ------------------------------------------------------------------
// Inicio de la Verificación de Sesión
// ------------------------------------------------------------------

/*
// Llama a la función al cargar la página para comprobar la sesión.
// ESTA ES LA LÍNEA QUE CAUSA LA REDIRECCIÓN AUTOMÁTICA.
checkLoginStatus();
*/