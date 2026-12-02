import { describe, expect, it } from "vitest";
import { projectAssignmentUrl } from "./project-assignment.js";

describe("projectAssignmentUrl", () => {
  it("replaces a retired invitation with an issue form for the exact project", () => {
    const url = new URL(projectAssignmentUrl("React-Todo", "https://classroom.github.com/a/old"));
    expect(url.pathname).toBe("/it-ptitsa-mentor/assignment-signup/issues/new");
    expect(url.searchParams.get("title")).toBe("React-Todo");
    expect(url.searchParams.get("assignment")).toBe("React-Todo");
    expect(url.searchParams.get("template")).toBe("assignment.yml");
  });

  it("keeps links already migrated to another assignment provider", () => {
    const url = "https://github.com/it-ptitsa-mentor/assignment-signup/issues/new?title=React-Todo";
    expect(projectAssignmentUrl("React-Todo", url)).toBe(url);
  });
});
