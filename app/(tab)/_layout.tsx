import { Tabs } from "expo-router";
import { MaterialIcons, FontAwesome6 } from "@expo/vector-icons";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor: "#4CAF50",
        tabBarInactiveTintColor: "#777",

        tabBarStyle: {
          backgroundColor: "#1e1e1e",
          borderTopColor: "#2c2c2c",
          borderTopWidth: 1,
        //   height: 65,
          height: 80,       
          paddingBottom: 8,
          paddingTop: 8,
        //   marginBottom: 8
        },

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
      }}
    >
      {/* HOME */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ size, color }) => (
            <MaterialIcons name="dashboard" size={size} color={color} />
          ),
        }}
      />

      {/* CREATE */}
      <Tabs.Screen
        name="create-commitment"
        options={{
          title: "Create",
          tabBarIcon: ({ size, color }) => (
            <MaterialIcons name="add-circle-outline" size={size} color={color} />
          ),
        }}
      />

      {/* SUBMIT */}
      {/* <Tabs.Screen
        name="submit-checkins"
        options={{
          title: "Submit",
          tabBarIcon: ({ size, color }) => (
            <FontAwesome6 name="circle-check" size={size} color={color} />
          ),
        }}
      /> */}

      {/* COMMITMENTS */}

        <Tabs.Screen
        name="commitment-status"
        options={{
            title: "Stakes",
            tabBarIcon: ({ size, color }) => (
            <FontAwesome6 name="bullseye" size={size} color={color} />
            ),
        }}
/>

      {/* PROFILE */}
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ size, color }) => (
            <MaterialIcons name="account-circle" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}