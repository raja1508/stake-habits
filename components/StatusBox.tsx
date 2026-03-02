import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'
import {useRouter} from "expo-router"
import Button, { VARIANT } from './Button'

interface StatusBoxProps {
  status: "Active" | "Completed" ,
  commitments: Commitments[]
}

interface Commitments {
            id: number,
            goal: string,
            duration: number,
            progress: number,
            stake: number,
            frequency: string,
            result?: string
          }

const StatusBox = ({commitments, status}: StatusBoxProps) => {
    const router = useRouter();
    return (
    <>
    {/* ---------------- Commitments ---------------- */}
    
    {commitments.map((item) => (
    <View key={item.id} style={styles.commitmentBox}>
        <Text style={styles.commitmentTitle}>{item.goal}</Text>

        <Text style={styles.commitmentText}>
        Duration:{" "}
        <Text style={styles.highlightText}>
            {item.duration} days
        </Text>
        </Text>

        <Text style={styles.commitmentText}>
        Progress:{" "}
        <Text style={styles.highlightText}>
            {item.progress} / {item.duration} days
        </Text>
        </Text>

        <Text style={styles.commitmentText}>
        Frequency:{" "}
        <Text style={styles.highlightText}>
            {item.frequency}
        </Text>
        </Text>

        {status === "Completed" ? (
          <>
          <Text style={styles.commitmentText}>
            Result:{" "}
            <Text
              style={[
                styles.highlightText,
                item.result === "Failed" && styles.failedText,
              ]}
            >
              {item.result}
            </Text>
          </Text>
          </>
        ): null}

        <Text style={styles.commitmentText}>
        Stake:{" "}
        <Text style={styles.highlightText}>
            {item.stake} SOL
        </Text>
        </Text>

        <TouchableOpacity
        style={status === "Active" ? styles.submitButton
          : styles.resolveButton
        }
        onPress={() => router.push("../submit-checkins/1")}
        >
        <Text style={styles.submitText}>
        {
        status === "Active" ? 
        "Submit Proof": 
        "Resolve Commitment"
        }
        </Text>
        </TouchableOpacity>
    </View>
    ))}
    </>
  )
}

export default StatusBox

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
    sectionTitle: {
      fontSize: 18,
      color: "#4CAF50",
      marginTop: 20,
      marginBottom: 10,
      fontWeight: "600",
    },
    commitmentBox: {
      backgroundColor: "#1e1e1e",
      padding: 16,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: "#2c2c2c",
      marginBottom: 15,
    },
    commitmentTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: "#fff",
      marginBottom: 8,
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
    failedText: {
      color: "#F44336",
    },
    submitButton: {
      marginTop: 12,
      backgroundColor: "#4CAF50",
      padding: 12,
      borderRadius: 10,
      alignItems: "center",
    },
    resolveButton: {
      marginTop: 12,
      backgroundColor: "#2196F3",
      padding: 12,
      borderRadius: 10,
      alignItems: "center",
    },
    submitText: {
      color: "#fff",
      fontSize: 14,
      fontWeight: "bold",
    },
  });