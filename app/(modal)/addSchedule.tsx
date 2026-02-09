import {
  View,
  Text,
  TextInput,
  Pressable,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";
import styles from "@/styles/addSchedule.style";
import { useRouter } from "expo-router";
import ModalHeader from "@/components/ModalHeader";
import { Controller, useForm } from "react-hook-form";
import moment from "moment";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS } from "@/constants/color";
import DateTimePicker from "@react-native-community/datetimepicker";
import { ScrollView } from "react-native-gesture-handler";
import BaseLayoutModal from "@/components/BaseLayoutModal";
import {
  daysOfWeek,
  priorityOptions,
  repeatOptions,
  tagOptions,
} from "@/utils/tasksUtils";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLoadingStore } from "@/store/loadingStore";
import { useAuthStore } from "@/store/authStore";
import scheduleServices from "@/services/scheduleServices";
import Toast from "react-native-toast-message";

// Zod validation schema
const scheduleSchema = z.object({
  scheduleName: z
    .string()
    .min(1, "Schedule name is required")
    .min(3, "Schedule name must be at least 3 characters"),
  tag: z.enum(tagOptions),
  priority: z.enum(priorityOptions),
  startDate: z
    .string()
    .refine(
      (val) => !val || /^\d{2}\-\d{2}\-\d{4}$/.test(val),
      "Due date must be in DD-MM-YYYY format",
    )
    .refine((val) => {
      if (!val) return true;
      const [day, month, year] = val.split("-").map(Number);
      const date = new Date(year, month - 1, day);
      return (
        date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day
      );
    }, "Please enter a valid date"),
  expectedTime: z.string(),
  repeatType: z.enum(repeatOptions),
  repeatDetails: z.string(),
});

export type ScheduleFormData = z.infer<typeof scheduleSchema>;

