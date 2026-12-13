import { memo } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

function IncidentCardComponent({ item, onDelete }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.imageUri }} style={styles.thumbnail} resizeMode="cover" />
      <View style={styles.info}>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.title}>{item.title}</Text>
        {item.description ? <Text style={styles.description}>{item.description}</Text> : null}
        <Text style={styles.meta}>
          Lat: {item.coords.latitude} | Lon: {item.coords.longitude}
        </Text>
        <Text style={styles.subMeta}>
          Precisión: ±{item.coords.accuracy} m · {item.createdAt}
        </Text>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => onDelete(item.id)}
          accessibilityRole="button"
        >
          <Text style={styles.deleteText}>Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// Solo se vuelve a renderizar si cambian el reporte o la función de borrado
export const IncidentCard = memo(IncidentCardComponent);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D5DDD5',
    padding: 10,
    marginBottom: 12,
  },
  thumbnail: { width: 90, height: 68, borderRadius: 8, backgroundColor: '#E2E8E2' },
  info: { flex: 1, marginLeft: 12 },
  category: { fontSize: 11, fontWeight: 'bold', color: '#2E7D32', textTransform: 'uppercase' },
  title: { fontSize: 15, fontWeight: 'bold', color: '#1B3A1D', marginTop: 2 },
  description: { fontSize: 13, color: '#455A46', marginTop: 2 },
  meta: { fontSize: 12, color: '#1B5E20', marginTop: 6 },
  subMeta: { fontSize: 11, color: '#6B7B6C', marginTop: 2 },
  deleteButton: { alignSelf: 'flex-end', paddingVertical: 6, paddingHorizontal: 10 },
  deleteText: { color: '#C62828', fontWeight: 'bold', fontSize: 13 },
});
