export interface Schedules {
    id: number,
    created_at?: string,
    priority: string,
    tag: string,
    expected_time: string,
    date_start: string,
    repeat_type: string,
    user_id: number,
    schedule_name: string,
    repeat_details: string,
}