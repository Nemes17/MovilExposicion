import React, { useState } from 'react';
import { View, Text, Button, ActivityIndicator, StyleSheet } from 'react-native';

export default function App() {
  const [cargando, setCargando] = useState(false);

  const simularCarga = () => {
    setCargando(true);
    // Simula una espera de 3 segundos (como si cargara datos de internet)
    setTimeout(() => {
      setCargando(false);
    }, 3000);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Demo: ActivityIndicator</Text>

      <Button
        title="Cargar datos"
        onPress={simularCarga}
        color="#004B49"
      />

      <View style={styles.spinnerContainer}>
        {cargando ? (
          <ActivityIndicator size="large" color="#004B49" animating={true} />
        ) : (
          <Text style={styles.texto}>Presiona el botón para cargar</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#004B49',
    marginBottom: 20,
  },
  spinnerContainer: {
    marginTop: 30,
    height: 60,
    justifyContent: 'center',
  },
  texto: {
    color: '#767577',
  },
});