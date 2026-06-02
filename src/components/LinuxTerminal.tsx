import { useState, useRef, useEffect, useCallback } from "react";
import React from "react";

// Virtual filesystem
interface FSNode {
  type: "file" | "dir";
  content?: string;
  children?: Record<string, FSNode>;
  permissions?: string;
}

function createDefaultFS(): Record<string, FSNode> {
  return {
    "/": {
      type: "dir",
      children: {
        home: {
          type: "dir",
          children: {
            user: {
              type: "dir",
              children: {
                ".bashrc": { type: "file", content: "# ~/.bashrc\nexport PATH=$PATH:/usr/local/bin\nalias ll='ls -la'\nalias la='ls -A'" },
                ".profile": { type: "file", content: "# ~/.profile\n# executed by the command interpreter for login shells" },
                "Documents": { type: "dir", children: {} },
                "Downloads": { type: "dir", children: {} },
                "Desktop": { type: "dir", children: {} },
              },
            },
          },
        },
        etc: {
          type: "dir",
          children: {
            "passwd": { type: "file", content: "root:x:0:0:root:/root:/bin/bash\ndaemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin\nbin:x:2:2:bin:/bin:/usr/sbin/nologin\nsys:x:3:3:sys:/dev:/usr/sbin/nologin\nsync:x:4:65534:sync:/bin:/bin/sync\nwww-data:x:33:33:www-data:/var/www:/usr/sbin/nologin\nnobody:x:65534:65534:nobody:/nonexistent:/usr/sbin/nologin\nuser:x:1000:1000:Linux Student:/home/user:/bin/bash" },
            "shadow": { type: "file", content: "Permission denied: /etc/shadow is only readable by root", permissions: "r--------" },
            "group": { type: "file", content: "root:x:0:\ndaemon:x:1:\nbin:x:2:\nsys:x:3:\nwww-data:x:33:\nuser:x:1000:\nsudo:x:27:user" },
            "hostname": { type: "file", content: "linux-study" },
            "hosts": { type: "file", content: "127.0.0.1\tlocalhost\n127.0.1.1\tlinux-study\n::1\t\tlocalhost ip6-localhost ip6-loopback" },
            "resolv.conf": { type: "file", content: "nameserver 8.8.8.8\nnameserver 8.8.4.4" },
            "os-release": { type: "file", content: 'NAME="Ubuntu"\nVERSION="24.04 LTS (Noble Numbat)"\nID=ubuntu\nID_LIKE=debian\nVERSION_ID="24.04"\nHOME_URL="https://www.ubuntu.com/"\nSUPPORT_URL="https://help.ubuntu.com/"' },
            "fstab": { type: "file", content: "# <file system>  <mount point>  <type>  <options>  <dump>  <pass>\n/dev/sda1         /               ext4    defaults   0       1\n/dev/sda2         /home           ext4    defaults   0       2\n/dev/sda3         none            swap    sw         0       0" },
            skel: {
              type: "dir",
              children: {
                ".bashrc": { type: "file", content: "# Default .bashrc for new users" },
                ".profile": { type: "file", content: "# Default .profile for new users" },
              },
            },
          },
        },
        var: {
          type: "dir",
          children: {
            log: {
              type: "dir",
              children: {
                "syslog": { type: "file", content: "Jun  2 10:15:01 linux-study CRON[1234]: (root) CMD (test -x /usr/sbin/anacron)\nJun  2 10:17:01 linux-study systemd[1]: Started Session 42 of user root.\nJun  2 10:30:00 linux-study kernel: [12345.678] eth0: link up" },
                "auth.log": { type: "file", content: "Jun  2 09:00:01 linux-study sshd[5678]: Accepted publickey for user\nJun  2 09:15:22 linux-study sudo: user : TTY=pts/0 ; PWD=/home/user ; COMMAND=/usr/bin/apt update" },
                "dmesg": { type: "file", content: "[    0.000000] Linux version 6.8.0-45-generic (buildd@lcy02)\n[    0.000000] Command line: BOOT_IMAGE=/vmlinuz-6.8.0-45-generic root=/dev/sda1\n[    1.234567] CPU: Intel(R) Core(TM) i7-12700K @ 3.60GHz" },
              },
            },
            tmp: { type: "dir", children: {} },
          },
        },
        usr: {
          type: "dir",
          children: {
            share: {
              type: "dir",
              children: {
                doc: { type: "dir", children: { "README": { type: "file", content: "System documentation directory" } } },
              },
            },
            local: {
              type: "dir",
              children: {
                bin: { type: "dir", children: {} },
              },
            },
          },
        },
        tmp: { type: "dir", children: {} },
        dev: {
          type: "dir",
          children: {
            "null": { type: "file", content: "" },
            "zero": { type: "file", content: "" },
            "sda": { type: "file", content: "[block device]" },
            "sda1": { type: "file", content: "[block device]" },
          },
        },
        proc: {
          type: "dir",
          children: {
            "cpuinfo": { type: "file", content: "processor\t: 0\nvendor_id\t: GenuineIntel\nmodel name\t: Intel(R) Core(TM) i7-12700K @ 3.60GHz\ncpu MHz\t\t: 3600.000\ncache size\t: 25600 KB\ncpu cores\t: 12\nflags\t\t: fpu vme de pse tsc msr pae mce cx8 apic" },
            "meminfo": { type: "file", content: "MemTotal:       16384000 kB\nMemFree:         8192000 kB\nMemAvailable:   12288000 kB\nBuffers:          512000 kB\nCached:          3072000 kB\nSwapTotal:       4096000 kB\nSwapFree:        4096000 kB" },
            "version": { type: "file", content: "Linux version 6.8.0-45-generic (buildd@lcy02) (gcc-13 (Ubuntu 13.2.0-23ubuntu4) 13.2.0, GNU ld (GNU Binutils for Ubuntu) 2.42) #45-Ubuntu SMP PREEMPT_DYNAMIC" },
            "uptime": { type: "file", content: "86400.50 172800.25" },
          },
        },
        root: { type: "dir", children: {} },
        bin: { type: "dir", children: {} },
        sbin: { type: "dir", children: {} },
        opt: { type: "dir", children: {} },
        sys: { type: "dir", children: {} },
      },
    },
  };
}

function resolvePath(cwd: string, path: string): string {
  if (!path) return cwd;
  let parts: string[];
  if (path.startsWith("/")) {
    parts = path.split("/").filter(Boolean);
  } else {
    parts = [...cwd.split("/").filter(Boolean), ...path.split("/").filter(Boolean)];
  }
  const resolved: string[] = [];
  for (const p of parts) {
    if (p === ".") continue;
    if (p === "..") { resolved.pop(); continue; }
    resolved.push(p);
  }
  return "/" + resolved.join("/");
}

