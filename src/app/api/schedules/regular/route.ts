import { stageScheduleMapper } from "@/mappers/stageSchedule";
import { Sp3MatchSetting } from "@/types/stageSchedule";

export async function GET() {
    const response = await fetch("https://splatoon3.ink/data/schedules.json");
    const body = await response.json();
    const regularSchedules = body.data.regularSchedules.nodes as {
        startTime: string;
        endTime: string;
        regularMatchSetting: Sp3MatchSetting;
    }[];
    const stageSchedules = regularSchedules.map((setting) => {
        return stageScheduleMapper(setting.startTime, setting.endTime, setting.regularMatchSetting);
    });
    return Response.json(stageSchedules, {
        status: 200,
        headers: { "Cache-Control": "no-store" }, // 開発中は毎回読み直す
    });
}
