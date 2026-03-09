// Datos personales (puedes modificarlos aquí)
const personalData = {
    nombre: "Jhon Milton Escobar Saavedra",
    profesion: "Desarrollador Frontend",
    email: "jhonmiltonescobarsaavedra@gmail.com",
    telefono: "+591 75763358",
    ubicacion: "Sucre - Bolivia",
    descripcion: " He completado cursos y proyectos personales donde he aplicado JavaScript para interactividad básica, Control de versiones con Gito en crear aplicaciones responsivas y de alto rendimiento. Apasionado por las nuevas tecnologías y el aprendizaje continuo.",
    
};

// Cargar datos personales
document.addEventListener('DOMContentLoaded', function() {
    // Actualizar información personal
    document.getElementById('nombre').textContent = personalData.nombre;
    document.getElementById('profesion').textContent = personalData.profesion;
    document.getElementById('email').textContent = personalData.email;
    document.getElementById('telefono').textContent = personalData.telefono;
    document.getElementById('ubicacion').textContent = personalData.ubicacion;
    document.getElementById('descripcion').textContent = personalData.descripcion;
    
    // Cargar habilidades
    const skillsList = document.getElementById('skills-list');
    personalData.habilidades.forEach(habilidad => {
        const skillTag = document.createElement('span');
        skillTag.className = 'skill-tag';
        skillTag.textContent = habilidad;
        skillsList.appendChild(skillTag);
    });
    
    // Manejar cambio de imagen de perfil
    const profileImg = document.getElementById('profileImg');
    profileImg.addEventListener('error', function() {
        this.src = 'https://via.placeholder.com/200x200?text=Perfil';
    });
});

// Manejar envío del formulario
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('emailForm').value;
    const message = document.getElementById('message').value;
    
    // Validación básica
    if (name && email && message) {
        // Aquí puedes agregar la lógica para enviar el mensaje
        // Por ejemplo, usando fetch a un backend
        alert('¡Mensaje enviado con éxito! Gracias por contactarme.');
        this.reset();
    } else {
        alert('Por favor, completa todos los campos.');
    }
});

// Efecto de scroll suave para los enlaces
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Animación de aparición al hacer scroll
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.8s ease-in forwards';
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Función para cambiar el tema (opcional)
let darkMode = false;
function toggleTheme() {
    darkMode = !darkMode;
    if (darkMode) {
        document.body.style.background = '#333';
        document.querySelectorAll('section').forEach(section => {
            section.style.background = '#444';
            section.style.color = '#fff';
        });
    } else {
        document.body.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        document.querySelectorAll('section').forEach(section => {
            section.style.background = '#fff';
            section.style.color = '#333';
        });
    }
}