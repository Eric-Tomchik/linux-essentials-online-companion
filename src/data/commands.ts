export interface Command {
  command: string;
  purpose: string;
  options: string;
  example?: string;
}

export interface CommandCategory {
  name: string;
  icon: string;
  commands: Command[];
}

export const COMMAND_REFERENCE: CommandCategory[] = [
  {
    name: "File Management",
    icon: "📁",
    commands: [
      { command: "ls", purpose: "List directory contents", options: "-l, -a, -h, -R, -t, -S", example: "ls -lah /home" },
      { command: "cd", purpose: "Change directory", options: "- (previous), ~ (home)", example: "cd /var/log" },
      { command: "pwd", purpose: "Print working directory", options: "", example: "pwd" },
      { command: "cp", purpose: "Copy files/directories", options: "-r, -i, -p, -v", example: "cp -r src/ backup/" },
      { command: "mv", purpose: "Move/rename", options: "-i, -v", example: "mv old.txt new.txt" },
      { command: "rm", purpose: "Remove files/directories", options: "-r, -f, -i", example: "rm -rf temp/" },
      { command: "mkdir", purpose: "Create directories", options: "-p (parents)", example: "mkdir -p a/b/c" },
      { command: "rmdir", purpose: "Remove empty directories", options: "", example: "rmdir empty_dir/" },
      { command: "touch", purpose: "Create file / update timestamp", options: "-t", example: "touch newfile.txt" },
      { command: "find", purpose: "Search for files", options: "-name, -type, -size, -exec", example: 'find / -name "*.conf"' },
      { command: "locate", purpose: "Fast file search (database)", options: "", example: "locate httpd.conf" },
      { command: "ln", purpose: "Create links", options: "-s (symbolic)", example: "ln -s /etc/hosts link" },
    ],
  },
  {
    name: "Text Processing",
    icon: "📝",
    commands: [
      { command: "cat", purpose: "Display file contents", options: "-n (line numbers)", example: "cat -n file.txt" },
      { command: "less", purpose: "Page through files", options: "/ search, q quit", example: "less /var/log/syslog" },
      { command: "head", purpose: "First N lines", options: "-n", example: "head -n 20 file.txt" },
      { command: "tail", purpose: "Last N lines", options: "-n, -f (follow)", example: "tail -f /var/log/syslog" },
      { command: "grep", purpose: "Search text patterns", options: "-i, -r, -v, -n, -c", example: 'grep -r "error" /var/log/' },
      { command: "cut", purpose: "Extract columns", options: "-d, -f", example: "cut -d: -f1 /etc/passwd" },
      { command: "sort", purpose: "Sort lines", options: "-n, -r, -k, -t", example: "sort -n numbers.txt" },
      { command: "uniq", purpose: "Remove duplicates", options: "-c, -d", example: "sort data | uniq -c" },
      { command: "wc", purpose: "Count lines/words/chars", options: "-l, -w, -c", example: "wc -l file.txt" },
      { command: "tr", purpose: "Translate characters", options: "-d, -s", example: "tr 'a-z' 'A-Z'" },
      { command: "sed", purpose: "Stream editor", options: "s/old/new/g, -i", example: "sed 's/foo/bar/g' file" },
      { command: "awk", purpose: "Pattern processing", options: "-F, {print}", example: "awk -F: '{print $1}' /etc/passwd" },
    ],
  },
  {
    name: "System Information",
    icon: "🖥️",
    commands: [
      { command: "uname", purpose: "System information", options: "-r, -a", example: "uname -r" },
      { command: "hostname", purpose: "Show/set hostname", options: "", example: "hostname" },
      { command: "uptime", purpose: "System uptime", options: "", example: "uptime" },
      { command: "whoami", purpose: "Current username", options: "", example: "whoami" },
      { command: "who", purpose: "Logged-in users", options: "", example: "who" },
      { command: "id", purpose: "User/group IDs", options: "", example: "id" },
      { command: "lscpu", purpose: "CPU information", options: "", example: "lscpu" },
      { command: "lsblk", purpose: "Block devices", options: "", example: "lsblk" },
      { command: "free", purpose: "Memory usage", options: "-h", example: "free -h" },
      { command: "df", purpose: "Disk space", options: "-h", example: "df -h" },
      { command: "du", purpose: "Directory space usage", options: "-sh", example: "du -sh /var/log" },
    ],
  },
  {
    name: "Process Management",
    icon: "⚙️",
    commands: [
      { command: "ps", purpose: "List processes", options: "aux, -ef", example: "ps aux" },
      { command: "top", purpose: "Live process monitor", options: "", example: "top" },
      { command: "kill", purpose: "Send signal to process", options: "-9, -15", example: "kill -9 1234" },
      { command: "bg", purpose: "Resume job in background", options: "", example: "bg %1" },
      { command: "fg", purpose: "Resume job in foreground", options: "", example: "fg %1" },
      { command: "jobs", purpose: "List background jobs", options: "", example: "jobs" },
      { command: "nohup", purpose: "Run immune to hangups", options: "", example: "nohup ./script.sh &" },
    ],
  },
  {
    name: "User & Permissions",
    icon: "🔐",
    commands: [
      { command: "chmod", purpose: "Change file permissions", options: "u+x, 755, -R", example: "chmod 755 script.sh" },
      { command: "chown", purpose: "Change file owner", options: "user:group, -R", example: "chown user:group file" },
      { command: "chgrp", purpose: "Change group ownership", options: "-R", example: "chgrp staff file.txt" },
      { command: "umask", purpose: "Set default permissions", options: "", example: "umask 0022" },
      { command: "sudo", purpose: "Execute as superuser", options: "-u, -i", example: "sudo apt update" },
      { command: "su", purpose: "Switch user", options: "- (login shell)", example: "su - root" },
      { command: "useradd", purpose: "Create user", options: "-m, -s, -G", example: "useradd -m newuser" },
      { command: "usermod", purpose: "Modify user", options: "-aG, -s, -d", example: "usermod -aG sudo user" },
      { command: "userdel", purpose: "Delete user", options: "-r", example: "userdel -r olduser" },
      { command: "passwd", purpose: "Change password", options: "", example: "passwd username" },
      { command: "groupadd", purpose: "Create group", options: "", example: "groupadd developers" },
    ],
  },
  {
    name: "Networking",
    icon: "🌐",
    commands: [
      { command: "ip addr", purpose: "Show IP addresses", options: "show", example: "ip addr show" },
      { command: "ip route", purpose: "Show routing table", options: "show", example: "ip route show" },
      { command: "ping", purpose: "Test connectivity", options: "-c (count)", example: "ping -c 4 google.com" },
      { command: "ss", purpose: "Socket statistics", options: "-tlnp", example: "ss -tlnp" },
      { command: "dig", purpose: "DNS lookup", options: "", example: "dig example.com" },
      { command: "host", purpose: "DNS lookup (simple)", options: "", example: "host example.com" },
      { command: "ssh", purpose: "Remote login", options: "-p, -i", example: "ssh user@server" },
      { command: "scp", purpose: "Secure copy", options: "-r", example: "scp file user@server:/path" },
      { command: "wget", purpose: "Download files", options: "-O", example: "wget https://example.com/file" },
      { command: "curl", purpose: "Transfer data", options: "-o, -I", example: "curl -I https://example.com" },
    ],
  },
  {
    name: "Archiving & Compression",
    icon: "📦",
    commands: [
      { command: "tar -czf", purpose: "Create gzip archive", options: "archive.tar.gz dir/", example: "tar -czf backup.tar.gz /home" },
      { command: "tar -xzf", purpose: "Extract gzip archive", options: "archive.tar.gz", example: "tar -xzf backup.tar.gz" },
      { command: "tar -cjf", purpose: "Create bzip2 archive", options: "archive.tar.bz2 dir/", example: "tar -cjf file.tar.bz2 dir/" },
      { command: "tar -cJf", purpose: "Create xz archive", options: "archive.tar.xz dir/", example: "tar -cJf file.tar.xz dir/" },
      { command: "zip -r", purpose: "Create ZIP archive", options: "archive.zip dir/", example: "zip -r archive.zip folder/" },
      { command: "unzip", purpose: "Extract ZIP archive", options: "archive.zip", example: "unzip archive.zip" },
      { command: "gzip", purpose: "Compress file", options: "-d (decompress)", example: "gzip file.txt" },
      { command: "gunzip", purpose: "Decompress gzip", options: "", example: "gunzip file.txt.gz" },
    ],
  },
  {
    name: "Help & Documentation",
    icon: "📖",
    commands: [
      { command: "man", purpose: "Manual pages", options: "section number", example: "man 5 passwd" },
      { command: "man -k", purpose: "Search man descriptions", options: "keyword", example: "man -k network" },
      { command: "apropos", purpose: "Search man descriptions", options: "keyword", example: "apropos network" },
      { command: "whatis", purpose: "One-line description", options: "command", example: "whatis ls" },
      { command: "info", purpose: "Info pages", options: "command", example: "info coreutils" },
      { command: "help", purpose: "Bash built-in help", options: "command", example: "help cd" },
      { command: "type", purpose: "Command type", options: "command", example: "type ls" },
      { command: "which", purpose: "Command path", options: "command", example: "which python" },
    ],
  },
];
