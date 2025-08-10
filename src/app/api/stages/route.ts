import { stageMapper } from "@/mappers/stage";
import { Sp3VsStage } from "@/types/stage";

export async function GET() {
    const response = await fetch("https://splatoon3.ink/data/schedules.json");
    const body = await response.json();
    console.log(body);
    const nodes = body.data.vsStages.nodes as Sp3VsStage[];
    console.log(nodes);
    const stages = nodes.map(stageMapper);
    return Response.json(stages, {
        status: 200,
        headers: { "Cache-Control": "no-store" }, // 開発中は毎回読み直す
    });
}
