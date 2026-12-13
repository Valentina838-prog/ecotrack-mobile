import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export const CATEGORIES = ['Residuos Sólidos', 'Vertimiento', 'Arbolado', 'Ruido'];

export function CategorySelector({ selected, onSelect }) {
  return (
    <View style={styles.row}>
      {CATEGORIES.map((category) => {
        const active = category === selected;
        return (
          <TouchableOpacity
            key={category}
            style={[styles.chip, active && styles.chipActive]}
            onPress={() => onSelect(category)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
          >
            <Text style={[styles.text, active && styles.textActive]}>{category}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    borderWidth: 1,
    borderColor: '#2E7D32',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  chipActive: { backgroundColor: '#2E7D32' },
  text: { color: '#2E7D32', fontSize: 13, fontWeight: '600' },
  textActive: { color: '#FFFFFF' },
});
