import { Sp3VsStage, VsStage } from "@/types/stage";
import { Sp3MatchSetting, StageSchedule } from "@/types/stageSchedule";
import { stageMapper } from "./stage";
import { ruleMapper } from "./rule";
import { SalmonRunSchedule, Sp3SalmonRunSetting } from "@/types/salmonRunSchedule";
import { bossMapper } from "./boss";
import { coopMapper } from "./salmonStage";
import { weaponMapper } from "./weapon";
//"2025-08-03T00:00:00Z"

export function salmonRunScheduleMapper(
    startTimeStr: string,
    endTimeStr: string,
    matchSetting: Sp3SalmonRunSetting
): SalmonRunSchedule {
    console.log(matchSetting);
    return {
        startTime: startTimeStr,
        endTime: endTimeStr,
        boss: bossMapper(matchSetting.boss),
        coopStage: coopMapper(matchSetting.coopStage),
        weapons: matchSetting.weapons.map(weaponMapper),
    };
}
