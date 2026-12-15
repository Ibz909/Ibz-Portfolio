import { describe, expect, it } from "vitest";
import {
  completeCommand,
  runCommand,
  suggestCommands,
  visibleCommands,
  type Line,
} from "./commands";

const texts = (lines: Line[]) =>
  lines.map((line) =>
    line.kind === "text" ? line.text : line.kind === "link" ? line.label : "",
  );

describe("terminal commands", () => {
  it("lists every required command in help, and hides the Easter eggs", () => {
    const names = visibleCommands();
    for (const name of [
      "help",
      "about",
      "whoami",
      "projects",
      "skills",
      "experience",
      "education",
      "github",
      "linkedin",
      "cv",
      "contact",
      "theme",
      "clear",
      "history",
      "version",
      "changelog",
    ]) {
      expect(names).toContain(name);
    }
    expect(names).not.toContain("sudo");
    expect(names).not.toContain("music");
  });

  it("is case-insensitive and ignores extra whitespace", () => {
    expect(runCommand("  VERSION  ").lines).toEqual(
      runCommand("version").lines,
    );
  });

  it("explains unknown commands and suggests close matches", () => {
    const { lines } = runCommand("projcts");
    expect(texts(lines)).toContain("command not found: projcts");
    expect(lines).toContainEqual({ kind: "suggest", commands: ["projects"] });
  });

  it("never treats input as code or as a registry lookup on the prototype", () => {
    for (const input of [
      "constructor",
      "__proto__",
      "toString",
      "eval(1)",
      "<img src=x>",
    ]) {
      const { lines, effect } = runCommand(input);
      expect(effect).toBeUndefined();
      expect(lines[0]).toMatchObject({ kind: "text", tone: "error" });
    }
  });

  it("lists the real projects", () => {
    const labels = texts(runCommand("projects").lines);
    expect(labels[0]).toMatch(/^PencePlot/);
    expect(labels[1]).toMatch(/^TimeByGlobe/);
    expect(labels[2]).toMatch(/^This portfolio/);
    expect(labels.join(" ")).not.toMatch(/Coming soon/);
  });

  it("lists roles with their dates", () => {
    expect(texts(runCommand("experience").lines)).toContain(
      "IT Intern · RES Group · Aug 2022 – Sep 2024",
    );
  });

  it("returns effects for theme, clear and cv", () => {
    expect(runCommand("theme light").effect).toEqual({
      type: "theme",
      theme: "light",
    });
    expect(runCommand("theme").effect).toEqual({
      type: "theme",
      theme: "toggle",
    });
    expect(runCommand("theme blue").effect).toBeUndefined();
    expect(runCommand("clear").effect).toEqual({ type: "clear" });
    expect(runCommand("cv").effect).toEqual({ type: "navigate", href: "/cv" });
  });

  it("shows history", () => {
    expect(texts(runCommand("history", ["help", "about"]).lines)).toEqual([
      "  1  help",
      "  2  about",
    ]);
  });

  it("completes unambiguous prefixes only", () => {
    expect(completeCommand("sk")).toBe("skills");
    expect(completeCommand("c")).toBeUndefined();
    expect(completeCommand("su")).toBeUndefined();
    expect(suggestCommands("")).toEqual([]);
  });

  it("answers the hidden commands", () => {
    expect(texts(runCommand("sudo").lines)[0]).toMatch(/sudoers/);
    expect(texts(runCommand("music").lines)[0]).toBe("Good code. Good music.");
  });
});
