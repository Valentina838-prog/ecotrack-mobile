import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  KeyboardAvoidingView,
  StatusBar as NativeStatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useEcoSensors } from './src/hooks/useEcoSensors';
import { CATEGORIES, CategorySelector } from './src/components/CategorySelector';
import { IncidentCard } from './src/components/IncidentCard';

const keyExtractor = (item) => item.id;

export default function App() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [incidents, setIncidents] = useState([]);

  const {
    imageUri,
    coords,
    loadingLocation,
    takePhoto,
    pickFromGallery,
    captureLocation,
    resetSensors,
  } = useEcoSensors();

  const handleSave = () => {
    const missing = [];
    if (!title.trim()) missing.push('título');
    if (!imageUri) missing.push('fotografía');
    if (!coords) missing.push('coordenadas GPS');

    if (missing.length > 0) {
      Alert.alert('No se puede guardar', `Falta: ${missing.join(', ')}.`);
      return;
    }

    const incident = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      category,
      imageUri,
      coords,
      createdAt: new Date().toLocaleString('es-CO'),
    };

    setIncidents((previous) => [incident, ...previous]);
    setTitle('');
    setDescription('');
    setCategory(CATEGORIES[0]);
    resetSensors();
  };

  const handleDelete = useCallback((id) => {
    Alert.alert('Eliminar reporte', '¿Seguro que deseas eliminar este reporte?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: () => setIncidents((previous) => previous.filter((item) => item.id !== id)),
      },
    ]);
  }, []);

  const renderItem = useCallback(
    ({ item }) => <IncidentCard item={item} onDelete={handleDelete} />,
    [handleDelete]
  );

  const form = (
    <View style={styles.form}>
      <Text style={styles.label}>Título *</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej: Basura acumulada en la esquina"
        placeholderTextColor="#8A968B"
        value={title}
        onChangeText={setTitle}
        maxLength={60}
      />

      <Text style={styles.label}>Descripción del hallazgo</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="Detalles de lo observado"
        placeholderTextColor="#8A968B"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={styles.label}>Categoría</Text>
      <CategorySelector selected={category} onSelect={setCategory} />

      <Text style={styles.label}>Evidencia fotográfica *</Text>
      <View style={styles.row}>
        <TouchableOpacity style={styles.button} onPress={takePhoto}>
          <Text style={styles.buttonText}>Cámara</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={pickFromGallery}>
          <Text style={styles.buttonText}>Galería</Text>
        </TouchableOpacity>
      </View>
      {imageUri ? <Image source={{ uri: imageUri }} style={styles.preview} /> : null}

      <Text style={styles.label}>Ubicación *</Text>
      <TouchableOpacity
        style={[styles.button, styles.fullButton]}
        onPress={captureLocation}
        disabled={loadingLocation}
      >
        {loadingLocation ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>Capturar Ubicación</Text>
        )}
      </TouchableOpacity>
      {coords ? (
        <Text style={styles.gps}>
          Latitud: {coords.latitude}
          {'\n'}Longitud: {coords.longitude}
          {'\n'}Margen de error: ±{coords.accuracy} m
        </Text>
      ) : null}

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.buttonText}>GUARDAR REPORTE</Text>
      </TouchableOpacity>

      <Text style={styles.history}>Reportes registrados ({incidents.length})</Text>
    </View>
  );

  return (
    <KeyboardAvoidingView style={styles.screen} behavior="padding">
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>EcoTrack Mobile</Text>
        <Text style={styles.headerSubtitle}>Reportes ambientales en campo</Text>
      </View>

      <FlatList
        data={incidents}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ListHeaderComponent={form}
        ListEmptyComponent={<Text style={styles.empty}>Aún no hay reportes registrados.</Text>}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        initialNumToRender={5}
        maxToRenderPerBatch={5}
        windowSize={5}
        removeClippedSubviews={true}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F1F5F1' },
  header: {
    backgroundColor: '#1B5E20',
    paddingHorizontal: 16,
    paddingBottom: 14,
    paddingTop: (NativeStatusBar.currentHeight ?? 44) + 10,
  },
  headerTitle: { color: '#FFFFFF', fontSize: 22, fontWeight: 'bold' },
  headerSubtitle: { color: '#C8E6C9', fontSize: 13 },
  list: { padding: 16, paddingBottom: 48 },
  form: { marginBottom: 4 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#1B3A1D', marginTop: 14, marginBottom: 6 },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#B7C4B8',
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    color: '#1B3A1D',
  },
  multiline: { minHeight: 70, textAlignVertical: 'top' },
  row: { flexDirection: 'row', gap: 10 },
  button: {
    flex: 1,
    backgroundColor: '#2E7D32',
    borderRadius: 8,
    padding: 13,
    alignItems: 'center',
  },
  fullButton: { flex: 0 },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 },
  preview: { width: '100%', aspectRatio: 4 / 3, borderRadius: 8, marginTop: 10 },
  gps: {
    backgroundColor: '#E8F5E9',
    color: '#1B3A1D',
    borderRadius: 8,
    padding: 10,
    marginTop: 8,
    fontSize: 13,
  },
  saveButton: {
    backgroundColor: '#1B3A1D',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginTop: 18,
  },
  history: { fontSize: 16, fontWeight: 'bold', color: '#1B3A1D', marginTop: 22, marginBottom: 6 },
  empty: { textAlign: 'center', color: '#6B7B6C', marginTop: 8 },
});
