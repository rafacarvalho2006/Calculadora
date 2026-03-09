import React, { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function Subtracao() {
  const [n1, setN1] = useState('');
  const [n2, setN2] = useState('');
  const [res, setRes] = useState<any>('');

  const calcular = () => {
    const resultado = parseFloat(n1) - parseFloat(n2);
    setRes(isNaN(resultado) ? '0' : resultado.toString());
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Operação de Subtração (-)</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Digite o primeiro número" 
        keyboardType="numeric" 
        onChangeText={setN1} 
        value={n1}
      />
      <TextInput 
        style={styles.input} 
        placeholder="Digite o segundo número" 
        keyboardType="numeric" 
        onChangeText={setN2} 
        value={n2}
      />
      <Button title="Calcular Subtração" onPress={calcular} color="#f44336" />
      <View style={styles.resContainer}>
        <Text style={styles.resTexto}>Resultado:</Text>
        <Text style={styles.resValor}>{res}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#fff' },
  titulo: { fontSize: 22, textAlign: 'center', marginBottom: 30, fontWeight: 'bold', color: '#333' },
  input: { borderBottomWidth: 2, borderBottomColor: '#f44336', marginBottom: 25, fontSize: 18, padding: 8 },
  resContainer: { marginTop: 40, alignItems: 'center' },
  resTexto: { fontSize: 18, color: '#666' },
  resValor: { fontSize: 35, fontWeight: 'bold', color: '#f44336' }
});