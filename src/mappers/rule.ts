import { Sp3VsStage, VsStage } from "@/types/stage";

const ruleNameMapping: { [key: string]: string } = {
    "Tower Control": "ガチヤグラ",
    "Splat Zones": "ガチエリア",
    Rainmaker: "ガチホコ",
    "Clam Blitz": "ガチアサリ",
    "Turf War": "ナワバリバトル",
};

export function ruleMapper(sp3Rule: Sp3GameRule): GameRule {
    console.log(sp3Rule);
    return {
        name: ruleNameMapping[sp3Rule.name],
        nameEN: sp3Rule.name,
        rule: sp3Rule.rule,
        id: sp3Rule.id,
    };
}
