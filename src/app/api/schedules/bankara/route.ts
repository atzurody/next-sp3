import { stageScheduleMapper } from "@/mappers/stageSchedule";
import { Sp3MatchSetting } from "@/types/stageSchedule";

export async function GET() {
    const response = await fetch("https://splatoon3.ink/data/schedules.json");
    const body = await response.json();
    const bankaraSchedules = body.data.bankaraSchedules.nodes as {
        startTime: string;
        endTime: string;
        bankaraMatchSettings: Sp3MatchSetting[];
    }[];
    const stageSchedulesByOpen = bankaraSchedules.map((setting) => {
        console.log(setting);
        return stageScheduleMapper(setting.startTime, setting.endTime, setting.bankaraMatchSettings[1]);
    });
    const stageSchedulesByChallenge = bankaraSchedules.map((setting) => {
        console.log(setting);
        return stageScheduleMapper(setting.startTime, setting.endTime, setting.bankaraMatchSettings[1]);
    });
    return Response.json(
        {
            open: stageSchedulesByOpen,
            challenge: stageSchedulesByChallenge,
        },
        {
            status: 200,
            headers: { "Cache-Control": "no-store" }, // 開発中は毎回読み直す
        }
    );
}
