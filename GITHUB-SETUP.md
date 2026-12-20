# 🚀 Guía Paso a Paso - Subir Task Tracker a GitHub

## ✅ Fase 1: Preparación Local (YA COMPLETADA)

El proyecto está completamente configurado y listo. Todos los archivos se encuentran en:
```
C:\Users\cesar_9brtwac\Desktop\task-tracker\
```

**✓ Archivo comprobados:**
- index.html ✓
- css/style.css ✓  
- js/app.js ✓
- tests/app.test.js ✓
- package.json ✓
- .github/workflows/ ✓

**✓ Pruebas ejecutadas:**
```bash
npm test         # ✅ 19/19 tests PASANDO
npm run lint     # ✅ 0 errores
```

---

## 📌 Fase 2: Crear Repositorio en GitHub

### Paso 1️⃣: Ir a GitHub
1. Ve a https://github.com
2. Inicia sesión con tu cuenta
3. Haz clic en **"+"** (esquina superior derecha)
4. Selecciona **"New repository"**

### Paso 2️⃣: Configurar el repositorio
- **Repository name:** `task-tracker`
- **Description:** "Una app de lista de tareas con JavaScript y CI/CD"
- **Visibility:** Public (para que se vea en GitHub Pages)
- **NO INICIALICES con README** (ya tenemos uno)
- Haz clic en **"Create repository"**

Verás algo como:
```
https://github.com/TU_USUARIO/task-tracker
```

---

## 🔧 Fase 3: Inicializar Git Localmente

Abre **PowerShell** o **CMD** en la carpeta del proyecto:

```bash
# Navega a la carpeta
cd C:\Users\cesar_9brtwac\Desktop\task-tracker

# Inicializa Git
git init

# Agrega todos los archivos
git add .

# Crea el primer commit
git commit -m "Initial commit: Task Tracker app with CI/CD"

# Renombra la rama a 'main' (GitHub usa 'main' por defecto)
git branch -M main

# Agrega el repositorio remoto (reemplaza TU_USUARIO)
git remote add origin https://github.com/TU_USUARIO/task-tracker.git

# Sube el código a GitHub
git push -u origin main
```

**Ejemplo:**
```bash
git remote add origin https://github.com/juanperez/task-tracker.git
git push -u origin main
```

---

## 🌐 Fase 4: Configurar GitHub Pages

1. Vai al repositorio: `https://github.com/TU_USUARIO/task-tracker`
2. Haz clic en **Settings** (esquina superior derecha)
3. En el menú izquierdo, selecciona **Pages**
4. En "Build and deployment":
   - **Source:** Selecciona `GitHub Actions`
5. Haz clic en **Save**

Haz un push a `main`. El workflow validará el proyecto y publicará los archivos estáticos con las acciones oficiales de GitHub Pages.

**La URL de la app aparecerá en Settings → Pages** y tendrá este formato:
```
https://TU_USUARIO.github.io/task-tracker
```

Puede tomar 1-2 minutos para que se publique.

---

## 🤖 Fase 5: Verificar GitHub Actions

Cuando hagas push, GitHub Actions ejecutará automáticamente:

### Workflow 1: **Lint & Test** 
Se ejecuta en cada `push` y `pull_request`:
- ✓ ESLint: Revisa la calidad del código
- ✓ Jest: Ejecuta las 19 pruebas unitarias

### Workflow 2: **Deploy**
Se ejecuta en cada `push` a `main`:
- ✓ Prepara los archivos estáticos de la app
- ✓ Despliega a GitHub Pages después de ejecutar las pruebas

**Ver workflows:**
1. Ve a tu repositorio
2. Haz clic en la pestaña **Actions**
3. Verás los workflows ejecutándose en tiempo real ✓

---

## 📝 Comandos Útiles Después

```bash
# Ver logs de Git
git log --oneline

# Crear una rama para nueva feature
git checkout -b feature/mi-nueva-caracteristica

# Hacer cambios, agregar y hacer commit
git add .
git commit -m "Agrego nueva feature"

# Subir la rama
git push origin feature/mi-nueva-caracteristica

# En GitHub, abre un Pull Request
# Cuando se apruebe, se ejecutarán tests automáticamente
# Si pasan, puedes mergear a main (deploy automático)
```

---

## 🎯 Checklist Final

```
□ Repositorio creado en GitHub
□ Git inicializado localmente
□ Primer push realizado (`git push -u origin main`)
□ GitHub Pages configurado (Settings → Pages → GitHub Actions)
□ App disponible en: https://TU_USUARIO.github.io/task-tracker
□ GitHub Actions ejecutándose (Actions → lint-test.yml ✓)
□ Todas las pruebas pasando (19/19)
```

---

## 🆘 Si Algo Sale Mal

### Error: "fatal: not a git repository"
```bash
git init
```

### Error: "Permission denied (publickey)"
Genera una nueva SSH key:
```bash
ssh-keygen -t ed25519 -C "tu@email.com"
```
Luego copia la clave a GitHub (Settings → SSH Keys)

### Error: "GitHub Pages isn't published"
1. Ve a Settings → Pages
2. Verifica que la fuente sea `GitHub Actions`
3. Puede tomar 1-2 minutos

### Error: Tests fallando en GitHub Actions
1. Ve a Actions
2. Haz clic en el workflow fallido
3. Lee los logs para ver qué salió mal
4. Haz cambios localmente, commit y push

---

## 📚 Referencias

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Pages Guide](https://pages.github.com/)
- [GitHub Actions Docs](https://docs.github.com/en/actions)
- [Jest Documentation](https://jestjs.io/)
- [ESLint Rules](https://eslint.org/docs/rules/)

---

**¡Tu proyecto está listo! 🚀**

Próximo paso: Reemplaza `TU_USUARIO` en esta guía con tu usuario de GitHub y ¡comienza a contribuir!
