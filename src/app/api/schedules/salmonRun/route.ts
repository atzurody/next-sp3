import { salmonRunScheduleMapper } from "@/mappers/salmonRunSchedule";
import { stageScheduleMapper } from "@/mappers/stageSchedule";
import { Sp3SalmonRunSetting } from "@/types/salmonRunSchedule";
import { Sp3MatchSetting } from "@/types/stageSchedule";
import { scheduler } from "timers/promises";

export async function GET() {
    const response = await fetch("https://splatoon3.ink/data/schedules.json");
    const body = await response.json();
    // $["data"]["coopGroupingSchedule"]["regularSchedules"]
    const salmonRunSchedules = body.data.coopGroupingSchedule.regularSchedules.nodes as {
        startTime: string;
        endTime: string;
        setting: Sp3SalmonRunSetting;
    }[];
    const stageSchedules = salmonRunSchedules.map((schedule) => {
        return salmonRunScheduleMapper(schedule.startTime, schedule.endTime, schedule.setting);
    });
    return Response.json(stageSchedules, {
        status: 200,
        headers: { "Cache-Control": "no-store" }, // 開発中は毎回読み直す
    });
}
