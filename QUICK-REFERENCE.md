# 🎯 Referencia Rápida - Task Tracker

## 🚀 Comandos Principales

### Desarrollo Local
```bash
# Instalar dependencias
npm install

# Ejecutar pruebas
npm test

# Ver pruebas en modo watch
npm run test:watch

# Revisar código con ESLint
npm run lint

# Arreglar errores automáticamente
npm run lint:fix

# Verificar sin advertencias
npm run lint:check
```

### Git Básico
```bash
# Estado del repositorio
git status

# Ver cambios
git diff

# Preparar cambios para commit
git add .

# Hacer commit
git commit -m "Descripción del cambio"

# Subir cambios
git push

# Traer cambios del remoto
git pull

# Ver historial
git log --oneline
```

### Git Avanzado
```bash
# Crear rama nueva
git checkout -b feature/nombre-feature

# Cambiar a rama existente
git checkout main

# Mergear una rama
git merge feature/nombre-feature

# Eliminar rama local
git branch -d feature/nombre-feature

# Eliminar rama remota
git push origin --delete feature/nombre-feature

# Ver todas las ramas
git branch -a

# Descargar cambios sin mergear
git fetch
```

---

## 📁 Estructura de Carpetas

```
task-tracker/
├── 📄 index.html              # Página principal
├── 📄 package.json            # Configuración npm
├── 📄 package-lock.json       # Versiones exactas
├── 📄 .eslintrc.json          # Configuración ESLint
├── 📄 .gitignore              # Archivos a ignorar
├── 📄 README.md               # Documentación
├── 📄 GITHUB-SETUP.md         # Guía GitHub
├── 📄 QUICK-REFERENCE.md      # Este archivo
│
├── 📂 css/
│   └── style.css              # Estilos de la app
│
├── 📂 js/
│   └── app.js                 # Lógica principal
│
├── 📂 tests/
│   └── app.test.js            # Tests con Jest
│
├── 📂 .github/workflows/
│   ├── lint-test.yml          # CI: Linting + Tests
│   └── deploy.yml             # CI: Deploy
│
└── 📂 node_modules/           # Dependencias (ignorado en Git)
```

---

## 🧪 Pruebas Disponibles

### Ejecutar todas las pruebas
```bash
npm test
```

### Ver cobertura
```bash
npm test -- --coverage
```

### Una prueba específica
```bash
npm test -- --testNamePattern="nombre de la prueba"
```

---

## 🔧 Troubleshooting

### "npm: command not found"
Necesitas instalar Node.js desde https://nodejs.org

### Tests fallando
```bash
# Limpiar caché de Jest
npm test -- --clearCache

# Luego ejecutar de nuevo
npm test
```

### ESLint errores
```bash
# Ver los errores
npm run lint

# Arreglar automáticamente
npm run lint:fix
```

### Git permission denied
Genera una nueva SSH key:
```bash
ssh-keygen -t ed25519 -C "tu@email.com"
```

---

## 🌟 Convenciones del Proyecto

### Commits
- ✅ `feat: agregar nueva característica`
- ✅ `fix: corregir bug`
- ✅ `docs: actualizar documentación`
- ✅ `style: cambios de formato`
- ✅ `test: agregar o actualizar tests`
- ✅ `refactor: reorganizar código sin cambiar funcionalidad`

Ejemplo:
```bash
git commit -m "feat: agregar filtro de tareas completadas"
```

### Ramas
- `main` - Código en producción
- `develop` - Rama de desarrollo
- `feature/*` - Nuevas características
- `bugfix/*` - Correcciones de bugs
- `hotfix/*` - Parches urgentes

Ejemplo:
```bash
git checkout -b feature/dark-mode
```

---

## 📊 GitHub Actions

### Ver workflow en acción
1. Ve a la pestaña **Actions** de tu repositorio
2. Haz push de cambios
3. Verás que se ejecutan automáticamente

### Workflow: Lint & Test
- Se ejecuta en: Push y Pull Requests
- Valida: ESLint + Jest tests
- Status: ✅ Verde = Todo bien

### Workflow: Deploy
- Se ejecuta en: Merge a `main`
- Publica en: GitHub Pages
- URL: `https://tuusuario.github.io/task-tracker`

---

## 🎓 Funcionalidades de la App

### Usuario puede:
- ✅ Escribir una nueva tarea
- ✅ Presionar Enter o clic en "Agregar"
- ✅ Marcar tareas como completadas
- ✅ Eliminar tareas
- ✅ Ver estadísticas
- ✅ Recargar página y ver tareas guardadas

### App hace:
- 💾 Guarda tareas en localStorage
- 🛡️ Previene ataques XSS
- 📱 Funciona en móvil
- ⚡ Interfaz suave con animaciones
- 🎨 Diseño responsivo

---

## 📚 Recursos Útiles

| Recurso | Link |
|---------|------|
| JavaScript Docs | https://developer.mozilla.org/en-US/docs/Web/JavaScript |
| Jest Docs | https://jestjs.io/docs/getting-started |
| ESLint Rules | https://eslint.org/docs/rules/ |
| Git Cheatsheet | https://github.github.com/training-kit/downloads/github-git-cheat-sheet.pdf |
| GitHub Actions | https://docs.github.com/en/actions |
| GitHub Pages | https://pages.github.com/ |
| MDN HTML | https://developer.mozilla.org/en-US/docs/Web/HTML |
| MDN CSS | https://developer.mozilla.org/en-US/docs/Web/CSS |

---

## 💡 Tips Profesionales

1. **Siempre hacer tests antes de mergear**
   ```bash
   npm test
   ```

2. **Revisar código antes de commit**
   ```bash
   npm run lint
   ```

3. **Escribir mensajes de commit descriptivos**
   ```bash
   git commit -m "fix: corregir validación de inputs vacíos"
   ```

4. **Usar ramas para features**
   ```bash
   git checkout -b feature/nueva-funcion
   ```

5. **Mergear con Pull Request**
   - Mejor para revisión
   - Ejecuta tests automáticamente
   - Deja historial claro

---

**¡Feliz coding! 🚀**
