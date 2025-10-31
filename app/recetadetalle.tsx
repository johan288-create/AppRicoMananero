import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ListaRecetas() {
  const router = useRouter();

  // Lista de recetas disponibles
  const recetas = [
    { nombre: "V60 Suave", ruta: "/recetas/V60Suave" },
    { nombre: "V60 Intenso", ruta: "/recetas/V60Intenso" },
    { nombre: "Prensa Francesa Suave", ruta: "/recetas/PrensaFrancesaSuave" },
    { nombre: "Prensa Francesa Intensa", ruta: "/recetas/PrensaFrancesaIntensa" },
    { nombre: "Aeropress Clásico", ruta: "/recetas/AeropressClasico" },
    { nombre: "Aeropress Fuerte", ruta: "/recetas/AeropressFuerte" },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Métodos de Preparación ☕</Text>

      <FlatList
        data={recetas}
        keyExtractor={(item) => item.nombre}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.boton}
            onPress={() => router.push(item.ruta)} // 🔗 redirección directa
          >
            <Text style={styles.textoBoton}>{item.nombre}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f0e6',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3e2723',
    marginBottom: 20,
    textAlign: 'center',
  },
  boton: {
    backgroundColor: '#6F4E37',
    padding: 15,
    borderRadius: 10,
    marginVertical: 8,
  },
  textoBoton: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
