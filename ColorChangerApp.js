import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ColorChangerApp() {
  const [bgColor, setBgColor] = useState('white'); // default white

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <Text style={styles.title}>Background: {bgColor}</Text>

      <View style={styles.row}>
        <Button title="White" onPress={() => setBgColor('white')} />
        <View style={{ width: 10 }} />
        <Button title="Light Blue" onPress={() => setBgColor('lightblue')} />
        <View style={{ width: 10 }} />
        <Button title="Light Green" onPress={() => setBgColor('lightgreen')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 20, fontWeight: '600', marginBottom: 20 },
  row: { flexDirection: 'row', alignItems: 'center' },
});