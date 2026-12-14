# EcoTrack Mobile

Aplicación móvil para que los brigadistas de la Secretaría de Gestión Ambiental documenten en campo puntos de acumulación de residuos, vertimientos, poda de árboles y ruido. Cada reporte lleva título, descripción, categoría, fotografía y coordenadas GPS. Funciona en el dispositivo, sin servidor.

## Arquitectura de carpetas

```
ecotrack-mobile/
├── src/
│   ├── hooks/
│   │   └── useEcoSensors.js       # Permisos, cámara, galería y GPS
│   └── components/
│       ├── CategorySelector.jsx   # Selector de categoría
│       └── IncidentCard.jsx       # Tarjeta memoizada (React.memo)
├── App.js                         # Pantalla principal y FlatList
├── app.json                       # Paquete Android y plugins Expo
└── eas.json                       # Compilación en la nube (preview genera .APK)
```

## Ejecución local

```
npm install
npx expo start
```

Escanear el código QR con Expo Go en un teléfono Android.

## Generar el APK

```
npm install -g eas-cli
eas login
eas build:configure
eas build -p android --profile preview
```

## Optimización y permisos

- Fotos comprimidas (`quality: 0.7`, `aspect: [4, 3]`).
- `isMountedRef` con limpieza en `useEffect` para evitar fugas de memoria.
- Historial virtualizado con `FlatList`.
- `IncidentCard` con `React.memo` y `renderItem` con `useCallback`.
- Si se niega un permiso, la app lo informa y ofrece abrir los ajustes del sistema.

## Capturas desde el APK instalado

| Formulario | Foto desde la cámara | Ubicación GPS |
| --- | --- | --- |
| <img src="docs/capturas/01-formulario.jpg" width="240" alt="Formulario"> | <img src="docs/capturas/02-foto.jpg" width="240" alt="Foto desde la cámara"> | <img src="docs/capturas/03-ubicacion.jpg" width="240" alt="Ubicación GPS"> |

| Reporte guardado | Confirmación al eliminar | Selección desde galería |
| --- | --- | --- |
| <img src="docs/capturas/04-lista.jpg" width="240" alt="Reporte guardado"> | <img src="docs/capturas/05-eliminar.jpg" width="240" alt="Confirmación al eliminar"> | <img src="docs/capturas/06-galeria.jpg" width="240" alt="Selección desde galería"> |

| Permiso de cámara rechazado |
| --- |
| <img src="docs/capturas/07-permiso.jpg" width="240" alt="Permiso de cámara rechazado"> |

## Descarga del APK

- [Descargar EcoTrack Mobile (.apk)](https://expo.dev/artifacts/eas/2vGxs4uT_cbhwkUh-MGG2mMYBZytc1sSCSBxlLcSMhA.apk)
- [Ver el build en EAS](https://expo.dev/accounts/valentinaobando838/projects/ecotrack-mobile/builds/498070e9-5d13-4157-89f1-236d9eb442c8)
![Código QR de descarga del APK](docs/qr-apk.png)

## Integrantes

- Valentina Obando Zuluaga
- Mery Graciela Alvarado Juelpaz
- Yaira Nikol Valverde Torres