function getNode(fs: Record<string, FSNode>, path: string): FSNode | null {
  if (path === "/") return fs["/"];
  const parts = path.split("/").filter(Boolean);
  let node = fs["/"];
  for (const p of parts) {
    if (node.type !== "dir" || !node.children?.[p]) return null;
    node = node.children[p];
  }
  return node;
}

function setNode(fs: Record<string, FSNode>, path: string, node: FSNode): Record<string, FSNode> {
  const newFS = JSON.parse(JSON.stringify(fs));
  const parts = path.split("/").filter(Boolean);
  const filename = parts.pop();
  if (!filename) return newFS;
  let current = newFS["/"];
  for (const p of parts) {
    if (!current.children?.[p]) {
      current.children = current.children || {};
      current.children[p] = { type: "dir", children: {} };
    }
    current = current.children[p];
  }
  current.children = current.children || {};
  current.children[filename] = node;
  return newFS;
}

function deleteNode(fs: Record<string, FSNode>, path: string): Record<string, FSNode> {
  const newFS = JSON.parse(JSON.stringify(fs));
  const parts = path.split("/").filter(Boolean);
  const filename = parts.pop();
  if (!filename) return newFS;
  let current = newFS["/"];
  for (const p of parts) {
    if (!current.children?.[p]) return newFS;
    current = current.children[p];
  }
  if (current.children) delete current.children[filename];
  return newFS;
}

// Command execution engine
function executeCommand(
  input: string,
  cwd: string,
  fs: Record<string, FSNode>,
  env: Record<string, string>,
  history: string[],
): { output: string; newCwd: string; newFS: Record<string, FSNode>; newEnv: Record<string, string> } {
  // Handle pipes
  if (input.includes("|")) {
    const cmds = input.split("|").map(c => c.trim());
    let lastOutput = "";
    let currentFS = fs;
    let currentCwd = cwd;
    let currentEnv = env;
    for (const cmd of cmds) {
      const result = executeSingleCommand(cmd, currentCwd, currentFS, currentEnv, history, lastOutput);
      lastOutput = result.output;
      currentFS = result.newFS;
      currentCwd = result.newCwd;
      currentEnv = result.newEnv;
    }
    return { output: lastOutput, newCwd: currentCwd, newFS: currentFS, newEnv: currentEnv };
  }

  // Handle redirections
  const redirMatch = input.match(/^(.+?)(?:\s*)(>{1,2}|2>)\s*(.+?)\s*$/);
  if (redirMatch) {
    const cmd = redirMatch[1].trim();
    const op = redirMatch[2];
    const target = redirMatch[3];
    if (op === "2>" && target === "/dev/null") {
      const result = executeSingleCommand(cmd, cwd, fs, env, history, "");
      return { ...result, output: result.output.replace(/.*error.*/gi, "").trim() };
    }
    const result = executeSingleCommand(cmd, cwd, fs, env, history, "");
    const filePath = resolvePath(cwd, target);
    const existingNode = getNode(fs, filePath);
    let content = result.output;
    if (op === ">>" && existingNode?.type === "file" && existingNode.content) {
      content = existingNode.content + "\n" + content;
    }
    const newFS = setNode(result.newFS, filePath, { type: "file", content });
    return { output: "", newCwd: result.newCwd, newFS, newEnv: result.newEnv };
  }

  // Handle semicolons
  if (input.includes(";")) {
    const cmds = input.split(";").map(c => c.trim()).filter(Boolean);
    let allOutput: string[] = [];
    let currentFS = fs;
    let currentCwd = cwd;
    let currentEnv = env;
    for (const cmd of cmds) {
      const result = executeCommand(cmd, currentCwd, currentFS, currentEnv, history);
      if (result.output) allOutput.push(result.output);
      currentFS = result.newFS;
      currentCwd = result.newCwd;
      currentEnv = result.newEnv;
    }
    return { output: allOutput.join("\n"), newCwd: currentCwd, newFS: currentFS, newEnv: currentEnv };
  }

  // Handle && and ||
  if (input.includes("&&")) {
    const cmds = input.split("&&").map(c => c.trim());
    let allOutput: string[] = [];
    let currentFS = fs;
    let currentCwd = cwd;
    let currentEnv = env;
    for (const cmd of cmds) {
      const result = executeCommand(cmd, currentCwd, currentFS, currentEnv, history);
      if (result.output) allOutput.push(result.output);
      currentFS = result.newFS;
      currentCwd = result.newCwd;
      currentEnv = result.newEnv;
    }
    return { output: allOutput.join("\n"), newCwd: currentCwd, newFS: currentFS, newEnv: currentEnv };
  }

  return executeSingleCommand(input, cwd, fs, env, history, "");
}

