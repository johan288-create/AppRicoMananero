import { Image, StyleSheet, Text, View } from 'react-native';

export default function Instrucciones() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Paso 1: Calienta el agua</Text>
      <Image source={{ uri: 'https://example.com/agua.png' }} style={styles.image} />
      <Text>Paso 2: Añade el café y espera 4 minutos.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  image: { width: '100%', height: 200, marginBottom: 20 }
});