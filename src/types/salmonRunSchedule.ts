import { CoopBoss, Sp3CoopBoss } from "./boss";
import { CoopStage, Sp3CoopStage } from "./salmonStage";
import { Sp3VsStage, VsStage } from "./stage";
import { Sp3Weapon, Weapon } from "./weapon";

export interface Sp3SalmonRunSetting {
    boss: Sp3CoopBoss;
    coopStage: Sp3CoopStage;
    weapons: Sp3Weapon[];
}

export interface SalmonRunSchedule {
    startTime: string;
    endTime: string;
    boss: CoopBoss;
    coopStage: CoopStage;
    weapons: Weapon[];
}
