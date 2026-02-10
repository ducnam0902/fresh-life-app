import { COLORS } from "@/constants/color";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    paddingHorizontal: 16,
  },

  flatListContainer: {
    flexGrow: 1,
    paddingBottom: 20,
    paddingTop: 16,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  //Budget Tracker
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

  budgetCard: {
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.colors.border,
  },
  budgetLabel: {
    fontSize: 14,
    color: COLORS.colors.text.secondary,
    fontWeight: "500",
    marginBottom: 4,
    textAlign: "center",
  },
  amountContainer: {
    flexDirection: "row",
    alignItems: "baseline",
    marginBottom: 4,
    justifyContent: "center",
  },
  amountValue: {
    fontSize: 32,
    fontWeight: "700",
    color: COLORS.colors.primary,
    marginRight: 8,
  },
  currencyLabel: {
    fontSize: 16,
    color: COLORS.colors.primary,
    fontWeight: "600",
  },
  remainingText: {
    fontSize: 16,
    color: COLORS.colors.text.secondary,
    marginBottom: 12,
    textAlign: "center",
  },
  remainingAmount: {
    color: COLORS.colors.text.primary,
    fontWeight: "600",
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: COLORS.colors.border,
    borderRadius: 4,
    overflow: "hidden",
  },

  progressBar: {
    height: "100%",
    backgroundColor: COLORS.colors.primary,
    borderRadius: 4,
  },
  budgetItemsContainer: {
    marginTop: 12,
    gap: 12,
  },
  budgetItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  budgetItemLabel: {
    fontSize: 15,
    color: COLORS.colors.text.secondary,
    fontWeight: "400",
  },
  budgetItemAmount: {
    fontSize: 15,
    color: COLORS.colors.text.primary,
    fontWeight: "600",
  },

  // No Budget Container
  noBudgetContainer: {
    marginHorizontal: 16,
    marginBottom: 20,
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: COLORS.colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.colors.border,
    alignItems: "center",
    gap: 12,
  },

  noBudgetText: {
    fontSize: 14,
    fontWeight: "500",
    color: COLORS.colors.text.secondary,
    fontFamily: COLORS.typography.fontFamily,
  },

  createBudgetButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: COLORS.colors.primary,
    borderRadius: 12,
  },

  createBudgetButtonText: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.colors.text.onPrimary,
    fontFamily: COLORS.typography.fontFamily,
  },

  viewAllLink: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.colors.primary,
    fontFamily: COLORS.typography.fontFamily,
  },

  // Expense Item
  expenseItem: {
    marginHorizontal: 16,
    marginBottom: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: COLORS.colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.colors.border,
  },

  expenseContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },

  expenseTextContainer: {
    flex: 1,
  },

  expenseName: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.colors.text.primary,
    marginBottom: 4,
    fontFamily: COLORS.typography.fontFamily,
  },

  expenseReason: {
    fontSize: 12,
    fontWeight: "400",
    color: COLORS.colors.text.secondary,
    fontFamily: COLORS.typography.fontFamily,
  },

  expenseTagBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },

  expenseTagText: {
    fontSize: 10,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.4,
    fontFamily: COLORS.typography.fontFamily,
  },

  expenseAmountContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 8,
    marginTop: 10,
  },

  expenseAmount: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.colors.primary,
    fontFamily: COLORS.typography.fontFamily,
  },

  // Empty State
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    minHeight: 200,
  },

  emptyText: {
    fontSize: 16,
    fontWeight: "500",
    color: COLORS.colors.text.secondary,
    fontFamily: COLORS.typography.fontFamily,
  },
});

export default styles;
