import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Soma() {
  const [n1, setN1] = useState('');
  const [n2, setN2] = useState('');
  const [res, setRes] = useState<string>('');

  const calcular = () => {
    const num1 = parseFloat(n1);
    const num2 = parseFloat(n2);
    const resultado = num1 + num2;
    
    setRes(isNaN(resultado) ? '' : resultado.toString());
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Operação de Adição (+)</Text>
      
      <TextInput 
        style={styles.input} 
        placeholder="Digite o primeiro número" 
        keyboardType="numeric" 
        onChangeText={setN1} 
        value={n1}
        placeholderTextColor="#999"
      />
      
      <TextInput 
        style={styles.input} 
        placeholder="Digite o segundo número" 
        keyboardType="numeric" 
        onChangeText={setN2} 
        value={n2}
        placeholderTextColor="#999"
      />
      
      <TouchableOpacity style={styles.botao} onPress={calcular}>
        <Text style={styles.textoBotao}>CALCULAR SOMA</Text>
      </TouchableOpacity>

      <Text style={styles.resLabel}>Resultado: {res}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 50,
    color: '#333',
  },
  input: {
    borderBottomWidth: 2,
    borderBottomColor: '#FFB6C1', 
    marginBottom: 30,
    fontSize: 18,
    padding: 5,
    color: '#000',
  },
  botao: {
    backgroundColor: '#FFB6C1', 
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 10,
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1,
  },
  resLabel: {
    fontSize: 20,
    textAlign: 'center',
    marginTop: 40,
    color: '#888',
  },
});