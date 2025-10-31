import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function AeroPressClasico() {
  const router = useRouter();

  const receta = {
    materiales: [
      "17g de café molido medio-fino",
      "220ml de agua a 92°C",
      "AeroPress",
      "Filtro de papel o metal",
      "Cuchara o agitador",
      "Cronómetro"
    ],
    pasos: [
      "Coloca el filtro y enjuágalo con agua caliente.",
      "Monta la AeroPress en posición invertida y agrega el café.",
      "Vierte 60ml de agua y mezcla suavemente durante 10 segundos.",
      "Agrega el resto del agua, espera 1 minuto y medio.",
      "Coloca la tapa, voltea la AeroPress sobre la taza y presiona lentamente.",
      "Disfruta un café concentrado y balanceado."
    ],
    temperatura: "92°C",
    tiempoTotal: 150
  };

  const [tiempo, setTiempo] = useState(receta.tiempoTotal);
  const [enMarcha, setEnMarcha] = useState(false);

  useEffect(() => {
    let intervalo: any;
    if (enMarcha && tiempo > 0) {
      intervalo = setInterval(() => setTiempo((t) => t - 1), 1000);
    } else if (tiempo === 0) {
      setEnMarcha(false);
    }
    return () => clearInterval(intervalo);
  }, [enMarcha, tiempo]);

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity style={styles.botonAtras} onPress={() => router.back()}>
        <Text style={styles.textoAtras}>← Volver a métodos</Text>
      </TouchableOpacity>

      <Text style={styles.titulo}>AeroPress Clásico</Text>
      <Text style={styles.subtitulo}>🌡️ Temperatura ideal: {receta.temperatura}</Text>

      <Text style={styles.seccionTitulo}>📋 Materiales:</Text>
      {receta.materiales.map((item, i) => (
        <Text key={i} style={styles.texto}>• {item}</Text>
      ))}

      <Text style={styles.seccionTitulo}>🕒 Cronómetro:</Text>
      <Text style={styles.tiempo}>{tiempo}s</Text>
      {tiempo === 0 && <Text style={styles.alerta}>¡Tiempo terminado!</Text>}

      <View style={styles.controles}>
        <TouchableOpacity
          style={[styles.boton, { backgroundColor: enMarcha ? '#c62828' : '#2e7d32' }]}
          onPress={() => setEnMarcha(!enMarcha)}
        >
          <Text style={styles.textoBoton}>{enMarcha ? 'Pausar' : 'Iniciar'}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.boton, { backgroundColor: '#6F4E37' }]}
          onPress={() => setTiempo(receta.tiempoTotal)}
        >
          <Text style={styles.textoBoton}>Reiniciar</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.seccionTitulo}>👣 Pasos:</Text>
      {receta.pasos.map((item, i) => (
        <Text key={i} style={styles.texto}>{`${i + 1}. ${item}`}</Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f0e6', padding: 20 },
  titulo: { fontSize: 28, fontWeight: 'bold', color: '#3e2723', textAlign: 'center', marginBottom: 10 },
  subtitulo: { fontSize: 18, color: '#6d4c41', textAlign: 'center', marginBottom: 20 },
  seccionTitulo: { fontSize: 20, fontWeight: 'bold', color: '#4e342e', marginTop: 15 },
  texto: { fontSize: 16, color: '#4e342e', marginVertical: 2 },
  tiempo: { fontSize: 32, fontWeight: 'bold', color: '#3e2723', textAlign: 'center', marginVertical: 10 },
  controles: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 20 },
  boton: { padding: 10, borderRadius: 8 },
  textoBoton: { color: '#fff', fontWeight: 'bold' },
  botonAtras: { backgroundColor: '#6F4E37', padding: 10, borderRadius: 8, alignSelf: 'flex-start', marginBottom: 10 },
  textoAtras: { color: '#fff', fontWeight: 'bold' },
  alerta: { textAlign: 'center', color: '#c62828', fontSize: 16 },
});
