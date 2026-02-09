import { COLORS } from "@/constants/color";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.colors.background,
  },
  recurrenceTagContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    backgroundColor: COLORS.colors.surface,
    borderRadius: 12,
  },
  recurrenceTitle: {
    color: COLORS.colors.text.secondary,
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 0.8,
    fontFamily: COLORS.typography.fontFamily,
    marginBottom: 4,
  },
  recurrenceText: {
    color: COLORS.colors.text.primary,
    fontSize: 16,
    fontWeight: "800",
    fontFamily: COLORS.typography.fontFamily,
  },
  tag: {
    backgroundColor: COLORS.colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 40,
  },
  tagText: {
    color: COLORS.colors.text.onPrimary,
    fontSize: 12,
    fontWeight: "600",
    fontFamily: COLORS.typography.fontFamily,
  },
  titleContainer: {
    marginHorizontal: 16,
    marginTop: 24,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    color: COLORS.colors.text.primary,
    fontFamily: COLORS.typography.fontFamily,
  },
  priority: {
    fontSize: 13,
    letterSpacing: 0.8,
    fontWeight: "800",
    marginTop: 8,
    fontFamily: COLORS.typography.fontFamily,
  },
  infoContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 8,
    marginTop: 24,
  },
  infoTitle: {
    color: COLORS.colors.text.secondary,
    fontSize: 12,
    fontWeight: "400",
    marginTop: 8,
  },
  infoBox: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.colors.surface,
    paddingVertical: 16,
    borderRadius: 12,
    marginHorizontal: 8,
  },
  infoText: {
    marginTop: 4,
    fontSize: 16,
    fontWeight: 700,
    color: COLORS.colors.text.primary,
    fontFamily: COLORS.typography.fontFamily,
  },
  ruleContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.colors.surface,
    marginHorizontal: 16,
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
  },
  ruleTextContainer: {
    marginLeft: 12,
  },
  ruleText: {
    fontSize: 18,
    fontWeight: "600",
    letterSpacing: 0.8,
    color: COLORS.colors.text.primary,
    fontFamily: COLORS.typography.fontFamily,
  },
  notificationText: {
    fontSize: 12,
    fontWeight: "400",
    letterSpacing: 0.8,
    textTransform: "uppercase",
    color: COLORS.colors.text.secondary,
    marginTop: 4,
    fontFamily: COLORS.typography.fontFamily,
  },
  buttonContainer: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 16,
  },

  editButton: {
    backgroundColor: COLORS.colors.primary,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: COLORS.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },

  editButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.colors.text.onPrimary,
    letterSpacing: 0.3,
    fontFamily: COLORS.typography.fontFamily,
  },

  deleteButton: {
    backgroundColor: "transparent",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "transparent",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },

  deleteButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.colors.text.primary,
    letterSpacing: 0.3,
    fontFamily: COLORS.typography.fontFamily,
  },
});

export default styles;
