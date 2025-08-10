import { Sp3VsStage, VsStage } from "./stage";

export interface Sp3MatchSetting {
    vsStages: Sp3VsStage[];
    vsRule: Sp3GameRule;
}

export interface StageSchedule {
    startTime: string;
    endTime: string;
    stages: VsStage[];
    rule: GameRule;
}
