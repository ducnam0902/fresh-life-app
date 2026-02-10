import { COLORS } from "@/constants/color";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.colors.background,
  },

  scrollView: {
    flex: 1,
  },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.colors.border,
  },

  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.colors.text.primary,
    fontFamily: COLORS.typography.fontFamily,
  },

  notificationIcon: {
    padding: 8,
  },

  // Welcome Section
  welcomeSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 20,
  },

  welcomeText: {
    flex: 1,
  },

  greeting: {
    fontSize: 14,
    fontWeight: "400",
    color: COLORS.colors.text.secondary,
    fontFamily: COLORS.typography.fontFamily,
  },

  userName: {
    fontSize: 26,
    fontWeight: "700",
    color: COLORS.colors.primary,
    fontFamily: COLORS.typography.fontFamily,
  },

  avatarContainer: {
    position: "relative",
    width: 60,
    height: 60,
  },

  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: COLORS.colors.primary,
  },

  avatarBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: COLORS.colors.background,
    borderRadius: 12,
    padding: 2,
  },

  // Section Container
  sectionContainer: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },

  // Task Progress Card
  taskProgressCard: {
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.colors.border,
    overflow: "hidden",
  },

  taskProgressContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 24,
  },

  circleProgressContainer: {
    alignItems: "center",
    justifyContent: "center",
  },

  circleProgress: {
    borderRadius: 70,
    justifyContent: "center",
    alignItems: "center",
  },

  circleProgressText: {
    alignItems: "center",
    position: "relative",
  },

  progressChart: {},

  progressTextContent: {
    position: "absolute",
    top: "50%",
    left: "50%",
    zIndex: 5,
    alignItems: "center",
    transform: [{ translateX: "-50%" }, { translateY: "-50%" }],
  },

  progressPercentage: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.colors.primary,
    fontFamily: COLORS.typography.fontFamily,
    alignContent: "center",
  },

  progressLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: COLORS.colors.text.secondary,
    marginTop: 4,
    fontFamily: COLORS.typography.fontFamily,
  },

  taskStatsContainer: {
    flex: 1,
    gap: 12,
  },

  taskStatItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  statDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  statLabel: {
    fontSize: 12,
    fontWeight: "400",
    color: COLORS.colors.text.secondary,
    fontFamily: COLORS.typography.fontFamily,
  },

  statValue: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.colors.text.primary,
    fontFamily: COLORS.typography.fontFamily,
  },

  groupButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

});

export default styles;
