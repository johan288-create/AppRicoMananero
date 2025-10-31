import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Favoritos() {
  const [favoritos, setFavoritos] = useState<string[]>([]);
  const router = useRouter();

  useEffect(() => {
    cargarFavoritos();
  }, []);

  const cargarFavoritos = async () => {
    try {
      const data = await AsyncStorage.getItem('favoritos');
      if (data) setFavoritos(JSON.parse(data));
    } catch (error) {
      console.log('Error al cargar favoritos', error);
    }
  };

  const eliminarFavorito = async (nombre: string) => {
    const nuevos = favoritos.filter((item) => item !== nombre);
    setFavoritos(nuevos);
    await AsyncStorage.setItem('favoritos', JSON.stringify(nuevos));
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity style={styles.botonAtras} onPress={() => router.back()}>
        <Text style={styles.textoAtras}>← Volver</Text>
      </TouchableOpacity>

      <Text style={styles.titulo}>⭐ Mis Recetas Favoritas</Text>

      {favoritos.length === 0 ? (
        <Text style={styles.texto}>No tienes recetas guardadas todavía.</Text>
      ) : (
        favoritos.map((nombre, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.nombre}>{nombre}</Text>
            <TouchableOpacity
              style={styles.botonEliminar}
              onPress={() => eliminarFavorito(nombre)}
            >
              <Text style={styles.textoBoton}>Quitar</Text>
            </TouchableOpacity>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f0e6', padding: 20 },
  titulo: { fontSize: 26, fontWeight: 'bold', color: '#3e2723', textAlign: 'center', marginBottom: 20 },
  texto: { fontSize: 16, color: '#4e342e', textAlign: 'center' },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nombre: { fontSize: 18, fontWeight: 'bold', color: '#4e342e' },
  botonEliminar: { backgroundColor: '#c62828', padding: 8, borderRadius: 8 },
  textoBoton: { color: '#fff', fontWeight: 'bold' },
  botonAtras: { backgroundColor: '#6F4E37', padding: 10, borderRadius: 8, alignSelf: 'flex-start', marginBottom: 10 },
  textoAtras: { color: '#fff', fontWeight: 'bold' },
});
