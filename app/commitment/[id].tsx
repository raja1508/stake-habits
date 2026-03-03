import { View, Text, KeyboardAvoidingView, 
    Platform, TextInput, TouchableOpacity, 
  StyleSheet,
  ScrollView} from 'react-native'
  import React, { useState } from 'react'
  import { SafeAreaView } from 'react-native-safe-area-context'
  import Button, { VARIANT } from '@/components/Button';
  
  
  const Upload = () => {
    const [goalType, setGoalType] = useState("Workout");
    const [customGoal, setCustomGoal] = useState("");
    const [frequency, setFrequency] = useState("Day");
    const [duration, setDuration] = useState("");
    const [stake, setStake] = useState("");
    const [proofSubmitted, setProofSubmitted] = useState(false);
    const [daysCompleted, setDaysCompleted] = useState(3); // mock
    const [checkinsDoneThisPeriod, setCheckinsDoneThisPeriod] = useState(1); 
    
  
    return (
    <ScrollView contentContainerStyle={styles.container}>
  
        {/* Commitment Details Box */}
        <View style={styles.commitmentBox}>
            <Text style={styles.commitmentTitle}>Your Commitment</Text>
        
            <Text style={styles.commitmentText}>
            Goal:{" "}
            <Text style={styles.highlightText}>
                {goalType === "Custom"
                ? customGoal || "Not specified"
                : goalType}
            </Text>
            </Text>
        
            <Text style={styles.commitmentText}>
            Frequency:{" "}
            <Text style={styles.highlightText}>
                {frequency || "Not specified"}
            </Text>
            </Text>
        
            <Text style={styles.commitmentText}>
            Duration:{" "}
            <Text style={styles.highlightText}>
                {duration ? `${duration} days` : "Not specified"}
            </Text>
            </Text>
        
            <Text style={styles.commitmentText}>
            Stake:{" "}
            <Text style={styles.highlightText}>
                {stake ? `${stake} SOL` : "Not specified"}
            </Text>
            </Text>
            {/* -------- STATUS SECTION -------- */}
        
        <View style={styles.statusDivider} />
        
        <Text style={styles.commitmentTitle}>Status</Text>
        
        <Text style={styles.commitmentText}>
            Progress:{" "}
            <Text style={styles.highlightText}>
            {duration
                ? `${daysCompleted} / ${duration} days`
                : "0 / 0 days"}
            </Text>
        </Text>
        
        <Text style={styles.commitmentText}>
            Remaining:{" "}
            <Text style={styles.highlightText}>
            {duration
                ? `${Math.max(4, 0)} days left`
                : "Not started"}
            </Text>
        </Text>
        
        <Text style={styles.commitmentText}>
            Check-ins This {frequency}:{" "}
            <Text style={styles.highlightText}>
            {checkinsDoneThisPeriod} completed
            </Text>
        </Text>
        
        <Text style={styles.commitmentText}>
            Required Per {frequency}:{" "}
            <Text style={styles.highlightText}>
            3 times
            </Text>
        </Text>
        
        
        {/* warning section */}
            {!duration || !stake ? (
            <Text style={styles.warningText}>
                ⚠ Please complete all fields to activate commitment
            </Text>
            ) : (
            <Text style={styles.successText}>
                ✓ Commitment Active
            </Text>
            )}
        </View>
        
            {/* Submit Proof Button */}
            <View style={{marginTop: 28}}>
                    <Button
                    variant={VARIANT.PRIMARY}
                    // buttonText={proofSubmitted ? "Proof Submitted ✓" : "Submit Proof"}
                    buttonText='Submit Proof'
                    className='mt-10 py-5'
                    route='/(tab)'
                    >
                
                    </Button>
            </View>
  
    </ScrollView>
  
    )
  }
  
  
  export default Upload
  
  const styles = StyleSheet.create({
    container: {
      padding: 20,
      backgroundColor: "#121212",
      flexGrow: 1,
    },
    commitmentBox: {
      backgroundColor: "#1e1e1e",
      padding: 16,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: "#2c2c2c",
      marginTop: 15,
    },
    
    commitmentTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: "#fff",
      marginBottom: 10,
    },
    
    commitmentText: {
      color: "#ccc",
      fontSize: 14,
      marginBottom: 6,
    },
    
    highlightText: {
      color: "#4CAF50",
      fontWeight: "600",
    },
    
    warningText: {
      color: "#FF9800",
      marginTop: 10,
      fontSize: 13,
    },
    
    successText: {
      color: "#4CAF50",
      marginTop: 10,
      fontSize: 13,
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
    title: {
      fontSize: 24,
      fontWeight: "bold",
      color: "#fff",
      marginBottom: 20,
    },
    statusDivider: {
      height: 1,
      backgroundColor: "#2c2c2c",
      marginVertical: 12,
    },
  })