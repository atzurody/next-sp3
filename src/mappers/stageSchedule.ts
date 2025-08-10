import { Sp3VsStage, VsStage } from "@/types/stage";
import { Sp3MatchSetting, StageSchedule } from "@/types/stageSchedule";
import { stageMapper } from "./stage";
import { ruleMapper } from "./rule";
//"2025-08-03T00:00:00Z"

export function stageScheduleMapper(
    startTimeStr: string,
    endTimeStr: string,
    matchSetting: Sp3MatchSetting
): StageSchedule {
    console.log(matchSetting);
    return {
        startTime: startTimeStr,
        endTime: endTimeStr,
        stages: matchSetting.vsStages.map(stageMapper),
        rule: ruleMapper(matchSetting.vsRule),
    };
}
