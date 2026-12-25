import { describe, expect, it } from "vitest";

import { founders } from "@/content/team";

describe("founders", () => {
  it("apresenta somente Matheus e Lucas", () => {
    expect(founders.map((member) => member.name)).toEqual([
      "Matheus Queiroz",
      "Lucas Queiroz",
    ]);
  });

  it("não inclui Gildásio ou cargo societário", () => {
    const serialized = JSON.stringify(founders);

    expect(serialized).not.toMatch(/gildásio|gildasio/i);
    expect(serialized).not.toMatch(/sócio|ceo|cto|cmo/i);

    for (const member of founders) {
      expect(member.photo).toMatch(/^\/media\/about\//);
    }
  });
});
