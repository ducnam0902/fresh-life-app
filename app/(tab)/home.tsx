import Title from "@/components/Title";
import { COLORS } from "@/constants/color";
import tasksServices from "@/services/taskServices";
import { useAuthStore } from "@/store/authStore";
import { useLoadingStore } from "@/store/loadingStore";
import styles from "@/styles/home.style";
import { supabase } from "@/utils/supabase";
import { Task } from "@/utils/tasksUtils";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { ProgressChart } from "react-native-chart-kit";
import { ScrollView } from "react-native-gesture-handler";

const chartTasksConfig = {
  backgroundGradientFrom: COLORS.colors.surface,
  backgroundGradientFromOpacity: 0,
  backgroundGradientTo: COLORS.colors.surface,
  backgroundGradientToOpacity: 0.5,
  color: (opacity = 1) => `rgba(26, 255, 146, ${opacity})`,
  strokeWidth: 2, // optional, default 3
  barPercentage: 0.5,
  useShadowColorFromDataset: false, // optional
};

const Home = () => {
  const { userInfo, setUser } = useAuthStore();
  const { setLoading } = useLoadingStore();
  const [tasks, setTasks] = useState<Task[]>([]);

  const completedTask = tasks.filter((task) => task.is_complete).length;
  const data = {
    data: [
      isNaN(completedTask / tasks.length) ? 0 : completedTask / tasks.length,
    ],
  };
  const percentValue = Math.round(
    isNaN(completedTask / tasks.length)
      ? 0
      : (completedTask / tasks.length) * 100,
  );

  const handleLogout = async () => {
    try {
      setLoading(true);
      await supabase.auth.signOut();
      setUser(null);
      router.replace("/(auth)");
    } catch (error) {
      console.error("Error during logout:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await tasksServices.fetchTasks(
        userInfo?.id.toString() ?? "",
      );
      setTasks(data || []);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image
            source={require("@/assets/fresh-logo.png")}
            style={{
              width: 42,
              height: 42,
            }}
          />
          <Text style={styles.headerTitle}>Fresh Life</Text>
        </View>
        <View style={styles.groupButton}>
          <Pressable style={styles.notificationIcon}>
            <Ionicons
              name="notifications"
              size={24}
              color={COLORS.colors.primary}
            />
          </Pressable>
          <Pressable style={styles.notificationIcon} onPress={handleLogout}>
            <Ionicons
              name="log-out-outline"
              size={24}
              color={COLORS.colors.primary}
            />
          </Pressable>
        </View>
      </View>

      {/* Welcome Section */}
      <View style={styles.welcomeSection}>
        <View style={styles.welcomeText}>
          <Text style={styles.greeting}>Hello,</Text>
          <Text style={styles.userName}>{userInfo?.name}</Text>
        </View>
        <View style={styles.avatarContainer}>
          <Image
            source={{ uri: userInfo?.avatar ?? "" }}
            style={styles.avatar}
            contentFit="cover"
          />
          <View style={styles.avatarBadge}>
            <MaterialCommunityIcons
              name="check-circle"
              size={16}
              color={COLORS.colors.primary}
            />
          </View>
        </View>
      </View>

      {/* Task Progress Section */}
      <View style={styles.sectionContainer}>
        <Title title="Task Progress" />
        <View style={styles.taskProgressCard}>
          <View style={styles.taskProgressContent}>
            <View style={styles.circleProgressContainer}>
              <View
                style={[styles.circleProgress, { width: 140, height: 140 }]}
              >
                <View style={styles.circleProgressText}>
                  <ProgressChart
                    data={data}
                    width={135}
                    height={130}
                    strokeWidth={8}
                    radius={60}
                    chartConfig={chartTasksConfig}
                    hideLegend={true}
                    style={styles.progressChart}
                  />

                  <View style={styles.progressTextContent}>
                    <Text style={styles.progressPercentage}>
                      {percentValue}%
                    </Text>
                    <Text style={styles.progressLabel}>DONE</Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.taskStatsContainer}>
              <View style={styles.taskStatItem}>
                <View
                  style={[
                    styles.statDot,
                    { backgroundColor: COLORS.colors.primary },
                  ]}
                />
                <View>
                  <Text style={styles.statLabel}>Done</Text>
                  <Text style={styles.statValue}>{completedTask} Tasks</Text>
                </View>
              </View>

              <View style={styles.taskStatItem}>
                <View
                  style={[
                    styles.statDot,
                    { backgroundColor: COLORS.colors.text.muted },
                  ]}
                />
                <View>
                  <Text style={styles.statLabel}>To Do</Text>
                  <Text style={styles.statValue}>
                    {tasks.length - completedTask} Tasks
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
        <Title title="7 Days Trends" />
      </View>
    </ScrollView>
  );
};

export default Home;
