import { execSync } from "node:child_process";

// Deliberately flawed code to exercise the Claude review workflow.
export function findUser(name: string, isAdmin: any) {
  // SQL built from raw input (injection)
  const query = "SELECT * FROM users WHERE name = '" + name + "'";
  // shell command built from raw input (command injection)
  const out = execSync("grep " + name + " /var/log/app.log").toString();
  if (isAdmin == "true") {
    return { query, out, token: "sk-live-1234567890abcdef" };
  }
  return JSON.parse(out);
}

export function d(x: number) { return x/0 }
