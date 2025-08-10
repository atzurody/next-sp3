import { Sp3CoopBoss, CoopBoss } from "@/types/boss";

const coopBossNameMapping: { [key: string]: string } = {
    Cohozuna: "ヨコヅナ",
    Megalodontia: "ジョー",
    Horrorboros: "タツ",
    Triumvirate: "オカシラ連合",
};

export function bossMapper(sp3CoopBoss: Sp3CoopBoss): CoopBoss {
    console.log(sp3CoopBoss);
    return {
        name: coopBossNameMapping[sp3CoopBoss.name],
        nameEN: sp3CoopBoss.name,
        sp3Id: sp3CoopBoss.id,
    };
}
