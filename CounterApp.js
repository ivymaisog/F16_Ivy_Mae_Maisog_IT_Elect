
    import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function CounterApp() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.counterText}>{count}</Text>
      <View style={styles.row}>
        <Button title="- 1" onPress={() => setCount(prev => prev - 1)} />
        <View style={{ width: 10 }} />
        <Button title="+ 1" onPress={() => setCount(prev => prev + 1)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', marginTop: 20 },
  counterText: { fontSize: 40, fontWeight: 'bold', marginBottom: 20 },
  row: { flexDirection: 'row', alignItems: 'center' },
});