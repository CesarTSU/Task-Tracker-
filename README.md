# 📝 Task Tracker

Una aplicación moderna y responsiva de **lista de tareas** (TODO app) construida con JavaScript vanilla, con integración completa de CI/CD usando GitHub Actions.

## ✨ Características

- ✅ **Agregar tareas** - Crea nuevas tareas fácilmente
- ✅ **Marcar como completadas** - Checkbox para controlar el estado
- ✅ **Eliminar tareas** - Borra tareas que ya no necesitas
- ✅ **Almacenamiento local** - Las tareas se guardan en localStorage
- ✅ **Estadísticas** - Ve el total y tareas completadas
- ✅ **Interfaz responsiva** - Funciona en móvil, tablet y desktop
- ✅ **Validación de seguridad** - Previene ataques XSS

## 🚀 Inicio Rápido

### Requisitos previos
- Node.js 18+ 
- Git

### Instalación local

```bash
# Clonar el repositorio
git clone https://github.com/TU_USUARIO/task-tracker.git
cd task-tracker

# Instalar dependencias
npm install

# Ejecutar pruebas
npm test

# Revisar código con ESLint
npm run lint

# Iniciar servidor local (opcional, con Live Server en VS Code)
# Abre index.html directamente en el navegador
```

## 📦 Estructura del Proyecto

```
task-tracker/
├── index.html              # Interfaz HTML
├── css/
│   └── style.css           # Estilos (con gradientes y animaciones)
├── js/
│   └── app.js              # Lógica de la aplicación
├── tests/
│   └── app.test.js         # Suite de pruebas con Jest
├── .github/
│   └── workflows/
│       ├── lint-test.yml   # GitHub Action: Linting y Tests
│       └── deploy.yml      # GitHub Action: Deploy a GitHub Pages
├── package.json            # Dependencias y scripts
├── .eslintrc.json          # Configuración de ESLint
└── .gitignore              # Archivos ignorados por Git
```

## 🛠️ Scripts Disponibles

```bash
# Ejecutar pruebas
npm test

# Ver pruebas en modo watch
npm run test:watch

# Revisar código
npm run lint

# Revisar y arreglar código automáticamente
npm run lint:fix

# Verificar sin advertencias
npm run lint:check
```

## 🧪 Pruebas

El proyecto incluye una suite completa de pruebas con **Jest**:

```bash
npm test
```

**Cobertura de pruebas:**
- ✅ Agregar tareas
- ✅ Eliminar tareas
- ✅ Marcar tareas como completadas
- ✅ Almacenamiento en localStorage
- ✅ Renderizado del DOM
- ✅ Estadísticas
- ✅ Seguridad (XSS prevention)

## 🔄 CI/CD con GitHub Actions

### Flujo de trabajo

1. **En cada push o Pull Request:**
   - Ejecuta ESLint (revisor de código)
   - Ejecuta pruebas con Jest
   - Genera reporte de cobertura

2. **En merge a `main`:**
   - Ejecuta lint y tests
   - Despliega automáticamente a GitHub Pages
   - La app estará disponible en: `https://TU_USUARIO.github.io/task-tracker`

## 📱 Cómo Usar la App

1. Escribe una tarea en el input
2. Presiona **Agregar** o **Enter**
3. Marca tareas como completadas con el checkbox
4. Elimina tareas con el botón **Eliminar**
5. Las tareas se guardan automáticamente en tu navegador

## 🌐 Despliegue

### GitHub Pages

1. Ve a **Settings** → **Pages** en tu repositorio
2. En **Build and deployment**, selecciona **GitHub Actions** como fuente
3. Haz un push a `main` para ejecutar el workflow de despliegue
4. Cuando termine, abre la URL que aparece en **Settings** → **Pages**

## 📚 Tecnologías

- **Frontend:** HTML5, CSS3, JavaScript ES6+
- **Testing:** Jest
- **Linting:** ESLint + Airbnb Style Guide
- **CI/CD:** GitHub Actions
- **Hosting:** GitHub Pages

## 📄 Licencia

MIT

## 👥 Contribuir

¡Las contribuciones son bienvenidas! Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/MiFeature`)
3. Commit tus cambios (`git commit -m 'Agrego MiFeature'`)
4. Push a la rama (`git push origin feature/MiFeature`)
5. Abre un Pull Request

## 📞 Soporte

Si tienes preguntas o encuentras bugs, abre un Issue en GitHub.

---

**Hecho con ❤️ usando JavaScript vanilla**
