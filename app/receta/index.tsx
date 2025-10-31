import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Preparaciones() {
  const router = useRouter();

  const metodos = [
    { nombre: "V60", ruta: "/preparaciones/v60" },
    { nombre: "Prensa Francesa", ruta: "/preparaciones/prensa" },
    { nombre: "Aeropress", ruta: "/preparaciones/aeropress" },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Métodos de Café</Text>
      {metodos.map((m, index) => (
        <TouchableOpacity
          key={index}
          style={styles.boton}
          onPress={() => router.push(m.ruta)}
        >
          <Text style={styles.texto}>{m.nombre}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  titulo: { fontSize: 26, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  boton: {
    backgroundColor: "#c9a57b",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  texto: { color: "#fff", fontSize: 18, textAlign: "center" },
});
