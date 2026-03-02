import Button, { VARIANT } from "@/components/Button";
import LabelInput from "@/components/LabelInput";
import React, { useState } from "react";
import {
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  View,
} from "react-native";

const GOAL_TYPES = ["Workout", "Study", "Coding", "Meditation", "Custom"];
const FREQUENCIES = ["3 days/week", "4 days/week", "5 days/week", "Custom"];
const DURATIONS = ["15 days", "30 days", "45 days", "60 days", "Custom"]

export default function CreateCommitment() {
  const [goalType, setGoalType] = useState("Workout");
  const [customGoal, setCustomGoal] = useState("");
  const [frequency, setFrequency] = useState("5 days/week");
  const [duration, setDuration] = useState("");
  const [customDuration, setCustomDuration] = useState("")
  const [customFrequency, setCustomFrequency] = useState("")
  const [stake, setStake] = useState("");

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Create New Goal</Text>

      {/* Goal Type */}

      <LabelInput
        label="Goal Type"
        inputType={goalType}
        handleInput={setGoalType}
        INPUT_TYPES={GOAL_TYPES}
        customInput={customGoal}
        handleCustomInput={setCustomGoal}
         > 
        </LabelInput>

      {/* Frequency */}
      <LabelInput
        label="Frequency (Days/Week)"
        inputType={frequency}
        handleInput={setFrequency}
        INPUT_TYPES={FREQUENCIES}
        customInput={customFrequency}
        handleCustomInput={setCustomFrequency}
         > 
        </LabelInput>


      {/* Duration */}

      <LabelInput
        label="Duration (Days)"
        inputType={duration}
        handleInput={setDuration}
        INPUT_TYPES={DURATIONS}
        customInput={customDuration}
        handleCustomInput={setCustomDuration}
         > 
        </LabelInput>

      {/* Stake */}
      <Text style={styles.label}>Stake Amount (SOL)</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter stake amount"
        placeholderTextColor="#999"
        keyboardType="numeric"
        value={stake}
        onChangeText={setStake}
      />




      {/* Submit Button */}
      <View style={{marginTop: 28}}>

      <Button 
      variant={VARIANT.PRIMARY}
      buttonText="Create Goal"
      route="/(tab)/create-commitment"
      onClick={() => {}}
      className="mt-8 py-5">
      </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#121212",
    flexGrow: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    color: "#ccc",
    marginBottom: 8,
    marginTop: 15,
  },
  input: {
    backgroundColor: "#1e1e1e",
    padding: 14,
    borderRadius: 10,
    color: "#fff",
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#2c2c2c",
  },
  optionContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  optionButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#444",
    marginBottom: 10,
  },
  selectedOption: {
    backgroundColor: "#4CAF50",
    borderColor: "#4CAF50",
  },
  optionText: {
    color: "#ccc",
    fontSize: 14,
  },
  selectedOptionText: {
    color: "#fff",
    fontWeight: "600",
  },
  submitButton: {
    marginTop: 30,
    backgroundColor: "#4CAF50",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  submitText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});