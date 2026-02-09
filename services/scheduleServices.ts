import { supabase } from "../utils/supabase";
import { Schedules } from "@/utils/scheduleUtils";
import { ScheduleFormData } from "@/app/(modal)/addSchedule";

const scheduleServices = {
  fetchSchedules: async (userId: number): Promise<Schedules[]> => {
    const { data, error } = await supabase
      .from("Schedules")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
      throw error;
    }
    return data;
  },
  createSchedule: async (
    scheduleData: ScheduleFormData & { user_id: number},
  ): Promise<Schedules[]> => {
    const { data, error } = await supabase
      .from("Schedules")
      .insert([
        {
          user_id: scheduleData.user_id,
          priority: scheduleData.priority,
          tag: scheduleData.tag,
          expected_time: scheduleData.expectedTime,
          date_start: scheduleData.startDate,
          repeat_type: scheduleData.repeatType,
          repeat_details: scheduleData.repeatDetails,
          schedule_name: scheduleData.scheduleName,
        },
      ])
      .select();

    if (error) {
      throw error;
    }
    return data;
  },
  fetchScheduleById: async (scheduleId: number): Promise<Schedules> => {
    const { data, error } = await supabase
      .from("Schedules")
      .select("*")
      .eq("id", scheduleId)
      .single();

    if (error) {
      throw error;
    }
    return data;
  },
};

export default scheduleServices;
