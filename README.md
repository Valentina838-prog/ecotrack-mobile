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

## Integrantes

- Valentina Obando Zuluaga
- Mery Graciela Alvarado Juelpaz
- Yaira Nikol Valverde Torres
