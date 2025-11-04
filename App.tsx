import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View, SafeAreaView, } from "react-native";

export default function App() {
  const [age, setAge] = useState<string>("");     
  const [lowerLimit, setLowerLimit] = useState<number>(0);
  const [upperLimit, setUpperLimit] = useState<number>(0);

  const calculateLimits = (input: string) => {
    setAge(input);

    const ageNum = parseFloat(input);

    if (!isNaN(ageNum) && ageNum > 0) {
      const lower = (220 - ageNum) * 0.65;
      const upper = (220 - ageNum) * 0.85;
      setLowerLimit(lower);
      setUpperLimit(upper);
    } else {
      setLowerLimit(0);
      setUpperLimit(0);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Heart Rate Limits Calculator</Text>
      <Text style={styles.label}>Enter your age:</Text>

      <TextInput
        style={styles.input}
        value={age}
        onChangeText={calculateLimits}
        keyboardType="numeric"
        placeholder="Enter age"
      />

      <View style={styles.resultBox}>
        <Text style={styles.result}>
          Lower limit: {lowerLimit.toFixed(2)} bpm
        </Text>
        <Text style={styles.result}>
          Upper limit: {upperLimit.toFixed(2)} bpm
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 30,
  },
  label: {
    fontSize: 16,
    marginBottom: 10,
  },
  input: {
    height: 50,
    width: 150,
    borderColor: "#aaa",
    borderWidth: 1,
    borderRadius: 8,
    textAlign: "center",
    fontSize: 18,
    marginBottom: 20,
  },
  resultBox: {
    alignItems: "center",
  },
  result: {
    fontSize: 18,
    marginVertical: 5,
  },
});