const AddSchedule = () => {
  const router = useRouter();
  const { setLoading } = useLoadingStore();
  const { userInfo } = useAuthStore();
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    getValues,
    setValue,
  } = useForm<ScheduleFormData>({
    resolver: zodResolver(scheduleSchema),
    defaultValues: {
      scheduleName: "",
      tag: tagOptions[0],
      priority: priorityOptions[1],
      startDate: moment().format("DD-MM-YYYY"),
      expectedTime: "20:00",
      repeatType: repeatOptions[0],
      repeatDetails: "1",
    },
  });

  const handleDateChange = (event: any, selectedDate: any) => {
    if (event.type === "dismissed") {
      setShowDatePicker(false);
      return;
    }

    if (selectedDate) {
      const day = String(selectedDate.getDate()).padStart(2, "0");
      const month = String(selectedDate.getMonth() + 1).padStart(2, "0");
      const year = selectedDate.getFullYear();
      const formattedDate = `${day}-${month}-${year}`;
      setValue("startDate", formattedDate);
    }
    setShowDatePicker(false);
  };

  const handleTimeChange = (event: any, selectedTime: any) => {
    if (event.type === "dismissed") {
      setShowTimePicker(false);
      return;
    }

    if (selectedTime) {
      const hours = String(selectedTime.getHours()).padStart(2, "0");
      const minutes = String(selectedTime.getMinutes()).padStart(2, "0");
      const formattedTime = `${hours}:${minutes}`;
      setValue("expectedTime", formattedTime);
    }
    setShowTimePicker(false);
  };

  const onSubmit = async (data: ScheduleFormData) => {
    try {
      setLoading(true);
      const res = await scheduleServices.createSchedule({
        user_id: userInfo?.id ?? 0,
        ...data,
      });

      if (res.length > 0) {
        reset();
        router.replace("/(tab)/schedule");
        Toast.show({
          type: "success",
          text1: "Success",
          text2: "Schedule added successfully!",
        });
      }
    } catch (error) {
      console.error("Error submitting schedule:", error);
      Toast.show({
        type: "error",
        text1: "Error",
        text2: "An unexpected error occurred",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    router.back();
    reset();
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <BaseLayoutModal>
        <ModalHeader onCancel={handleCancel} title="Create Schedule" />
        <View style={styles.formModal}>
          {/* Schedule Name Input */}
          <View style={styles.formSection}>
            <Text style={styles.sectionLabel}>SCHEDULE NAME</Text>
            <Controller
              control={control}
              name="scheduleName"
              render={({ field: { onChange, onBlur, value } }) => (
                <>
                  <TextInput
                    style={styles.input}
                    placeholder="e.g. Morning Workout"
                    placeholderTextColor={COLORS.colors.text.secondary}
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                  />
                  {errors.scheduleName && (
                    <Text style={styles.errorText}>
                      {errors.scheduleName.message}
                    </Text>
                  )}
                </>
              )}
            />
          </View>

          {/* Category Selection */}
          <View style={styles.formSection}>
            <Text style={styles.sectionLabel}>CATEGORY</Text>
            <Controller
              control={control}
              name="tag"
              render={({ field: { onChange, value } }) => (
                <View style={styles.tagButtonsContainer}>
                  {tagOptions.map((option) => (
                    <Pressable
                      key={option}
                      style={[
                        styles.tagButton,
                        value === option && styles.tagButtonSelected,
                      ]}
                      onPress={() => onChange(option)}
                    >
                      <Text
                        style={[
                          styles.tagButtonText,
                          value === option && styles.tagButtonTextSelected,
                        ]}
                      >
                        {option}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              )}
            />
          </View>

          {/* Priority Selection */}
          <View style={styles.formSection}>
            <Text style={styles.sectionLabel}>PRIORITY</Text>
            <Controller
              control={control}
              name="priority"
              render={({ field: { onChange, value } }) => (
                <View style={styles.priorityButtonsContainer}>
                  {priorityOptions.map((option) => (
                    <Pressable
                      key={option}
                      style={[
                        styles.priorityButton,
                        value === option && styles.priorityButtonSelected,
                      ]}
                      onPress={() => onChange(option)}
                    >
                      <Text
                        style={[
                          styles.priorityButtonText,
                          value === option && styles.priorityButtonTextSelected,
                        ]}
                      >
                        {option}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              )}
            />
          </View>

          {/* Start Date & Expected Time */}
          <View style={styles.formSection}>
            <Text style={styles.sectionLabel}>START DATE</Text>
            <Controller
              control={control}
              name="startDate"
              render={({ field: { value } }) => (
                <Pressable
                  style={styles.datePicker}
                  onPress={() => setShowDatePicker(true)}
                >
                  <MaterialCommunityIcons
                    name="calendar"
                    size={20}
                    color={COLORS.colors.primary}
                  />
                  <Text style={styles.dateText}>
                    {value
                      ? `${moment(value, "DD-MM-YYYY").format("MMM DD, YYYY")}`
                      : "Select date"}
                  </Text>
                </Pressable>
              )}
            />
            {showDatePicker && (
              <DateTimePicker
                value={
                  getValues("startDate")
                    ? new Date(
                        getValues("startDate").split("-").reverse().join("-"),
                      )
                    : new Date()
                }
                mode="date"
                display="default"
                onChange={handleDateChange}
                minimumDate={new Date()}
              />
            )}
          </View>

          <View style={styles.formSection}>
            <Text style={styles.sectionLabel}>EXPECTED TIME</Text>
            <Controller
              control={control}
              name="expectedTime"
              render={({ field: { value } }) => (
                <Pressable
                  style={styles.timePicker}
                  onPress={() => setShowTimePicker(true)}
                >
                  <MaterialCommunityIcons
                    name="clock"
                    size={20}
                    color={COLORS.colors.primary}
                  />
                  <Text style={styles.timeText}>
                    {value ? `${value}` : "Select time"}
                  </Text>
                </Pressable>
              )}
            />
            {showTimePicker && (
              <DateTimePicker
                value={
                  getValues("expectedTime")
                    ? new Date(`2000-01-01T${getValues("expectedTime")}`)
                    : new Date()
                }
                mode="time"
                display="default"
                onChange={handleTimeChange}
                is24Hour={true}
              />
            )}
          </View>

          {/* Repeat Type */}

          <Controller
            control={control}
            name="repeatType"
            render={({ field: { onChange, value } }) => (
              <>
                <View style={styles.formSection}>
                  <Text style={styles.sectionLabel}>REPEAT TYPE</Text>
                  <View style={styles.repeatButtonsContainer}>
                    {repeatOptions.map((option) => (
                      <Pressable
                        key={option}
                        style={[
                          styles.repeatButton,
                          value === option && styles.repeatButtonSelected,
                        ]}
                        onPress={() => {
                          onChange(option);
                          if (option === "Daily" || option === "Monthly") {
                            setValue("repeatDetails", "1");
                          } else if (option === "Weekly") {
                            setValue("repeatDetails", "Mon");
                          }
                        }}
                      >
                        <Text
                          style={[
                            styles.repeatButtonText,
                            value === option && styles.repeatButtonTextSelected,
                          ]}
                        >
                          {option}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                </View>

                {/* Repeat Details */}
                <View style={styles.formSection}>
                  <Text style={styles.sectionLabel}>REPEAT DETAILS</Text>
                  <Controller
                    control={control}
                    name="repeatDetails"
                    render={({ field }) => {
                      const {
                        onChange: onChangeRepeatDetails,
                        value: valueRepeatDetails,
                      } = field;

                      if (value === "Daily") {
                        return (
                          <View style={styles.repeatDetailsContainer}>
                            <Text style={styles.repeatDetailsText}>
                              Repeat every
                            </Text>
                            <TextInput
                              style={styles.repeatDetailsInput}
                              keyboardType="numeric"
                              value={valueRepeatDetails}
                              onChangeText={onChangeRepeatDetails}
                            />
                            <Text style={styles.repeatDetailsText}> days</Text>
                          </View>
                        );
                      }

                      if (value === "Weekly") {
                        const selectedDays = valueRepeatDetails
                          ? valueRepeatDetails.split(",")
                          : [];

                        const toggleDay = (day: string) => {
                          const updatedDays = selectedDays.includes(day)
                            ? selectedDays.filter((d) => d !== day)
                            : [...selectedDays, day];
                          onChangeRepeatDetails(updatedDays.join(","));
                        };

                        return (
                          <View style={styles.weeklyRepeatContainer}>
                            {daysOfWeek.map((day, index) => (
                              <Pressable
                                key={index}
                                style={[
                                  styles.weeklyDayButton,
                                  selectedDays.includes(day) &&
                                    styles.weeklyDayButtonSelected,
                                ]}
                                onPress={() => toggleDay(day)}
                              >
                                <Text
                                  style={[
                                    styles.weeklyDayText,
                                    selectedDays.includes(day) &&
                                      styles.weeklyDayTextSelected,
                                  ]}
                                >
                                  {day}
                                </Text>
                              </Pressable>
                            ))}
                          </View>
                        );
                      }

                      if (value === "Monthly") {
                        return (
                          <View style={styles.repeatDetailsContainer}>
                            <Text style={styles.repeatDetailsText}>
                              Repeat on the
                            </Text>
                            <TextInput
                              style={styles.repeatDetailsInput}
                              keyboardType="numeric"
                              value={valueRepeatDetails}
                              onChangeText={onChangeRepeatDetails}
                            />
                            <Text style={styles.repeatDetailsText}> th</Text>
                          </View>
                        );
                      }

                      return <View />;
                    }}
                  />
                </View>
              </>
            )}
          />
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.createScheduleButton}
            onPress={handleSubmit(onSubmit)}
            activeOpacity={0.8}
          >
            <Text style={styles.createScheduleButtonText}>Create Schedule</Text>
          </TouchableOpacity>
        </View>
      </BaseLayoutModal>
    </ScrollView>
  );
};

export default AddSchedule;
