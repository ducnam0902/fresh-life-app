import Header from "@/components/Header";
import Title from "@/components/Title";
import { COLORS } from "@/constants/color";
import budgetServices from "@/services/budgetServices";
import { useAuthStore } from "@/store/authStore";
import { useLoadingStore } from "@/store/loadingStore";
import styles from "@/styles/budget.styles";
import {
  BudgetPeriod,
  DailyExpenses,
  formatCurrencyVND,
  getTagColorExpense,
  IExpenseGroup,
} from "@/utils/budgetUtils";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import moment from "moment";
import React, { useEffect, useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";

const todayDate = moment().format("DD-MM-YYYY");

const Budget = () => {
  const router = useRouter();
  const { setLoading } = useLoadingStore();
  const userInfo = useAuthStore((state) => state.userInfo);

  const [budgetPeriod, setBudgetPeriod] = useState<BudgetPeriod | null>(null);
  const [expenseTodayList, setExpenseTodayList] = useState<DailyExpenses[]>([]);
  const [expenseData, setExpenseData] = useState<IExpenseGroup>({
    totalExpenseToday: 0,
    Eating: 0,
    Drink: 0,
    Transport: 0,
    Shopping: 0,
    Other: 0,
    budgetToday: 0,
  });

  const isOverBudgetColor =
    expenseData.totalExpenseToday > expenseData.budgetToday
      ? COLORS.colors.error
      : COLORS.colors.primary;

  const fetchBudgetPeriods = async () => {
    try {
      setLoading(true);
      const data = await budgetServices.checkBudgetPeriod(
        userInfo?.id ?? 0,
        todayDate,
      );

      if (data.length === 0) {
        router.push("/BudgetPeriod");
        return;
      }
      setBudgetPeriod(data[0]);
      const promise1 = budgetServices.fetchExpenseGroup(
        userInfo?.id ?? 0,
        todayDate,
      );

      const promise2 = budgetServices.fetchExpenseToday(
        userInfo?.id ?? 0,
        todayDate,
      );

      const [expenseData, expensesTodayList] = await Promise.all([
        promise1,
        promise2,
      ]);

      setExpenseData(expenseData);
      setExpenseTodayList(expensesTodayList);
    } catch (error) {
      console.error("Error fetching budget periods:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBudgetPeriods();
  }, []);

  const ListHeaderComponent = () => (
    <View style={styles.header}>
      <Header link="/(modal)/addExpense" />

      {/* Budget Tracker Section */}
      <Title title="Budget Tracker" />
      <LinearGradient
        colors={[COLORS.colors.surfaceLight, COLORS.colors.surface]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.budgetCard}
      >
        {/* Daily Expenses Header */}
        <Text style={styles.budgetLabel}>Daily Remaining</Text>

        {/* Amount Display */}
        <View style={styles.amountContainer}>
          <Text
            style={{
              ...styles.amountValue,
              color: isOverBudgetColor,
            }}
          >
            {formatCurrencyVND(
              expenseData.budgetToday - expenseData.totalExpenseToday,
            )}
          </Text>
          <Text
            style={{
              ...styles.currencyLabel,
              color: isOverBudgetColor,
            }}
          >
            VND
          </Text>
        </View>

        {/* Budget Today */}
        <Text style={styles.remainingText}>
          Budget Today:{" "}
          <Text style={styles.remainingAmount}>
            {formatCurrencyVND(expenseData.budgetToday)} VND
          </Text>
        </Text>

        {/* Progress Bar */}
        <View style={styles.progressBarContainer}>
          <View
            style={[
              styles.progressBar,
              {
                width: `${Math.min(Math.round((expenseData.totalExpenseToday / expenseData.budgetToday) * 100), 100)}%`,
                backgroundColor: isOverBudgetColor,
              },
            ]}
          />
        </View>

        {/* Budget Items */}
        <View style={styles.budgetItemsContainer}>
          <View style={styles.budgetItem}>
            <Text style={styles.budgetItemLabel}>Eating</Text>
            <Text style={styles.budgetItemAmount}>
              {formatCurrencyVND(expenseData.Eating)} VND
            </Text>
          </View>
          <View style={styles.budgetItem}>
            <Text style={styles.budgetItemLabel}>Drink</Text>
            <Text style={styles.budgetItemAmount}>
              {formatCurrencyVND(expenseData.Drink)} VND
            </Text>
          </View>
          <View style={styles.budgetItem}>
            <Text style={styles.budgetItemLabel}>Shopping</Text>
            <Text style={styles.budgetItemAmount}>
              {formatCurrencyVND(expenseData.Shopping)} VND
            </Text>
          </View>
          <View style={styles.budgetItem}>
            <Text style={styles.budgetItemLabel}>Transport</Text>
            <Text style={styles.budgetItemAmount}>
              {formatCurrencyVND(expenseData.Transport)} VND
            </Text>
          </View>
          <View style={styles.budgetItem}>
            <Text style={styles.budgetItemLabel}>Other</Text>
            <Text style={styles.budgetItemAmount}>
              {formatCurrencyVND(expenseData.Other)} VND
            </Text>
          </View>
        </View>
      </LinearGradient>

      <Title title="Recent Activity" />
    </View>
  );

  const handleViewExpense = (expense: DailyExpenses) => {
    router.push({
      pathname: "/(screens)/ExpenseDetails/[id]",
      params: { id: expense.id?.toString() || "" },
    });
  };

  const renderExpenseItem = ({ item }: { item: DailyExpenses }) => (
    <Pressable
      style={styles.expenseItem}
      onPress={() => handleViewExpense(item)}
    >
      <View style={styles.expenseContent}>
        <View style={styles.expenseTextContainer}>
          <Text style={styles.expenseName}>{item.name}</Text>
          {item.reason.length > 0 && (
            <Text style={styles.expenseReason}>{item.reason}</Text>
          )}
        </View>
        <View>
          <Text style={styles.expenseAmount}>
            {item.amount.toLocaleString()} VND
          </Text>
          <View style={styles.expenseAmountContainer}>
            <View
              style={[
                styles.expenseTagBadge,
                { backgroundColor: `${getTagColorExpense(item.tag)}20` },
              ]}
            >
              <Text
                style={[
                  styles.expenseTagText,
                  { color: getTagColorExpense(item.tag) },
                ]}
              >
                {item.tag}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={expenseTodayList}
        renderItem={renderExpenseItem}
        keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
        ListHeaderComponent={ListHeaderComponent}
        contentContainerStyle={styles.flatListContainer}
        scrollEnabled={true}
        ListEmptyComponent={
          budgetPeriod ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No expenses yet</Text>
            </View>
          ) : null
        }
      />
    </View>
  );
};

export default Budget;
