import { COLORS } from "@/constants/color";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.colors.background,
  },
  formModal: {
    paddingHorizontal: 16,
  },
  formSection: {
    marginBottom: 12,
  },
  sectionLabel: {
    color: COLORS.colors.text.secondary,
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
    fontFamily: COLORS.typography.fontFamily,
  },
  errorText: {
    color: COLORS.colors.error,
    fontSize: 12,
    marginTop: 4,
    fontFamily: COLORS.typography.fontFamily,
  },
  input: {
    backgroundColor: COLORS.colors.surface,
    color: COLORS.colors.text.primary,
    padding: 12,
    borderRadius: 12,
    fontSize: 16,
    fontFamily: COLORS.typography.fontFamily,
  },
  tagButtonsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  tagButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.colors.surface,
  },
  tagButtonSelected: {
    backgroundColor: COLORS.colors.primary,
  },
  tagButtonText: {
    color: COLORS.colors.text.primary,
    fontSize: 14,
    fontWeight: "600",
    fontFamily: COLORS.typography.fontFamily,
  },
  tagButtonTextSelected: {
    color: COLORS.colors.text.onPrimary,
  },
  priorityButtonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  priorityButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: COLORS.colors.surface,
    marginHorizontal: 4,
  },
  priorityButtonSelected: {
    backgroundColor: COLORS.colors.primary,
  },
  priorityButtonText: {
    color: COLORS.colors.text.primary,
    fontSize: 14,
    fontWeight: "600",
    fontFamily: COLORS.typography.fontFamily,
  },
  priorityButtonTextSelected: {
    color: COLORS.colors.text.onPrimary,
  },
  datePicker: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.colors.surface,
    padding: 12,
    borderRadius: 12,
  },
  dateText: {
    color: COLORS.colors.text.primary,
    fontSize: 14,
    marginLeft: 8,
    fontFamily: COLORS.typography.fontFamily,
  },
  timePicker: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.colors.surface,
    padding: 12,
    borderRadius: 12,
    marginTop: 12,
  },
  timeText: {
    color: COLORS.colors.text.primary,
    fontSize: 14,
    marginLeft: 8,
    fontFamily: COLORS.typography.fontFamily,
  },
  repeatButtonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  repeatButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: COLORS.colors.surface,
    marginHorizontal: 4,
  },
  repeatButtonSelected: {
    backgroundColor: COLORS.colors.primary,
  },
  repeatButtonText: {
    color: COLORS.colors.text.primary,
    fontSize: 14,
    fontWeight: "600",
    fontFamily: COLORS.typography.fontFamily,
  },
  repeatButtonTextSelected: {
    color: COLORS.colors.text.onPrimary,
  },
  repeatDetailsContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.colors.surface,
    padding: 12,
    borderRadius: 12,
  },
  repeatDetailsText: {
    color: COLORS.colors.text.primary,
    fontSize: 14,
    marginRight: 8,
    fontFamily: COLORS.typography.fontFamily,
  },
  repeatDetailsInput: {
    backgroundColor: COLORS.colors.surfaceLight,
    color: COLORS.colors.text.primary,
    padding: 8,
    borderRadius: 8,
    fontSize: 14,
    width: 50,
    textAlign: "center",
    fontFamily: COLORS.typography.fontFamily,
  },
  buttonContainer: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  createScheduleButton: {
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
  createScheduleButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.colors.text.onPrimary,
    letterSpacing: 0.3,
    fontFamily: COLORS.typography.fontFamily,
  },
  weeklyRepeatContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  weeklyDayButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  weeklyDayButtonSelected: {
    backgroundColor: COLORS.colors.primary,
  },
  weeklyDayText: {
    color: COLORS.colors.text.primary,
    fontSize: 14,
    fontWeight: "600",
    fontFamily: COLORS.typography.fontFamily,
  },
  weeklyDayTextSelected: {
    color: COLORS.colors.text.onPrimary,
  },
});

export default styles;
