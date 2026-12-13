import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert, Linking } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';

// Compresión y proporción de las fotos para no agotar la RAM en gama media
const IMAGE_OPTIONS = {
  mediaTypes: ['images'],
  allowsEditing: true,
  aspect: [4, 3],
  quality: 0.7,
};

const GPS_TIMEOUT_MS = 20000;

// Informa el rechazo y ofrece ir a los ajustes del sistema
function showPermissionDenied(resource, canAskAgain) {
  const message = canAskAgain
    ? `Sin acceso a ${resource} no es posible continuar. Vuelve a intentarlo o habilítalo en Ajustes.`
    : `El acceso a ${resource} está bloqueado. Habilítalo manualmente en Ajustes.`;

  Alert.alert('Permiso requerido', message, [
    { text: 'Cancelar', style: 'cancel' },
    { text: 'Abrir Ajustes', onPress: () => Linking.openSettings() },
  ]);
}

export function useEcoSensors() {
  const [imageUri, setImageUri] = useState(null);
  const [coords, setCoords] = useState(null);
  const [loadingLocation, setLoadingLocation] = useState(false);

  // Evita llamar setState si el componente ya se desmontó
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const openPicker = useCallback(async (requestPermission, launch, resource) => {
    try {
      const permission = await requestPermission();
      if (!isMountedRef.current) return;

      if (!permission.granted) {
        showPermissionDenied(resource, permission.canAskAgain);
        return;
      }

      const result = await launch(IMAGE_OPTIONS);
      if (!result.canceled && isMountedRef.current) {
        setImageUri(result.assets[0].uri);
      }
    } catch {
      Alert.alert('Error', `No fue posible usar ${resource}.`);
    }
  }, []);

  const takePhoto = useCallback(
    () =>
      openPicker(
        ImagePicker.requestCameraPermissionsAsync,
        ImagePicker.launchCameraAsync,
        'la cámara'
      ),
    [openPicker]
  );

  const pickFromGallery = useCallback(
    () =>
      openPicker(
        ImagePicker.requestMediaLibraryPermissionsAsync,
        ImagePicker.launchImageLibraryAsync,
        'la galería'
      ),
    [openPicker]
  );

  const captureLocation = useCallback(async () => {
    let timeoutId;
    setLoadingLocation(true);
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (!isMountedRef.current) return;

      if (!permission.granted) {
        showPermissionDenied('la ubicación', permission.canAskAgain);
        return;
      }

      // El GPS puede quedarse sin responder bajo techo: se limita la espera
      const timeout = new Promise((_, reject) => {
        timeoutId = setTimeout(() => reject(new Error('timeout')), GPS_TIMEOUT_MS);
      });
      const { coords: position } = await Promise.race([
        Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High }),
        timeout,
      ]);

      if (isMountedRef.current) {
        setCoords({
          latitude: position.latitude.toFixed(6),
          longitude: position.longitude.toFixed(6),
          accuracy: Math.round(position.accuracy),
        });
      }
    } catch {
      if (isMountedRef.current) {
        Alert.alert(
          'Error de GPS',
          'No fue posible obtener la ubicación. Activa el GPS e inténtalo en un lugar despejado.'
        );
      }
    } finally {
      clearTimeout(timeoutId);
      if (isMountedRef.current) setLoadingLocation(false);
    }
  }, []);

  const resetSensors = useCallback(() => {
    setImageUri(null);
    setCoords(null);
  }, []);

  return {
    imageUri,
    coords,
    loadingLocation,
    takePhoto,
    pickFromGallery,
    captureLocation,
    resetSensors,
  };
}
