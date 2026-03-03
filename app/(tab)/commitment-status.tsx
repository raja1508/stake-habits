import React from "react";
import {
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";

import {useRouter} from "expo-router"
import StatusBox from "@/components/StatusBox";


export default function CommitmentsScreen() {
    const router = useRouter()
  const activeCommitments = [
    {
      id: 1,
      goal: "Workout",
      duration: 30,
      progress: 3,
      stake: 1.5,
      frequency: "3 times per Week",
    },
    {
      id: 2,
      goal: "Coding",
      duration: 14,
      progress: 5,
      stake: 2,
      frequency: "5 days per Week",
    },
  ];

  const completedCommitments = [
    {
      id: 3,
      goal: "Meditation",
      duration: 21,
      progress: 21,
      stake: 1,
      frequency: "1 time per Day",
      result: "Success",
    },
    {
      id: 4,
      goal: "Study",
      duration: 10,
      progress: 10,
      stake: 0.8,
      frequency: "2 times per Day",
      result: "Failed",
    },
  ];



  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Your Commitments</Text>

      {/* ---------------- ACTIVE ---------------- */}
      <Text style={styles.sectionTitle}>Active</Text>

      <StatusBox commitments={activeCommitments}
      status="Active"></StatusBox>

      {/* ---------------- COMPLETED ---------------- */}
      <Text style={styles.sectionTitle}>Completed</Text>

      <StatusBox commitments={completedCommitments}
      status="Completed">
      </StatusBox>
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
    sectionTitle: {
      fontSize: 18,
      color: "#4CAF50",
      marginTop: 20,
      marginBottom: 10,
      fontWeight: "600",
    }
  
  });