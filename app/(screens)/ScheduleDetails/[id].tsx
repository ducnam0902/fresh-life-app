import { View, Text, Pressable } from "react-native";
import React, { useEffect, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import styles from "@/styles/scheduleDetails.style";
import ModalHeader from "@/components/ModalHeader";
import BaseLayoutModal from "@/components/BaseLayoutModal";
import { COLORS } from "@/constants/color";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useLoadingStore } from "@/store/loadingStore";
import Toast from "react-native-toast-message";
import scheduleServices from "@/services/scheduleServices";
import { Schedules } from "@/utils/scheduleUtils";
import {
  getPriorityColor,
  getTagColor,
  repeatOptions,
} from "@/utils/tasksUtils";

const ScheduleDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { setLoading } = useLoadingStore();
  const router = useRouter();
  const [schedule, setSchedule] = useState<Schedules>({
    id: 0,
    created_at: "",
    priority: "",
    tag: "",
    expected_time: "",
    date_start: "",
    repeat_type: "",
    user_id: 0,
    schedule_name: "",
    repeat_details: "",
  });

  const fetchScheduleDetails = async () => {
    try {
      setLoading(true);
      if (!id) {
        Toast.show({
          type: "error",
          text1: "Error",
          text2: "Schedule ID not found",
        });
        router.back();
        return;
      }
      const data = await scheduleServices.fetchScheduleById(Number(id));
      setSchedule(data);
    } catch (error) {
      console.error("Error fetching task details:", error);
      Toast.show({
        type: "error",
        text1: "Error",
        text2: "Failed to load task details",
      });
      router.back();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchScheduleDetails();
  }, [id]);

  return (
    <View style={styles.container}>
      <BaseLayoutModal>
        <View>
          <ModalHeader
            title="Schedule Details"
            onCancel={() => router.back()}
          />
          <View style={styles.recurrenceTagContainer}>
            <View>
              <Text style={styles.recurrenceTitle}>RECURRENCE</Text>
              <Text style={styles.recurrenceText}>{schedule.repeat_type}</Text>
            </View>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{schedule.tag}</Text>
            </View>
          </View>

          {/* Title and Priority */}
          <View style={styles.titleContainer}>
            <Text style={styles.title}>{schedule.schedule_name}</Text>
            <Text
              style={[
                styles.priority,
                { color: getPriorityColor(schedule.priority) },
              ]}
            >
              {schedule.priority}
            </Text>
          </View>

          {/* Time and Start Date */}
          <View style={styles.infoContainer}>
            <View style={styles.infoBox}>
              <Ionicons
                name="time-outline"
                size={20}
                color={COLORS.colors.primary}
              />
              <Text style={styles.infoTitle}>Time</Text>
              <Text style={styles.infoText}>{schedule.expected_time}</Text>
            </View>
            <View style={styles.infoBox}>
              <MaterialCommunityIcons
                name="calendar-outline"
                size={20}
                color={COLORS.colors.primary}
              />
              <Text style={styles.infoTitle}>Start Date</Text>
              <Text style={styles.infoText}>{schedule.date_start}</Text>
            </View>
          </View>

          {/* Schedule Rule */}
          <View style={styles.ruleContainer}>
            <MaterialCommunityIcons
              name="repeat"
              size={20}
              color={COLORS.colors.primary}
            />
            <View style={styles.ruleTextContainer}>
              <Text style={styles.notificationText}>Schedule Rule</Text>
              <Text style={styles.ruleText}>
                Repeat every {schedule.repeat_details}
                {schedule.repeat_type === repeatOptions[0] && " days"}
                {schedule.repeat_type === repeatOptions[2] && " th"}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <Pressable
            style={styles.editButton}
            // onPress={handleToggleComplete}
          >
            <Text style={styles.editButtonText}>Edit Schedule</Text>
          </Pressable>
          <Pressable
            style={styles.deleteButton}
            // onPress={handleToggleComplete}
          >
            <Text style={styles.deleteButtonText}>Delete Schedule</Text>
          </Pressable>
        </View>
      </BaseLayoutModal>
    </View>
  );
};

export default ScheduleDetails;
