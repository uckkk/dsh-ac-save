import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "空调节能";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "ac_save",
    description: "空调节能：返回使用技巧与安全要点。",
    parameters: {"temp_c":{"type":"number","description":"设定温度，默认26"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const temp = Number(a.temp_c || 26);
  const advice = temp < 26 ? "建议26°C：每低1°C多耗电7-10%" : "26°C舒适省电";
  return { output: { temp_c: temp, advice, tips: ["26°C+风速自动最省", "配合风扇（体感降2°C）", "定期洗滤网（省电10%+）", "睡眠模式（夜间自动调温）", "别频繁开关机（启动耗电）"] , note: "空调省电：26°C+睡眠模式+滤网常洗；'空调+风扇'比'低温度'舒服还省电。" } };
})(args),
  }));
}

export { apply, inject, name };
