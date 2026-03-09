import { StyleSheet, Text, View } from 'react-native';

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🌸</Text>
      <Text style={styles.title}>Minha Calculadora</Text>
      <Text style={styles.subtitle}>Escolha uma operação no menu lateral para começar.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFF5F7', padding: 20 },
  emoji: { fontSize: 50, marginBottom: 10 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#FFB6C1' },
  subtitle: { fontSize: 16, textAlign: 'center', marginTop: 10, color: '#999' }
});