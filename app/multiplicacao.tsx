import React, { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function Multiplicacao() {
  const [n1, setN1] = useState('');
  const [n2, setN2] = useState('');
  const [res, setRes] = useState<any>('');

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Multiplicação (*)</Text>
      <TextInput style={styles.input} placeholder="Número 1" keyboardType="numeric" onChangeText={setN1} />
      <TextInput style={styles.input} placeholder="Número 2" keyboardType="numeric" onChangeText={setN2} />
      <Button title="Multiplicar" color="#FF9800" onPress={() => setRes(parseFloat(n1) * parseFloat(n2))} />
      <Text style={styles.res}>Resultado: {res}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  titulo: { fontSize: 22, textAlign: 'center', marginBottom: 20, fontWeight: 'bold' },
  input: { borderBottomWidth: 1, marginBottom: 20, fontSize: 20, padding: 5 },
  res: { fontSize: 25, marginTop: 20, textAlign: 'center', color: 'orange' }
});