function executeSingleCommand(
  input: string,
  cwd: string,
  fs: Record<string, FSNode>,
  env: Record<string, string>,
  history: string[],
  pipedInput: string,
): { output: string; newCwd: string; newFS: Record<string, FSNode>; newEnv: Record<string, string> } {
  const expandVars = (s: string): string => {
    return s.replace(/\$(\w+)/g, (_, name) => env[name] || "")
            .replace(/\$\{(\w+)\}/g, (_, name) => env[name] || "")
            .replace("~", env.HOME || "/home/user");
  };

  const expanded = expandVars(input.trim());
  const tokens = expanded.match(/(?:[^\s"']+|"[^"]*"|'[^']*')+/g) || [];
  const cleanTokens = tokens.map(t => t.replace(/^["']|["']$/g, ""));
  const [cmd, ...args] = cleanTokens;

  if (!cmd) return { output: "", newCwd: cwd, newFS: fs, newEnv: env };

  switch (cmd) {
    case "echo": {
      const text = args.join(" ");
      if (text.startsWith("-e ")) {
        return { output: text.slice(3).replace(/\\n/g, "\n").replace(/\\t/g, "\t"), newCwd: cwd, newFS: fs, newEnv: env };
      }
      return { output: text, newCwd: cwd, newFS: fs, newEnv: env };
    }
    case "pwd":
      return { output: cwd, newCwd: cwd, newFS: fs, newEnv: env };

    case "cd": {
      let target = args[0] || env.HOME || "/home/user";
      if (target === "-") target = env.OLDPWD || cwd;
      const newPath = resolvePath(cwd, target);
      const node = getNode(fs, newPath);
      if (!node) return { output: `bash: cd: ${args[0]}: No such file or directory`, newCwd: cwd, newFS: fs, newEnv: env };
      if (node.type !== "dir") return { output: `bash: cd: ${args[0]}: Not a directory`, newCwd: cwd, newFS: fs, newEnv: env };
      const newEnv2 = { ...env, OLDPWD: cwd, PWD: newPath };
      return { output: "", newCwd: newPath, newFS: fs, newEnv: newEnv2 };
    }

    case "ls": {
      let showAll = false, longFormat = false;
      const paths: string[] = [];
      for (const a of args) {
        if (a.startsWith("-")) {
          if (a.includes("a") || a.includes("A")) showAll = true;
          if (a.includes("l")) longFormat = true;
        } else paths.push(a);
      }
      const targetPath = paths[0] ? resolvePath(cwd, paths[0]) : cwd;
      const node = getNode(fs, targetPath);
      if (!node) return { output: `ls: cannot access '${paths[0]}': No such file or directory`, newCwd: cwd, newFS: fs, newEnv: env };
      if (node.type === "file") return { output: paths[0] || targetPath.split("/").pop() || "", newCwd: cwd, newFS: fs, newEnv: env };
      let entries = Object.keys(node.children || {});
      if (!showAll) entries = entries.filter(e => !e.startsWith("."));
      entries.sort();
      if (longFormat) {
        const lines = entries.map(e => {
          const child = node.children![e];
          const isDir = child.type === "dir";
          const perm = isDir ? "drwxr-xr-x" : "-rw-r--r--";
          const size = child.content ? child.content.length.toString() : "4096";
          return `${perm}  1 user user ${size.padStart(6)} Jun  2 10:00 ${e}`;
        });
        return { output: `total ${entries.length * 4}\n` + lines.join("\n"), newCwd: cwd, newFS: fs, newEnv: env };
      }
      return { output: entries.join("  "), newCwd: cwd, newFS: fs, newEnv: env };
    }

    case "cat": {
      const catArgs = args.filter(a => !a.startsWith("-"));
      const showNumbers = args.includes("-n");

      if (catArgs.length === 0 && pipedInput) {
        return { output: pipedInput, newCwd: cwd, newFS: fs, newEnv: env };
      }

      const outputs: string[] = [];
      for (const path of catArgs) {
        const fullPath = resolvePath(cwd, path);
        const node = getNode(fs, fullPath);
        if (!node) { outputs.push(`cat: ${path}: No such file or directory`); continue; }
        if (node.type === "dir") { outputs.push(`cat: ${path}: Is a directory`); continue; }
        if (node.permissions === "r--------") { outputs.push(`cat: ${path}: Permission denied`); continue; }
        let content = node.content || "";
        if (showNumbers) {
          content = content.split("\n").map((line, i) => `     ${i + 1}\t${line}`).join("\n");
        }
        outputs.push(content);
      }
      return { output: outputs.join("\n"), newCwd: cwd, newFS: fs, newEnv: env };
    }

    case "head": {
      let n = 10;
      const headPaths: string[] = [];
      for (let i = 0; i < args.length; i++) {
        if (args[i] === "-n" && args[i + 1]) { n = parseInt(args[i + 1]); i++; }
        else if (args[i].startsWith("-") && !isNaN(parseInt(args[i].slice(1)))) { n = parseInt(args[i].slice(1)); }
        else if (!args[i].startsWith("-")) headPaths.push(args[i]);
      }
      const text = headPaths.length === 0 ? pipedInput : (() => {
        const p = resolvePath(cwd, headPaths[0]);
        const node = getNode(fs, p);
        return node?.content || `head: cannot open '${headPaths[0]}' for reading: No such file or directory`;
      })();
      return { output: text.split("\n").slice(0, n).join("\n"), newCwd: cwd, newFS: fs, newEnv: env };
    }

    case "tail": {
      let n = 10;
      const tailPaths: string[] = [];
      for (let i = 0; i < args.length; i++) {
        if (args[i] === "-n" && args[i + 1]) { n = parseInt(args[i + 1]); i++; }
        else if (!args[i].startsWith("-")) tailPaths.push(args[i]);
      }
      const text = tailPaths.length === 0 ? pipedInput : (() => {
        const p = resolvePath(cwd, tailPaths[0]);
        const node = getNode(fs, p);
        return node?.content || "";
      })();
      return { output: text.split("\n").slice(-n).join("\n"), newCwd: cwd, newFS: fs, newEnv: env };
    }

    case "grep": {
      let invert = false, caseI = false, showNum = false, countOnly = false;
      let pattern = "";
      const grepPaths: string[] = [];
      for (const a of args) {
        if (a.startsWith("-")) {
          if (a.includes("v")) invert = true;
          if (a.includes("i")) caseI = true;
          if (a.includes("n")) showNum = true;
          if (a.includes("c")) countOnly = true;
        } else if (!pattern) pattern = a;
        else grepPaths.push(a);
      }
      const text = grepPaths.length === 0 ? pipedInput : (() => {
        const p = resolvePath(cwd, grepPaths[0]);
        const n = getNode(fs, p);
        return n?.content || "";
      })();
      const regex = new RegExp(pattern, caseI ? "i" : "");
      const lines = text.split("\n");
      const matches = lines.filter((l, _i) => invert ? !regex.test(l) : regex.test(l));
      if (countOnly) return { output: matches.length.toString(), newCwd: cwd, newFS: fs, newEnv: env };
      const output = showNum
        ? matches.map(l => `${lines.indexOf(l) + 1}:${l}`).join("\n")
        : matches.join("\n");
      return { output, newCwd: cwd, newFS: fs, newEnv: env };
    }

    case "wc": {
      const countLines = args.includes("-l");
      const countWords = args.includes("-w");
      const countChars = args.includes("-c");
      const wcPaths = args.filter(a => !a.startsWith("-"));
      const text = wcPaths.length === 0 ? pipedInput : (() => {
        const p = resolvePath(cwd, wcPaths[0]);
        const n = getNode(fs, p);
        return n?.content || "";
      })();
      const lines = text.split("\n").length;
      const words = text.split(/\s+/).filter(Boolean).length;
      const chars = text.length;
      if (countLines) return { output: `${lines}${wcPaths[0] ? " " + wcPaths[0] : ""}`, newCwd: cwd, newFS: fs, newEnv: env };
      if (countWords) return { output: `${words}${wcPaths[0] ? " " + wcPaths[0] : ""}`, newCwd: cwd, newFS: fs, newEnv: env };
      if (countChars) return { output: `${chars}${wcPaths[0] ? " " + wcPaths[0] : ""}`, newCwd: cwd, newFS: fs, newEnv: env };
      return { output: `  ${lines}  ${words} ${chars}${wcPaths[0] ? " " + wcPaths[0] : ""}`, newCwd: cwd, newFS: fs, newEnv: env };
    }

    case "cut": {
      let delimiter = "\t", field = "";
      for (let i = 0; i < args.length; i++) {
        if (args[i] === "-d" && args[i + 1]) { delimiter = args[i + 1]; i++; }
        else if (args[i].startsWith("-d")) delimiter = args[i].slice(2);
        else if (args[i] === "-f" && args[i + 1]) { field = args[i + 1]; i++; }
        else if (args[i].startsWith("-f")) field = args[i].slice(2);
      }
      const cutPaths = args.filter(a => !a.startsWith("-") && a !== delimiter && a !== field);
      const text = cutPaths.length === 0 ? pipedInput : (() => {
        const p = resolvePath(cwd, cutPaths[0]);
        const n = getNode(fs, p);
        return n?.content || "";
      })();
      const fieldNum = parseInt(field) - 1;
      const result = text.split("\n").map(line => {
        const parts = line.split(delimiter);
        return fieldNum >= 0 ? (parts[fieldNum] || "") : line;
      }).join("\n");
      return { output: result, newCwd: cwd, newFS: fs, newEnv: env };
    }

    case "sort": {
      let numeric = false, reverse = false;
      const sortPaths: string[] = [];
      for (const a of args) {
        if (a === "-n") numeric = true;
        else if (a === "-r") reverse = true;
        else if (a === "-rn" || a === "-nr") { numeric = true; reverse = true; }
        else if (!a.startsWith("-")) sortPaths.push(a);
      }
      const text = sortPaths.length === 0 ? pipedInput : (() => {
        const p = resolvePath(cwd, sortPaths[0]);
        const n = getNode(fs, p);
        return n?.content || "";
      })();
      let lines = text.split("\n").filter(Boolean);
      if (numeric) lines.sort((a, b) => parseInt(a) - parseInt(b));
      else lines.sort();
      if (reverse) lines.reverse();
      return { output: lines.join("\n"), newCwd: cwd, newFS: fs, newEnv: env };
    }

    case "uniq": {
      const countMode = args.includes("-c");
      const text = pipedInput || "";
      const lines = text.split("\n");
      if (countMode) {
        const counts: { line: string; count: number }[] = [];
        for (const l of lines) {
          if (counts.length && counts[counts.length - 1].line === l) counts[counts.length - 1].count++;
          else counts.push({ line: l, count: 1 });
        }
        return { output: counts.map(c => `      ${c.count} ${c.line}`).join("\n"), newCwd: cwd, newFS: fs, newEnv: env };
      }
      const unique = lines.filter((l, i) => i === 0 || l !== lines[i - 1]);
      return { output: unique.join("\n"), newCwd: cwd, newFS: fs, newEnv: env };
    }

    case "tr": {
      const from = args[0]?.replace(/'/g, "") || "";
      const to = args[1]?.replace(/'/g, "") || "";
      let text = pipedInput || "";
      if (from === "a-z" && to === "A-Z") text = text.toUpperCase();
      else if (from === "A-Z" && to === "a-z") text = text.toLowerCase();
      return { output: text, newCwd: cwd, newFS: fs, newEnv: env };
    }

    case "touch": {
      let newFS = fs;
      for (const a of args) {
        if (a.startsWith("-")) continue;
        const p = resolvePath(cwd, a);
        if (!getNode(fs, p)) {
          newFS = setNode(newFS, p, { type: "file", content: "" });
        }
      }
      return { output: "", newCwd: cwd, newFS, newEnv: env };
    }

    case "mkdir": {
      let newFS = fs;
      const makeParents = args.includes("-p");
      for (const a of args) {
        if (a.startsWith("-")) continue;
        // Handle brace expansion
        const expanded = expandBraces(a);
        for (const ea of expanded) {
          const p = resolvePath(cwd, ea);
          if (makeParents) {
            const parts = p.split("/").filter(Boolean);
            let currentPath = "";
            for (const part of parts) {
              currentPath += "/" + part;
              if (!getNode(newFS, currentPath)) {
                newFS = setNode(newFS, currentPath, { type: "dir", children: {} });
              }
            }
          } else {
            newFS = setNode(newFS, p, { type: "dir", children: {} });
          }
        }
      }
      return { output: "", newCwd: cwd, newFS, newEnv: env };
    }

    case "rm": {
      let newFS = fs;
      const recursive = args.includes("-r") || args.includes("-rf") || args.includes("-fr");
      for (const a of args) {
        if (a.startsWith("-")) continue;
        const p = resolvePath(cwd, a);
        const node = getNode(newFS, p);
        if (!node) continue;
        if (node.type === "dir" && !recursive) {
          return { output: `rm: cannot remove '${a}': Is a directory`, newCwd: cwd, newFS: fs, newEnv: env };
        }
        newFS = deleteNode(newFS, p);
      }
      return { output: "", newCwd: cwd, newFS: newFS, newEnv: env };
    }

    case "rmdir": {
      let newFS = fs;
      for (const a of args) {
        if (a.startsWith("-")) continue;
        const p = resolvePath(cwd, a);
        const node = getNode(newFS, p);
        if (!node) return { output: `rmdir: failed to remove '${a}': No such file or directory`, newCwd: cwd, newFS: fs, newEnv: env };
        if (node.type !== "dir") return { output: `rmdir: failed to remove '${a}': Not a directory`, newCwd: cwd, newFS: fs, newEnv: env };
        if (Object.keys(node.children || {}).length > 0) return { output: `rmdir: failed to remove '${a}': Directory not empty`, newCwd: cwd, newFS: fs, newEnv: env };
        newFS = deleteNode(newFS, p);
      }
      return { output: "", newCwd: cwd, newFS: newFS, newEnv: env };
    }

    case "cp": {
      const cpArgs = args.filter(a => !a.startsWith("-"));
      if (cpArgs.length < 2) return { output: "cp: missing destination file operand", newCwd: cwd, newFS: fs, newEnv: env };
      const src = resolvePath(cwd, cpArgs[0]);
      const dest = resolvePath(cwd, cpArgs[1]);
      const srcNode = getNode(fs, src);
      if (!srcNode) return { output: `cp: cannot stat '${cpArgs[0]}': No such file or directory`, newCwd: cwd, newFS: fs, newEnv: env };
      const newFS = setNode(fs, dest, JSON.parse(JSON.stringify(srcNode)));
      return { output: "", newCwd: cwd, newFS, newEnv: env };
    }

    case "mv": {
      const mvArgs = args.filter(a => !a.startsWith("-"));
      if (mvArgs.length < 2) return { output: "mv: missing destination file operand", newCwd: cwd, newFS: fs, newEnv: env };
      const src = resolvePath(cwd, mvArgs[0]);
      const dest = resolvePath(cwd, mvArgs[1]);
      const srcNode = getNode(fs, src);
      if (!srcNode) return { output: `mv: cannot stat '${mvArgs[0]}': No such file or directory`, newCwd: cwd, newFS: fs, newEnv: env };
      let newFS = setNode(fs, dest, JSON.parse(JSON.stringify(srcNode)));
      newFS = deleteNode(newFS, src);
      return { output: "", newCwd: cwd, newFS, newEnv: env };
    }

    case "ln": {
      const symbolic = args.includes("-s");
      const lnArgs = args.filter(a => !a.startsWith("-"));
      if (lnArgs.length < 2) return { output: "ln: missing operand", newCwd: cwd, newFS: fs, newEnv: env };
      const target = resolvePath(cwd, lnArgs[0]);
      const linkPath = resolvePath(cwd, lnArgs[1]);
      const targetNode = getNode(fs, target);
      if (!targetNode && !symbolic) return { output: `ln: cannot create link '${lnArgs[1]}': No such file or directory`, newCwd: cwd, newFS: fs, newEnv: env };
      const linkNode: FSNode = { type: "file", content: symbolic ? `-> ${lnArgs[0]}` : targetNode?.content || "" };
      const newFS = setNode(fs, linkPath, linkNode);
      return { output: "", newCwd: cwd, newFS, newEnv: env };
    }

    case "find": {
      const findPath = args[0] && !args[0].startsWith("-") ? resolvePath(cwd, args[0]) : cwd;
      let namePattern = "";
      let typeFilter = "";
      for (let i = 0; i < args.length; i++) {
        if (args[i] === "-name" && args[i + 1]) { namePattern = args[i + 1].replace(/['"]/g, ""); i++; }
        if (args[i] === "-type" && args[i + 1]) { typeFilter = args[i + 1]; i++; }
      }
      const results: string[] = [];
      function walkFind(path: string, node: FSNode) {
        const name = path.split("/").pop() || "";
        let match = true;
        if (namePattern) {
          const regex = new RegExp("^" + namePattern.replace(/\*/g, ".*").replace(/\?/g, ".") + "$");
          match = regex.test(name);
        }
        if (typeFilter === "d" && node.type !== "dir") match = false;
        if (typeFilter === "f" && node.type !== "file") match = false;
        if (match) results.push(path);
        if (node.type === "dir" && node.children) {
          for (const [childName, childNode] of Object.entries(node.children)) {
            walkFind(path === "/" ? `/${childName}` : `${path}/${childName}`, childNode);
          }
        }
      }
      const findNode = getNode(fs, findPath);
      if (findNode) walkFind(findPath, findNode);
      return { output: results.join("\n"), newCwd: cwd, newFS: fs, newEnv: env };
    }

    case "chmod": {
      // Simulated - just acknowledge
      return { output: "", newCwd: cwd, newFS: fs, newEnv: env };
    }
    case "chown":
    case "chgrp":
      return { output: "", newCwd: cwd, newFS: fs, newEnv: env };

    case "whoami":
      return { output: "user", newCwd: cwd, newFS: fs, newEnv: env };
    case "id":
      return { output: "uid=1000(user) gid=1000(user) groups=1000(user),27(sudo)", newCwd: cwd, newFS: fs, newEnv: env };
    case "hostname":
      return { output: "linux-study", newCwd: cwd, newFS: fs, newEnv: env };
    case "uname": {
      if (args.includes("-a")) return { output: "Linux linux-study 6.8.0-45-generic #45-Ubuntu SMP PREEMPT_DYNAMIC x86_64 GNU/Linux", newCwd: cwd, newFS: fs, newEnv: env };
      if (args.includes("-r")) return { output: "6.8.0-45-generic", newCwd: cwd, newFS: fs, newEnv: env };
      return { output: "Linux", newCwd: cwd, newFS: fs, newEnv: env };
    }
    case "date":
      return { output: new Date().toString(), newCwd: cwd, newFS: fs, newEnv: env };
    case "cal": {
      const now = new Date();
      const month = now.toLocaleString("en-US", { month: "long" });
      const year = now.getFullYear();
      return { output: `     ${month} ${year}\nSu Mo Tu We Th Fr Sa\n                1  2\n 3  4  5  6  7  8  9\n10 11 12 13 14 15 16\n17 18 19 20 21 22 23\n24 25 26 27 28 29 30`, newCwd: cwd, newFS: fs, newEnv: env };
    }
    case "uptime":
      return { output: " 10:00:01 up 1 day,  2:30,  1 user,  load average: 0.15, 0.10, 0.05", newCwd: cwd, newFS: fs, newEnv: env };
    case "who":
      return { output: "user     pts/0        2026-06-02 10:00 (web-terminal)", newCwd: cwd, newFS: fs, newEnv: env };
    case "groups":
      return { output: "user sudo", newCwd: cwd, newFS: fs, newEnv: env };
    case "lscpu":
      return { output: "Architecture:          x86_64\nCPU op-mode(s):        32-bit, 64-bit\nCPU(s):                12\nModel name:            Intel(R) Core(TM) i7-12700K @ 3.60GHz\nThread(s) per core:    2\nCore(s) per socket:    6\nSocket(s):             1\nL1d cache:             288 KiB\nL1i cache:             192 KiB\nL2 cache:              7.5 MiB\nL3 cache:              25 MiB", newCwd: cwd, newFS: fs, newEnv: env };
    case "lsblk":
      return { output: "NAME   MAJ:MIN RM   SIZE RO TYPE MOUNTPOINT\nsda      8:0    0    50G  0 disk \n├─sda1   8:1    0    40G  0 part /\n├─sda2   8:2    0     6G  0 part /home\n└─sda3   8:3    0     4G  0 part [SWAP]", newCwd: cwd, newFS: fs, newEnv: env };
    case "free":
      return { output: "              total        used        free      shared  buff/cache   available\nMem:           16Gi       4.2Gi       8.0Gi       256Mi       3.8Gi        12Gi\nSwap:         4.0Gi          0B       4.0Gi", newCwd: cwd, newFS: fs, newEnv: env };
    case "df":
      return { output: "Filesystem     Size  Used Avail Use% Mounted on\n/dev/sda1       40G   12G   26G  32% /\n/dev/sda2      5.8G  1.2G  4.3G  22% /home\ntmpfs          7.8G  256M  7.6G   4% /dev/shm\ntmpfs          1.6G  1.2M  1.6G   1% /run", newCwd: cwd, newFS: fs, newEnv: env };
    case "du":
      return { output: args.includes("-sh") ? "1.2G\t" + (args.filter(a => !a.startsWith("-"))[0] || ".") : "1200000\t.", newCwd: cwd, newFS: fs, newEnv: env };
    case "ps": {
      if (args.includes("aux") || args.join("").includes("ef")) {
        return { output: "USER       PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND\nroot         1  0.0  0.1 169344 13320 ?        Ss   Jun01   0:02 /sbin/init\nroot         2  0.0  0.0      0     0 ?        S    Jun01   0:00 [kthreadd]\nroot       102  0.0  0.2  68456 18564 ?        Ss   Jun01   0:01 /lib/systemd/systemd-journald\nroot       145  0.0  0.1  24684  8724 ?        Ss   Jun01   0:00 /lib/systemd/systemd-udevd\nuser      1234  0.1  0.3 234567 25432 pts/0    Ss   10:00   0:01 -bash\nuser      5678  0.0  0.1  12345  6789 pts/0    R+   10:00   0:00 ps aux", newCwd: cwd, newFS: fs, newEnv: env };
      }
      return { output: "  PID TTY          TIME CMD\n 1234 pts/0    00:00:01 bash\n 5679 pts/0    00:00:00 ps", newCwd: cwd, newFS: fs, newEnv: env };
    }
    case "top":
      return { output: "top - 10:00:01 up 1 day,  2:30,  1 user,  load average: 0.15, 0.10, 0.05\nTasks: 142 total,   1 running, 141 sleeping,   0 stopped,   0 zombie\n%Cpu(s):  2.3 us,  0.7 sy,  0.0 ni, 96.8 id,  0.2 wa,  0.0 hi,  0.0 si\nMiB Mem :  16384.0 total,   8192.0 free,   4300.0 used,   3892.0 buff/cache\nMiB Swap:   4096.0 total,   4096.0 free,      0.0 used.  12288.0 avail Mem\n\n  PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM   COMMAND\n    1 root      20   0  169344  13320   8448 S   0.0   0.1   systemd\n 1234 user      20   0  234567  25432  17280 S   0.1   0.3   bash\n(Press q to quit — simulated snapshot)", newCwd: cwd, newFS: fs, newEnv: env };
    case "kill":
      return { output: "", newCwd: cwd, newFS: fs, newEnv: env };
    case "ip": {
      if (args[0] === "addr" || args[0] === "a") return { output: "1: lo: <LOOPBACK,UP> mtu 65536\n    inet 127.0.0.1/8 scope host lo\n2: eth0: <BROADCAST,MULTICAST,UP> mtu 1500\n    inet 192.168.1.100/24 brd 192.168.1.255 scope global eth0\n    inet6 fe80::1/64 scope link", newCwd: cwd, newFS: fs, newEnv: env };
      if (args[0] === "route") return { output: "default via 192.168.1.1 dev eth0 proto static\n192.168.1.0/24 dev eth0 proto kernel scope link src 192.168.1.100", newCwd: cwd, newFS: fs, newEnv: env };
      if (args[0] === "link") return { output: "1: lo: <LOOPBACK,UP> mtu 65536 state UNKNOWN\n    link/loopback 00:00:00:00:00:00\n2: eth0: <BROADCAST,MULTICAST,UP> mtu 1500 state UP\n    link/ether 52:54:00:12:34:56", newCwd: cwd, newFS: fs, newEnv: env };
      return { output: "Usage: ip [ OPTIONS ] OBJECT { COMMAND | help }", newCwd: cwd, newFS: fs, newEnv: env };
    }
    case "ping":
      return { output: `PING ${args[args.length - 1] || "localhost"} (93.184.216.34) 56(84) bytes of data.\n64 bytes from 93.184.216.34: icmp_seq=1 ttl=56 time=11.2 ms\n64 bytes from 93.184.216.34: icmp_seq=2 ttl=56 time=10.8 ms\n64 bytes from 93.184.216.34: icmp_seq=3 ttl=56 time=11.0 ms\n--- ${args[args.length - 1] || "localhost"} ping statistics ---\n3 packets transmitted, 3 received, 0% packet loss, time 2003ms`, newCwd: cwd, newFS: fs, newEnv: env };
    case "ss":
      return { output: "State    Recv-Q  Send-Q  Local Address:Port    Peer Address:Port\nLISTEN   0       128     0.0.0.0:22             0.0.0.0:*\nLISTEN   0       511     0.0.0.0:80             0.0.0.0:*\nLISTEN   0       511     0.0.0.0:443            0.0.0.0:*\nESTAB    0       0       192.168.1.100:22       192.168.1.50:54321", newCwd: cwd, newFS: fs, newEnv: env };

    case "history": {
      const lines = history.map((h, i) => `  ${i + 1}  ${h}`);
      return { output: lines.join("\n"), newCwd: cwd, newFS: fs, newEnv: env };
    }
    case "env":
      return { output: Object.entries(env).map(([k, v]) => `${k}=${v}`).join("\n"), newCwd: cwd, newFS: fs, newEnv: env };
    case "export": {
      if (args[0]) {
        const [key, ...rest] = args[0].split("=");
        if (rest.length) {
          return { output: "", newCwd: cwd, newFS: fs, newEnv: { ...env, [key]: rest.join("=").replace(/^["']|["']$/g, "") } };
        }
      }
      return { output: "", newCwd: cwd, newFS: fs, newEnv: env };
    }
    case "clear":
      return { output: "\x1b[CLEAR]", newCwd: cwd, newFS: fs, newEnv: env };
    case "man":
      return { output: `No manual entry for ${args[args.length - 1] || "man"}\n(Tip: man pages are simulated. Try 'help' for available commands.)`, newCwd: cwd, newFS: fs, newEnv: env };
    case "help":
      return { output: "Available commands:\n  Navigation: cd, ls, pwd, find\n  File ops:   touch, mkdir, rm, rmdir, cp, mv, ln, chmod, chown\n  Text:       cat, head, tail, grep, cut, sort, uniq, wc, tr, echo\n  System:     ps, top, kill, free, df, du, uname, hostname, uptime, date, cal\n  User:       whoami, id, who, groups\n  Network:    ip, ping, ss\n  Archive:    tar (simulated)\n  Other:      history, env, export, clear, help\n\nThis is a simulated Linux terminal for practicing commands.\nPipes (|), redirection (>, >>), semicolons (;), and && are supported.", newCwd: cwd, newFS: fs, newEnv: env };

    case "tar": {
      // Simulated tar
      if (args.some(a => a.includes("c"))) {
        return { output: "(archive created — simulated)", newCwd: cwd, newFS: fs, newEnv: env };
      }
      if (args.some(a => a.includes("t"))) {
        return { output: "(archive listing — simulated)", newCwd: cwd, newFS: fs, newEnv: env };
      }
      if (args.some(a => a.includes("x"))) {
        return { output: "(archive extracted — simulated)", newCwd: cwd, newFS: fs, newEnv: env };
      }
      return { output: "tar: You must specify one of the '-Acdtrux' options", newCwd: cwd, newFS: fs, newEnv: env };
    }

    case "gzip":
    case "gunzip":
    case "bzip2":
    case "xz":
    case "zip":
    case "unzip":
      return { output: `(${cmd} — simulated)`, newCwd: cwd, newFS: fs, newEnv: env };

    case "sed": {
      const sedExpr = args[0] || "";
      const sedPaths = args.slice(1).filter(a => !a.startsWith("-"));
      const text = sedPaths.length === 0 ? pipedInput : (() => {
        const p = resolvePath(cwd, sedPaths[0]);
        const n = getNode(fs, p);
        return n?.content || "";
      })();
      const sedMatch = sedExpr.match(/^s\/(.+?)\/(.*)\/([gi]*)$/);
      if (sedMatch) {
        const [, pattern, replacement, flags] = sedMatch;
        const regex = new RegExp(pattern, flags.includes("i") ? "gi" : flags.includes("g") ? "g" : "");
        return { output: text.replace(regex, replacement.replace(/\\t/g, "\t").replace(/\\n/g, "\n")), newCwd: cwd, newFS: fs, newEnv: env };
      }
      return { output: text, newCwd: cwd, newFS: fs, newEnv: env };
    }

    case "awk": {
      const awkArgs = args.filter(a => !a.startsWith("-"));
      let separator = " ";
      for (let i = 0; i < args.length; i++) {
        if (args[i] === "-F" && args[i + 1]) { separator = args[i + 1]; i++; }
        else if (args[i].startsWith("-F")) separator = args[i].slice(2);
      }
      const awkPaths = awkArgs.length > 1 ? [awkArgs[1]] : [];
      const text = awkPaths.length === 0 ? pipedInput : (() => {
        const p = resolvePath(cwd, awkPaths[0]);
        const n = getNode(fs, p);
        return n?.content || "";
      })();
      // Simple awk simulation for common patterns
      const program = awkArgs[0] || "";
      const printMatch = program.match(/\{print\s+\$(\d+)\}/);
      if (printMatch) {
        const field = parseInt(printMatch[1]) - 1;
        const result = text.split("\n").map(line => {
          const parts = line.split(separator).filter(Boolean);
          return parts[field] || "";
        }).join("\n");
        return { output: result, newCwd: cwd, newFS: fs, newEnv: env };
      }
      // Sum pattern
      if (program.includes("sum+=$")) {
        const fieldMatch = program.match(/sum\+=\$(\d+)/);
        const field = fieldMatch ? parseInt(fieldMatch[1]) - 1 : 0;
        let sum = 0;
        const lines = text.split("\n").filter(Boolean);
        for (const line of lines) {
          const parts = line.split(separator).filter(Boolean);
          const val = parseFloat(parts[field] || "0");
          if (!isNaN(val)) sum += val;
        }
        return { output: `Average: ${(sum / lines.length).toFixed(0)}`, newCwd: cwd, newFS: fs, newEnv: env };
      }
      return { output: text, newCwd: cwd, newFS: fs, newEnv: env };
    }

    case "umask":
      return { output: args.length ? "" : "0022", newCwd: cwd, newFS: fs, newEnv: env };

    case "lsmod":
      return { output: "Module                  Size  Used by\next4                  876544  1\nmbcache                16384  1 ext4\njbd2                  131072  1 ext4\nsd_mod                 61440  3\nahci                   40960  1\nlibahci                36864  1 ahci", newCwd: cwd, newFS: fs, newEnv: env };

    case "lspci":
      return { output: "00:00.0 Host bridge: Intel Corporation 12th Gen Core Processor Host Bridge\n00:02.0 VGA compatible controller: Intel Corporation Alder Lake-S GT1\n00:1f.2 SATA controller: Intel Corporation Alder Lake-S PCH SATA Controller\n00:1f.3 Audio device: Intel Corporation Alder Lake-S HD Audio Controller", newCwd: cwd, newFS: fs, newEnv: env };

    case "seq": {
      const start = args.length >= 2 ? parseInt(args[0]) : 1;
      const end = parseInt(args[args.length - 1]);
      const result = [];
      for (let i = start; i <= end; i++) result.push(i.toString());
      return { output: result.join("\n"), newCwd: cwd, newFS: fs, newEnv: env };
    }

    case "od":
      return { output: "0000000 4865 6c6c 6f20 576f 726c 640a\n0000014", newCwd: cwd, newFS: fs, newEnv: env };

    default: {
      // Handle variable assignment: VAR=value
      if (input.includes("=") && !input.includes(" ")) {
        const [key, ...rest] = input.split("=");
        if (/^[A-Za-z_]\w*$/.test(key)) {
          return { output: "", newCwd: cwd, newFS: fs, newEnv: { ...env, [key]: rest.join("=").replace(/^["']|["']$/g, "") } };
        }
      }
      // Handle heredoc-like cat > file
      if (input.startsWith("cat >") || input.startsWith("cat>")) {
        return { output: "(file written — simulated)", newCwd: cwd, newFS: fs, newEnv: env };
      }
      // Handle for loops (simplified)
      if (input.startsWith("for ")) {
        return { output: "(loop executed — simulated)", newCwd: cwd, newFS: fs, newEnv: env };
      }
      return { output: `bash: ${cmd}: command not found`, newCwd: cwd, newFS: fs, newEnv: env };
    }
  }
}

// Brace expansion: {a,b,c} -> [a, b, c]
function expandBraces(input: string): string[] {
  const match = input.match(/^(.*)\{([^}]+)\}(.*)$/);
  if (!match) return [input];
  const [, prefix, content, suffix] = match;
  return content.split(",").flatMap(item => expandBraces(`${prefix}${item}${suffix}`));
}

interface TerminalProps {
  initialCommands?: string[];
  labMode?: boolean;
  className?: string;
}

export function LinuxTerminal({ initialCommands, className }: TerminalProps) {
  const [fs, setFs] = useState(createDefaultFS);
  const [cwd, setCwd] = useState("/home/user");
  const [env, setEnv] = useState<Record<string, string>>({
    HOME: "/home/user",
    USER: "user",
    SHELL: "/bin/bash",
    PATH: "/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin",
    PWD: "/home/user",
    HOSTNAME: "linux-study",
    TERM: "xterm-256color",
    LANG: "en_US.UTF-8",
    OLDPWD: "/home/user",
  });
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [lines, setLines] = useState<Array<{ type: "prompt" | "output"; content: string }>>([
    { type: "output", content: "Welcome to Linux Essentials Study Terminal v1.0" },
    { type: "output", content: 'Type "help" for available commands.\n' },
  ]);
  const [currentInput, setCurrentInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  useEffect(() => {
    // Run initial commands
    if (initialCommands) {
      let currentFS = fs;
      let currentCwd = cwd;
      let currentEnv = env;
      const newLines = [...lines];
      for (const cmd of initialCommands) {
        const result = executeCommand(cmd, currentCwd, currentFS, currentEnv, history);
        newLines.push({ type: "prompt", content: `user@linux-study:${currentCwd}$ ${cmd}` });
        if (result.output && result.output !== "\x1b[CLEAR]") {
          newLines.push({ type: "output", content: result.output });
        }
        currentFS = result.newFS;
        currentCwd = result.newCwd;
        currentEnv = result.newEnv;
      }
      setFs(currentFS);
      setCwd(currentCwd);
      setEnv(currentEnv);
      setLines(newLines);
    }
  }, []); // eslint-disable-line

  const handleCommand = useCallback((input: string) => {
    const trimmed = input.trim();
    if (!trimmed) {
      setLines(prev => [...prev, { type: "prompt", content: `user@linux-study:${cwd}$ ` }]);
      return;
    }

    const newHistory = [...history, trimmed];
    setHistory(newHistory);
    setHistoryIndex(-1);

    const result = executeCommand(trimmed, cwd, fs, env, newHistory);

    if (result.output === "\x1b[CLEAR]") {
      setLines([]);
    } else {
      setLines(prev => {
        const newLines = [...prev, { type: "prompt" as const, content: `user@linux-study:${cwd}$ ${trimmed}` }];
        if (result.output) {
          newLines.push({ type: "output" as const, content: result.output });
        }
        return newLines;
      });
    }

    setFs(result.newFS);
    setCwd(result.newCwd);
    setEnv(result.newEnv);
  }, [cwd, fs, env, history]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleCommand(currentInput);
      setCurrentInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0) {
        const newIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setCurrentInput(history[newIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex >= 0) {
        const newIndex = historyIndex + 1;
        if (newIndex >= history.length) {
          setHistoryIndex(-1);
          setCurrentInput("");
        } else {
          setHistoryIndex(newIndex);
          setCurrentInput(history[newIndex]);
        }
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      // Simple tab completion
      const parts = currentInput.split(" ");
      const last = parts[parts.length - 1];
      if (last) {
        const dir = last.includes("/") ? resolvePath(cwd, last.substring(0, last.lastIndexOf("/"))) : cwd;
        const prefix = last.includes("/") ? last.substring(last.lastIndexOf("/") + 1) : last;
        const node = getNode(fs, dir);
        if (node?.type === "dir" && node.children) {
          const matches = Object.keys(node.children).filter(n => n.startsWith(prefix));
          if (matches.length === 1) {
            parts[parts.length - 1] = last.includes("/")
              ? last.substring(0, last.lastIndexOf("/") + 1) + matches[0]
              : matches[0];
            const child = node.children[matches[0]];
            if (child.type === "dir") parts[parts.length - 1] += "/";
            setCurrentInput(parts.join(" "));
          }
        }
      }
    } else if (e.ctrlKey && e.key === "l") {
      e.preventDefault();
      setLines([]);
    } else if (e.ctrlKey && e.key === "c") {
      setLines(prev => [...prev, { type: "prompt", content: `user@linux-study:${cwd}$ ${currentInput}^C` }]);
      setCurrentInput("");
    }
  };

  const focusInput = () => inputRef.current?.focus();

  const prompt = `user@linux-study:${cwd}$ `;

  return (
    <div
      ref={containerRef}
      className={`bg-gray-950 rounded-lg border border-gray-800 font-mono text-sm overflow-hidden flex flex-col ${className || ""}`}
      onClick={focusInput}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-2 bg-gray-900 border-b border-gray-800">
        <div className="flex gap-1.5">
          <div className="size-3 rounded-full bg-red-500/80" />
          <div className="size-3 rounded-full bg-yellow-500/80" />
          <div className="size-3 rounded-full bg-green-500/80" />
        </div>
        <span className="text-gray-400 text-xs ml-2">user@linux-study: {cwd}</span>
      </div>

      {/* Terminal output */}
      <div ref={scrollRef} className="flex-1 overflow-auto p-4 min-h-[300px]">
        {lines.map((line, i) => (
          <div key={i} className="whitespace-pre-wrap break-all">
            {line.type === "prompt" ? (
              <span>
                <span className="text-green-400">{line.content.split("$")[0]}$</span>
                <span className="text-gray-200">{line.content.split("$").slice(1).join("$")}</span>
              </span>
            ) : (
              <span className="text-gray-300">{line.content}</span>
            )}
          </div>
        ))}

        {/* Current input line */}
        <div className="flex whitespace-pre">
          <span className="text-green-400">{prompt}</span>
          <span className="text-gray-200 relative">
            {currentInput}
            <span className="inline-block w-2 h-4 bg-green-400 animate-pulse ml-0.5 align-middle" />
          </span>
        </div>
        <input
          ref={inputRef}
          type="text"
          value={currentInput}
          onChange={(e) => setCurrentInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="sr-only"
          autoFocus
          spellCheck={false}
          autoComplete="off"
        />
      </div>
    </div>
  );
}
