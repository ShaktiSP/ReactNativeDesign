import React, { useState } from "react";
import { Picker } from "@react-native-picker/picker";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

export default function OneScreen() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [gender, setGender] = useState("");
  const [relationshipWithChild, setRelationshipWithChild] = useState("");

  const handleNextPress = () => {
    if (!fullName || !email || !dateOfBirth || !gender || !relationshipWithChild) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert("Error", "Please enter a valid email address");
      return;
    }

    Alert.alert("Success", "Your information has been saved!");
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "android" ? "padding" : "height"}
    >
      {/* Scrollable Content */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerContainer}>
          <Text style={styles.headerText}>Tell Us</Text>
          <View style={styles.highlightBox}>
            <Text style={styles.highlightText}>About You</Text>
          </View>
        </View>

        <Text style={styles.descriptionText}>
          We'll use this info to personalize your account and connect your family.
        </Text>

        {/* User Name */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>User Name</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Enter your full name"
            placeholderTextColor="#999"
            value={fullName}
            onChangeText={setFullName}
          />
        </View>

        {/* Email */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Enter your email"
            placeholderTextColor="#999"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
        </View>

        {/* DOB + Gender */}
        <View style={styles.rowContainer}>
          <View style={[styles.inputGroup, styles.halfWidth]}>
            <Text style={styles.label}>Date of Birth</Text>
            <TextInput
              style={styles.textInput}
              placeholder="YY/MM/DD"
              placeholderTextColor="#999"
              value={dateOfBirth}
              onChangeText={setDateOfBirth}
            />
          </View>

          <View style={[styles.inputGroup, styles.halfWidth]}>
            <Text style={styles.label}>Gender</Text>
            <View style={styles.pickerContainer}>
              <Picker selectedValue={gender} onValueChange={setGender}>
                <Picker.Item label="Select" value="" />
                <Picker.Item label="Male" value="male" />
                <Picker.Item label="Female" value="female" />
                <Picker.Item label="Other" value="other" />
                <Picker.Item label="Prefer not to say" value="prefer_not" />
              </Picker>
            </View>
          </View>
        </View>

        {/* Relationship */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Relation with child</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={relationshipWithChild}
              onValueChange={setRelationshipWithChild}
            >
              <Picker.Item label="Select" value="" />
              <Picker.Item label="Parent" value="parent" />
              <Picker.Item label="Guardian" value="guardian" />
              <Picker.Item label="Grandparent" value="grandparent" />
              <Picker.Item label="Teacher" value="teacher" />
              <Picker.Item label="Caregiver" value="caregiver" />
            </Picker>
          </View>
        </View>
      </ScrollView>

      {/* Fixed Bottom Section */}
      <View style={styles.bottomSection}>
        <TouchableOpacity style={styles.nextButton} onPress={handleNextPress}>
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>

        <Text style={styles.privacyText}>
          Your details stay{" "}
          <Text style={styles.privacyHighlight}>private</Text> and{" "}
          <Text style={styles.privacyHighlight}>secure</Text>.
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 160,
  },

  bottomSection: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#f9f9f9",
  },

  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  headerText: {
    fontSize: 32,
    fontWeight: "bold",
    marginRight: 10,
  },

  highlightBox: {
    borderWidth: 2,
    borderColor: "#00BFA5",
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 5,
  },

  highlightText: {
    fontSize: 18,
    fontWeight: "600",
  },

  descriptionText: {
    fontSize: 16,
    color: "#333",
    marginBottom: 25,
  },

  inputGroup: {
    marginBottom: 20,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },

  textInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: "#fff",
  },

  rowContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  halfWidth: {
    width: "48%",
  },

  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#fff",
  },

  nextButton: {
    backgroundColor: "#000",
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: "center",
    marginBottom: 10,
  },

  nextButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  privacyText: {
    fontSize: 13,
    color: "#666",
    textAlign: "center",
  },

  privacyHighlight: {
    color: "#E91E63",
    fontWeight: "600",
  },
});
