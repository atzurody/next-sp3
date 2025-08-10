export async function GET() {
    const response = await fetch("https://splatoon3.ink/data/schedules.json");
    const body = await response.json();

    return Response.json(body.data.eventSchedules, {
        status: 200,
        headers: { "Cache-Control": "no-store" }, // 開発中は毎回読み直す
    });
}
