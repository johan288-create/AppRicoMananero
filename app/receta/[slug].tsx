import { useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import recetas from "../constants/recetas";

export default function RecetaDetalle() {
  const { slug } = useLocalSearchParams();
  const receta = recetas[slug as keyof typeof recetas];

  if (!receta) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Receta no encontrada</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{receta.nombre}</Text>
      <Text style={styles.descripcion}>{receta.descripcion}</Text>

      <Text style={styles.section}>🧺 Materiales</Text>
      {receta.materiales.map((m, i) => (
        <Text key={i} style={styles.item}>• {m}</Text>
      ))}

      <Text style={styles.section}>☕ Pasos</Text>
      {receta.pasos.map((p, i) => (
        <View key={i} style={styles.step}>
          <Text style={styles.stepTitle}>{i + 1}. {p.titulo}</Text>
          <Text>{p.descripcion}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  descripcion: { fontSize: 16, color: "#444", marginBottom: 20 },
  section: { fontSize: 18, fontWeight: "bold", marginVertical: 10 },
  item: { fontSize: 16, marginLeft: 10, marginBottom: 5 },
  step: { marginBottom: 10, backgroundColor: "#f6f6f6", padding: 10, borderRadius: 8 },
  stepTitle: { fontWeight: "bold", marginBottom: 4 },
});
