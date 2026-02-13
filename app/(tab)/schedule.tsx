import Header from "@/components/Header";
import Title from "@/components/Title";
import { COLORS } from "@/constants/color";
import scheduleServices from "@/services/scheduleServices";
import { useAuthStore } from "@/store/authStore";
import { useLoadingStore } from "@/store/loadingStore";
import styles from "@/styles/schedule.style";
import { Schedules } from "@/utils/scheduleUtils";
import { getPriorityColor } from "@/utils/tasksUtils";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";

export default function ScheduleScreen() {
  const router = useRouter();
  const { userInfo } = useAuthStore();
  const { setLoading } = useLoadingStore();
  const [schedules, setSchedules] = useState<Schedules[]>([]);

  const fetchSchedules = async () => {
    try {
      setLoading(true);
      const data = await scheduleServices.fetchSchedules(userInfo?.id ?? -1);

      setSchedules(data || []);
    } catch (error) {
      console.error("Error fetching schedules:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchedules();
  }, []);
  const renderScheduleCard = (itemData: any) => {
    const item = itemData.item;

    const { schedule_name, tag, priority, expected_time, repeat_type } = item;

    const handleViewDetails = (id: string) => {
      router.push({
        pathname: "/(screens)/ScheduleDetails/[id]",
        params: { id },
      });
    };

    return (
      <Pressable style={styles.card} onPress={() => handleViewDetails(item.id)}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>{schedule_name}</Text>
          <View style={styles.tagContainer}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        </View>

        <View style={styles.groupItem}>
          <View style={styles.infoRow}>
            <Ionicons
              name="time-outline"
              size={16}
              color={COLORS.colors.text.secondary}
            />
            <Text style={styles.infoText}>{expected_time}</Text>
          </View>
          <Text style={[styles.priorityText, { color: getPriorityColor(priority) }]}>
            {priority}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <MaterialCommunityIcons
            name="repeat"
            size={16}
            color={COLORS.colors.primary}
          />
          <Text style={[styles.infoText, { color: COLORS.colors.primary }]}>
            {repeat_type}
          </Text>
        </View>
      </Pressable>
    );
  };

  const ListHeaderComponent = () => (
    <View>
      <Header link="/(modal)/addSchedule" />
      <Title title="Active Schedule" />
      {/* SUMMARY CARD */}
      <View style={styles.summaryCard}>
        <View>
          <Text style={styles.summaryLabel}>TOTAL RUNNING SCHEDULES</Text>
          <View style={styles.activeCountRow}>
            <Text style={styles.activeNumber}>{schedules.length}</Text>
            <Text style={styles.activeText}>active</Text>
          </View>
        </View>
        <View style={styles.summaryIconContainer}>
          <MaterialCommunityIcons
            name="calendar-refresh"
            size={32}
            color={COLORS.colors.primary}
          />
        </View>
      </View>
      <Title title="Recurring" />
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={schedules}
        renderItem={renderScheduleCard}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={<ListHeaderComponent />}
      />
    </View>
  );
}
