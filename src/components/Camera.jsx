import { CameraView } from "expo-camera";
import { useRef, useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";

export default function Camera() {
  const cameraRef = useRef(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [photo, setPhoto] = useState(null);

  const TakePicture = async () => {
    const photo = await cameraRef.current.takePictureAsync({ quality: 0.5 });
    setPhoto(photo.uri);
  };

  const startRecording = async () => {
    try {
      setIsRecording(true);
      await cameraRef.current.recordAsync({ quality: "720p" });
    } catch (error) {
      Alert.alert("Recording failed", error?.message ?? "Please try again.");
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    cameraRef.current.stopRecording();
    setIsRecording(false);
  };

  if (!isCameraOpen) {
    return (
      <Pressable
        onPress={() => setIsCameraOpen(true)}
        style={({ pressed }) => [
          styles.openButton,
          pressed && styles.pressedButton,
        ]}
      >
        <Text style={styles.recordButtonText}>OPEN CAMERA</Text>
      </Pressable>
    );
  }

  return (
    <View style={styles.frame}>
      <CameraView
        ref={cameraRef}
        mute={true}
        facing="front"
        style={styles.preview}
      />
      <View pointerEvents="none" style={styles.liveBadge}>
        <View style={styles.liveDot} />
        <Text style={styles.liveText}>LIVE</Text>
      </View>
      <View style={styles.buttonRow}>
        <Pressable
          onPress={TakePicture}
          style={({ pressed }) => [
            styles.recordButton,
            pressed && styles.pressedButton,
          ]}
        >
          <Text style={styles.recordButtonText}>TAKE PICTURE</Text>
        </Pressable>
        <Pressable
          onPress={isRecording ? stopRecording : startRecording}
          style={({ pressed }) => [
            styles.recordButton,
            isRecording && styles.stopButton,
            pressed && styles.pressedButton,
          ]}
        >
          {!isRecording && (
            <Pressable
              onPress={() => setIsCameraOpen(false)}
              style={styles.closeButton}
            >
              <Text style={styles.recordButtonText}>CLOSE</Text>
            </Pressable>
          )}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    width: "100%",
    maxWidth: 300,
    height: 400,
    alignSelf: "center",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(217,143,107,0.75)",
    overflow: "hidden",
    backgroundColor: "#000",
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 7,
  },

  preview: {
    ...StyleSheet.absoluteFill,
  },

  liveBadge: {
    position: "absolute",
    top: 14,
    left: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: "rgba(23,15,12,0.78)",
    borderWidth: 1,
    borderColor: "rgba(217,143,107,0.4)",
  },

  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#e56b55",
  },

  liveText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
  },

  buttonRow: {
    position: "absolute",
    bottom: 16,
    left: 10,
    right: 10,
    flexDirection: "row",
    gap: 8,
  },

  recordButton: {
    flex: 1,
    minHeight: 46,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
    borderRadius: 24,
    backgroundColor: "rgba(23,15,12,0.9)",
    borderWidth: 1,
    borderColor: "rgba(217,143,107,0.8)",
  },

  stopButton: {
    backgroundColor: "#a83f35",
    borderColor: "#ef7868",
  },

  pressedButton: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },

  recordButtonText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.6,
  },
});
