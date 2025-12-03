// logout.js

// Protección de ruta y estado de usuario en páginas protegidas
if (typeof auth !== 'undefined') {
  auth.onAuthStateChanged((user) => {
    const userInfoElement = document.getElementById('user-info');
    if (!user) {
      console.log("No hay usuario autenticado. Redirigiendo a index.html");
      window.location.href = 'index.html';
    } else {
      if (userInfoElement) {
        userInfoElement.textContent = `Sesión: ${user.email}`;
      }
    }
  });
} else {
  console.warn("Firebase Auth no está disponible. Revisa el orden de scripts.");
}

// Botón de cerrar sesión opcional (si existe en la página)
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
  logoutBtn.addEventListener('click', async (e) => {
    e.preventDefault();
    try {
      await auth.signOut();
      // Limpieza opcional de LocalStorage si esta página maneja pedidos
      localStorage.removeItem('restaurantOrders_pending');
      localStorage.removeItem('restaurantOrders_completed');
      window.location.href = 'index.html';
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  });
}
