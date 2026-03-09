import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function Layout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer screenOptions={{ 
        drawerActiveTintColor: '#2196F3',
        headerShown: true // Garante que a barra superior apareça
      }}>
        <Drawer.Screen name="index" options={{ drawerLabel: 'Início', title: 'Calculadora' }} />
        <Drawer.Screen name="soma" options={{ drawerLabel: 'Soma', title: 'Adição' }} />
        <Drawer.Screen name="subtracao" options={{ drawerLabel: 'Subtração', title: 'Subtração' }} />
        <Drawer.Screen name="multiplicacao" options={{ drawerLabel: 'Multiplicação', title: 'Multiplicação' }} />
        <Drawer.Screen name="divisao" options={{ drawerLabel: 'Divisão', title: 'Divisão' }} />
      </Drawer>
    </GestureHandlerRootView>
  );
}