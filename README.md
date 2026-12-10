# 💚 Mis Finanzas (Android)

App personal de finanzas: categorías, presupuesto estimado, ingresos, reparto del dinero por categorías, resumen y balances. Funciona sin internet y, si inicias sesión, sincroniza tu información entre el celular y el computador (Firebase).

- **Celular:** APK en Releases.
- **Computador:** https://juando26030.github.io/Mis-Finanzas/ → en Chrome o Edge, ícono de instalar en la barra de direcciones (o menú ⋮ → Instalar Mis Finanzas).

## Nube (Firebase)
La configuración va en `FIREBASE_CONFIG`, al inicio del script de `app/src/main/assets/index.html`. Reglas de Firestore:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    match /users/{uid}/{doc=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```
Cada usuario guarda `users/{uid}/meta/state` (moneda, categorías, repartos) y `users/{uid}/tx/{id}` (un documento por movimiento). La app funciona primero en local y fusiona cambios con la nube, también los hechos sin conexión.

## Obtener el APK

### Opción A: GitHub Actions (sin instalar nada)
1. Crea un repositorio en GitHub y sube esta carpeta (rama `main`).
2. El flujo **Construir APK** se ejecuta solo (unos 4 minutos).
3. Desde el celular abre el repo → **Releases** → `ultima-version` → descarga `MisFinanzas.apk`.
4. Ábrelo y permite "Instalar apps de origen desconocido" cuando Android lo pida.

### Opción B: Android Studio
1. Abre esta carpeta en Android Studio (Ladybug o más reciente).
2. Menú **Build → Build App Bundle(s) / APK(s) → Build APK(s)**.
3. El APK queda en `app/build/outputs/apk/debug/app-debug.apk`.

### Opción C: Terminal (con el SDK de Android instalado)
```bash
./gradlew assembleDebug
```

## Estructura
- `app/src/main/assets/index.html`: toda la app (HTML + CSS + JS, sin dependencias).
- `app/src/main/java/.../MainActivity.java`: contenedor WebView. Sirve la app desde `https://misfinanzas.local/` para que los datos (localStorage) persistan, maneja el botón atrás, la importación de archivos y el botón Exportar (compartir).

## Actualizar la app
Edita `index.html` y haz push. Todos los APK se firman con la misma llave (`app/misfinanzas.keystore`), así que el nuevo se instala encima del anterior y tus datos se conservan. Igual, exporta una copia de vez en cuando (⚙️ → Exportar).

> La llave está en el repo por comodidad (uso personal). Si algún día publicas la app en Play Store, crea una llave nueva y guárdala fuera del repositorio.

Requisitos: Android 8.0 o superior.
