import { spawn } from "child_process";

const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const children = ["backend", "frontend"].map((directory) => {
  if (process.platform === "win32") {
    const command = process.env.ComSpec || "cmd.exe";
    return spawn(command, ["/d", "/s", "/c", `npm --prefix ${directory} run dev`], {
      stdio: "inherit",
    });
  }

  return spawn(npm, ["--prefix", directory, "run", "dev"], { stdio: "inherit" });
});

for (const child of children) {
  child.on("exit", (code) => {
    if (code && code !== 0) {
      process.exitCode = code;
    }
  });
}
