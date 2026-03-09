import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Gradient } from "../gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ConversationResponse } from "@/utils/types";
import Button from "../Button";


export default function SummaryScreen() {
  const { conversationId } = useLocalSearchParams();
  const [conversation, setConversation] = useState<ConversationResponse>();
  const router = useRouter()

  useEffect(() => {
    getSummary();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function getSummary() {
    const id = Array.isArray(conversationId) ? conversationId[0] : conversationId;
    if (!id) return;
    try {
      const response = await fetch(
        `${process.env.EXPO_PUBLIC_BASE_URL}/api/conversation?conversationId=${id}`
      );
      if (!response.ok) {
        console.error('[SummaryScreen] API error:', response.status, await response.text());
        return;
      }
      const data: { conversation: ConversationResponse } = await response.json();
      setConversation(data.conversation);
    } catch (e) {
      console.error('[SummaryScreen] Failed to fetch summary:', e);
    }
  }


  return (
    <>
      <Gradient position="bottom" isSpeaking={false} />
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 16 }}
        contentInsetAdjustmentBehavior="automatic"
      >
        {conversation?.status !== "done" && (
          <View style={{ gap: 16, paddingBottom: 16 }}>
            <Text style={styles.title}>We are processing your call...</Text>
            <Text style={styles.subtitle}>This may take a few minutes.</Text>
            <Text style={styles.subtitle}>
              Current Status: {conversation?.status}
            </Text>
            <Button onPress={getSummary}>Refresh</Button>
          </View>
        )}

        {conversation?.status === "done" && (
          <View style={{ gap: 16, paddingBottom: 16 }}>
            <Text style={styles.caption}>
              {conversationId}
            </Text>
            <Text style={styles.title}>
              {conversation?.analysis?.call_summary_title}
            </Text>
            <Text style={styles.subtitle}>
              {conversation?.analysis?.transcript_summary.trim()}
            </Text>

            <Text style={styles.title}>Stats</Text>
            <Text style={styles.subtitle}>
              {conversation?.metadata?.call_duration_secs} seconds
            </Text>
            <Text style={styles.subtitle}>
              {conversation?.metadata?.cost} tokens
            </Text>
            <Text style={styles.subtitle}>
              {new Date(
                conversation?.metadata.start_time_unix_secs! * 1000
              ).toLocaleString()}
            </Text>

            <Text style={styles.title}>Transcript</Text>
            <Text style={styles.subtitle}>
              {conversation?.transcript?.map((t) => t.message).join("\n")}
            </Text>
          </View>
        )}

        <View style={{ alignItems: "center" }}>
          <Button onPress={() => router.dismissAll()}>Save & Continue</Button>
        </View>
      </ScrollView>
    </>
  )
}

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 16,
  },
  caption: {
    fontSize: 12,
    color: "gray",
  }
})