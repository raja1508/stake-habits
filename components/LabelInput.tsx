import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";


interface LabelInputProps {
    label: string,
    INPUT_TYPES : string[],
    inputType: string,
    handleInput: (input: string) => void,
    customInput: string,
    handleCustomInput: (input: string) => void,
    placeholder: string,
}

const LabelInput = (
{
    INPUT_TYPES,
    label,
    handleInput, 
    inputType,
    customInput,
    handleCustomInput,
    placeholder
}: LabelInputProps) => {
  return (
    <>
        {/* Input Type */}
        <Text style={styles.label}>{label}</Text>
        <View style={styles.optionContainer}>
        {INPUT_TYPES.map((type) => (
            <TouchableOpacity
            key={type}
            style={[
                styles.optionButton,
                inputType === type && styles.selectedOption,
            ]}
            onPress={() => handleInput(type)}
            >
            <Text
                style={[
                styles.optionText,
                inputType === type && styles.selectedOptionText,
                ]}
            >
                {type}
            </Text>
            </TouchableOpacity>
        ))}
        </View>

        {/* Custom Input */}
        {inputType === "Custom" && (
        <TextInput
            style={styles.input}
            placeholder={placeholder}
            placeholderTextColor="#999"
            value={customInput}
            onChangeText={handleCustomInput}
        />
        )}
    </>
  )
}

export default LabelInput


const styles = StyleSheet.create({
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