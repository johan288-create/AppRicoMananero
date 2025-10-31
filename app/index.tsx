import { Link } from 'expo-router';
import React from 'react';
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Index() {
  return (
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80',
      }}
      style={styles.background}
      resizeMode="cover"
    >
      {/* Capa semitransparente para resaltar el texto */}
      <View style={styles.overlay}>
        <Text style={styles.title}>☕ Un Rico Mañanero</Text>

        <Text style={styles.description}>
          Aprende a preparar el mejor café artesanal, explora tu método favorito
          y guarda tus recetas preferidas.
        </Text>

        {/* Botón que lleva a la lista de métodos */}
        <Link href="C:/Users/luque/OneDrive/Escritorio/MiAppExpo/app/receta/index.tsx" asChild>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Ver métodos de café</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    width: '85%',
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
    textAlign: 'center',
  },
  description: {
    fontSize: 18,
    color: '#f0f0f0',
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 24,
  },
  button: {
    backgroundColor: '#6F4E37',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
});
