import { stageScheduleMapper } from "@/mappers/stageSchedule";
import { Sp3MatchSetting } from "@/types/stageSchedule";

export async function GET() {
    const response = await fetch("https://splatoon3.ink/data/schedules.json");
    const body = await response.json();
    const xSchedules = body.data.xSchedules.nodes as {
        startTime: string;
        endTime: string;
        xMatchSetting: Sp3MatchSetting;
    }[];
    const stageSchedules = xSchedules.map((setting) => {
        return stageScheduleMapper(setting.startTime, setting.endTime, setting.xMatchSetting);
    });
    return Response.json(stageSchedules, {
        status: 200,
        headers: { "Cache-Control": "no-store" }, // 開発中は毎回読み直す
    });
}
