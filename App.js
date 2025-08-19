import React, { useState } from 'react';
import { SafeAreaView, View, Text, StyleSheet, Button, StatusBar } from 'react-native';
import CounterApp from './CounterApp';
import ColorChangerApp from './ColorChangerApp';

export default function App() {
  const [screen, setScreen] = useState('Counter'); // default: Counter

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Text style={styles.title}>
        {screen === 'Counter' ? 'Counter App' : 'Color Changer App'}
      </Text>

      <View style={styles.switchRow}>
        <Button title="Counter" onPress={() => setScreen('Counter')} />
        <View style={{ width: 12 }} />
        <Button title="Color Changer" onPress={() => setScreen('Color')} />
      </View>

      <View style={{ flex: 1 }}>
        {screen === 'Counter' ? <CounterApp /> : <ColorChangerApp />}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white', paddingTop: 12 },
  title: { fontSize: 24, fontWeight: '700', textAlign: 'center', marginVertical: 12 },
  switchRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
});
  