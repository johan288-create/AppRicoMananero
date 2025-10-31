import { StyleSheet, Text, View } from 'react-native';

export default function Materiales() {
  const items = ['Café molido', 'Agua caliente', 'Filtro', 'Tetera'];
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Materiales necesarios:</Text>
      {items.map((item, index) => (
        <Text key={index}>• {item}</Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 }
});