// Sistema de autenticación
class AuthSystem {
    constructor() {
        this.users = JSON.parse(localStorage.getItem('linguaWorldUsers')) || [];
        this.currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
        this.init();
    }

    init() {
        this.bindEvents();
        this.updateUI();
    }

    bindEvents() {
        // Elementos del DOM
        const loginBtn = document.getElementById('login-btn');
        const registerBtn = document.getElementById('register-btn');
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');
        const closeForms = document.querySelectorAll('.close-form');
        const switchToRegister = document.getElementById('switch-to-register');
        const switchToLogin = document.getElementById('switch-to-login');

        // Mostrar formularios
        loginBtn.addEventListener('click', () => this.showLoginForm());
        registerBtn.addEventListener('click', () => this.showRegisterForm());

        // Cerrar formularios
        closeForms.forEach(button => {
            button.addEventListener('click', () => this.hideForms());
        });

        // Cambiar entre formularios
        switchToRegister.addEventListener('click', () => {
            this.hideForms();
            this.showRegisterForm();
        });

        switchToLogin.addEventListener('click', () => {
            this.hideForms();
            this.showLoginForm();
        });

        // Manejar envío de formularios
        document.getElementById('login-form-content').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        document.getElementById('register-form-content').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRegister();
        });

        // Cerrar formularios al hacer clic fuera
        window.addEventListener('click', (e) => {
            if (e.target === loginForm) this.hideForms();
            if (e.target === registerForm) this.hideForms();
        });
    }

    showLoginForm() {
        document.getElementById('login-form').style.display = 'flex';
    }

    showRegisterForm() {
        document.getElementById('register-form').style.display = 'flex';
    }

    hideForms() {
        document.getElementById('login-form').style.display = 'none';
        document.getElementById('register-form').style.display = 'none';
    }

    handleLogin() {
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        const user = this.users.find(u => u.email === email && u.password === password);
        
        if (user) {
            this.currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
            this.hideForms();
            this.updateUI();
            this.showNotification('¡Inicio de sesión exitoso!', 'success');
        } else {
            this.showNotification('Credenciales incorrectas', 'error');
        }
    }

    handleRegister() {
        const name = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        const confirm = document.getElementById('register-confirm').value;

        if (password !== confirm) {
            this.showNotification('Las contraseñas no coinciden', 'error');
            return;
        }

        if (this.users.find(u => u.email === email)) {
            this.showNotification('Este correo ya está registrado', 'error');
            return;
        }

        const newUser = {
            id: Date.now(),
            name,
            email,
            password,
            joinDate: new Date().toISOString(),
            progress: {}
        };

        this.users.push(newUser);
        localStorage.setItem('linguaWorldUsers', JSON.stringify(this.users));
        
        this.hideForms();
        this.showNotification('¡Registro exitoso! Ahora puedes iniciar sesión', 'success');
        
        // Limpiar formulario
        document.getElementById('register-form-content').reset();
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        this.updateUI();
        this.showNotification('Sesión cerrada correctamente', 'success');
    }

    updateUI() {
        const authButtons = document.querySelector('.auth-buttons');
        
        if (this.currentUser) {
            authButtons.innerHTML = `
                <span style="margin-right: 15px;">¡Hola, ${this.currentUser.name}!</span>
                <button id="logout-btn">Cerrar Sesión</button>
            `;
            document.getElementById('logout-btn').addEventListener('click', () => this.logout());
        } else {
            authButtons.innerHTML = `
                <button id="login-btn">Iniciar Sesión</button>
                <button id="register-btn">Registrarse</button>
            `;
            // Re-bind events después de actualizar el DOM
            document.getElementById('login-btn').addEventListener('click', () => this.showLoginForm());
            document.getElementById('register-btn').addEventListener('click', () => this.showRegisterForm());
        }
    }

    showNotification(message, type) {
        // Crear notificación
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 4px;
            color: white;
            font-weight: bold;
            z-index: 1001;
            background-color: ${type === 'success' ? 'var(--success-color)' : 'var(--error-color)'};
            box-shadow: 0 3px 10px rgba(0,0,0,0.2);
        `;

        document.body.appendChild(notification);

        // Remover después de 3 segundos
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// Inicializar sistema de autenticación cuando se carga la página
document.addEventListener('DOMContentLoaded', () => {
    window.authSystem = new AuthSystem();
});