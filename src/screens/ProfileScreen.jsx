import { useState, useEffect } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useCameraPermissions } from "expo-camera";
import DeleteModal from "../components/SignOutModal";
import Camera from "../components/Camera";
import { authApi } from "../backend";

const BG = "#170f0c";
const DANGER = "#d98f6b";

export default function ProfileScreen({ navigation }) {
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [photo, setPhoto] = useState(null);
  const [permission, requestPermission] = useCameraPermissions();

  const handleLogout = async () => {
    setLoading(true);
    try {
      await authApi.logoutUser();
    } catch (error) {
      Alert.alert("Action failed", error?.message ?? "Please try again.");
    } finally {
      setConfirmVisible(false);
      setLoading(false);
      navigation.reset({
        index: 0,
        routes: [{ name: "Home" }],
      });
    }
  };

  return (
    <View style={styles.screen}>
      <Image
        source={require("../../img/ProfileScreen.jpg")}
        contentFit="cover"
        style={StyleSheet.absoluteFill}
      />

      <LinearGradient
        colors={[
          "rgba(23,15,12,0.30)",
          "rgba(23,15,12,0.20)",
          "rgba(23,15,12,0.40)",
          "rgba(23,15,12,0.82)",
          BG,
        ]}
        locations={[0, 0.35, 0.58, 0.85, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Sign Out */}
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.cameraCard}>
          <View style={styles.cameraHeader}>
            <Ionicons name="camera-outline" size={18} color={DANGER} />
            <Text style={styles.cameraKicker}>CAMERA</Text>
          </View>

          {permission === null && (
            <ActivityIndicator color={DANGER} size="large" />
          )}

          {permission && !permission.granted && (
            <View style={styles.permissionContent}>
              <Text style={styles.cameraMessage}>
                We need your permission to show the camera.
              </Text>
              <Pressable
                onPress={requestPermission}
                style={({ pressed }) => [
                  styles.permissionButton,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.permissionButtonText}>
                  GRANT CAMERA PERMISSION
                </Text>
              </Pressable>
            </View>
          )}

          {permission?.granted && (
            <View style={styles.cameraContent}>
              <Text style={styles.cameraMessage}>
                Camera permission granted! You can now track your progress by
                taking pictures of your body.
              </Text>
              <Camera onPhotoTaken={setPhoto} />
            </View>
          )}
        </View>

        {photo && (
          <View style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <Ionicons name="images-outline" size={18} color={DANGER} />
              <Text style={styles.progressTitle}>
                {`Your Progress on ${new Date().toLocaleDateString()}`}
              </Text>
            </View>
            <Image
              source={{ uri: photo }}
              contentFit="cover"
              style={styles.progressImage}
            />
          </View>
        )}

        <View style={styles.dangerCard}>
          <View style={styles.dangerHeader}>
            <View style={styles.dangerIcon}>
              <Ionicons name="log-out-outline" size={18} color={DANGER} />
            </View>

            <Text style={styles.dangerKicker}>SIGN OUT</Text>
          </View>

          <Text style={styles.dangerText}>
            You are about to sign out of your account. You can log back in
            anytime to access your workouts and personal data.
          </Text>

          <Pressable
            onPress={() => setConfirmVisible(true)}
            style={({ pressed }) => [
              styles.deleteButton,
              pressed && styles.pressed,
            ]}
          >
            <Ionicons name="log-out-outline" size={18} color={DANGER} />
            <Text style={styles.deleteText}>SIGN OUT</Text>
          </Pressable>
        </View>
      </ScrollView>

      <DeleteModal
        confirmVisible={confirmVisible}
        setConfirmVisible={setConfirmVisible}
        onConfirm={handleLogout}
        loading={loading}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  content: {
    flexGrow: 1,
    justifyContent: "flex-end",
    gap: 16,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 28,
  },

  cameraCard: {
    gap: 18,
    padding: 20,
    borderRadius: 22,
    backgroundColor: "rgba(23,15,12,0.88)",
    borderWidth: 1,
    borderColor: "rgba(217,143,107,0.35)",
  },

  cameraHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  cameraKicker: {
    fontFamily: "OpenSans_600SemiBold",
    fontSize: 12,
    letterSpacing: 2.5,
    color: DANGER,
  },

  permissionContent: {
    alignItems: "center",
    gap: 20,
    paddingVertical: 8,
  },

  cameraContent: {
    alignItems: "center",
    gap: 16,
  },

  progressCard: {
    alignItems: "center",
    gap: 16,
    marginTop: 4,
    padding: 18,
    borderRadius: 22,
    backgroundColor: "rgba(23,15,12,0.88)",
    borderWidth: 1,
    borderColor: "rgba(217,143,107,0.35)",
  },

  progressHeader: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  progressTitle: {
    flexShrink: 1,
    fontFamily: "OpenSans_600SemiBold",
    fontSize: 15,
    textAlign: "center",
    color: "#f4e8e1",
  },

  progressImage: {
    width: 200,
    height: 300,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(217,143,107,0.45)",
  },

  cameraMessage: {
    fontFamily: "OpenSans_400Regular",
    fontSize: 14,
    lineHeight: 22,
    textAlign: "center",
    color: "#d8cbc4",
  },

  permissionButton: {
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
    borderRadius: 15,
    backgroundColor: "rgba(217,143,107,0.16)",
    borderWidth: 1,
    borderColor: "rgba(217,143,107,0.55)",
  },

  permissionButtonText: {
    fontFamily: "Oswald_600SemiBold",
    fontSize: 15,
    letterSpacing: 1,
    color: DANGER,
  },

  dangerCard: {
    gap: 18,
    padding: 22,
    borderRadius: 22,
    backgroundColor: "rgba(23,15,12,0.88)",
    borderWidth: 1,
    borderColor: "rgba(217,143,107,0.35)",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },

  dangerHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  dangerIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(217,143,107,0.13)",
    borderWidth: 1,
    borderColor: "rgba(217,143,107,0.18)",
  },

  dangerKicker: {
    fontFamily: "OpenSans_600SemiBold",
    fontSize: 12,
    letterSpacing: 2.5,
    color: DANGER,
  },

  dangerText: {
    fontFamily: "OpenSans_400Regular",
    fontSize: 14,
    lineHeight: 22,
    color: "#d8cbc4",
  },

  deleteButton: {
    height: 54,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    borderRadius: 15,
    borderWidth: 1.5,
    borderColor: "rgba(217,143,107,0.55)",
    backgroundColor: "rgba(217,143,107,0.09)",
  },

  deleteText: {
    fontFamily: "Oswald_600SemiBold",
    fontSize: 16,
    letterSpacing: 2,
    color: DANGER,
  },

  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
});
