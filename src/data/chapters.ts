export interface Chapter {
  number: number;
  title: string;
  part: number;
  partTitle: string;
  objectives: string[];
  keyTerms: string[];
}

export const PARTS = [
  { number: 1, title: "The Linux Community and a Career in Open Source", description: "History, distributions, open source licensing, and getting started with Linux", chapters: [1, 2, 3, 4] },
  { number: 2, title: "Finding Your Way on a Linux System", description: "Shell basics, filesystem navigation, file management, and archiving", chapters: [5, 6, 7, 8] },
  { number: 3, title: "The Power of the Command Line", description: "Environment variables, scripting basics, and advanced text processing", chapters: [9, 10, 11] },
  { number: 4, title: "The Linux Operating System", description: "Hardware, processes, networking, and system management", chapters: [12, 13, 14, 15] },
  { number: 5, title: "Security and File Permissions", description: "Users, groups, file permissions, ownership, and special permissions", chapters: [16, 17, 18, 19] },
];

export const CHAPTERS: Chapter[] = [
  {
    number: 1, title: "Linux Evolution and Popular Operating Systems", part: 1,
    partTitle: "The Linux Community and a Career in Open Source",
    objectives: ["History of Unix and Linux", "Major Linux distributions", "Distribution lifecycle models", "Linux in enterprise and cloud", "Embedded systems and Android"],
    keyTerms: ["kernel", "distribution", "GNU", "GPL", "LTS", "rolling release", "fixed release", "Ubuntu", "Fedora", "Debian", "RHEL", "SUSE"],
  },
  {
    number: 2, title: "Major Open Source Applications", part: 1,
    partTitle: "The Linux Community and a Career in Open Source",
    objectives: ["Desktop applications", "Server applications", "Development tools", "Package management", "Cloud and containerization"],
    keyTerms: ["Apache", "Nginx", "MySQL", "PostgreSQL", "LibreOffice", "GIMP", "Firefox", "Thunderbird", "Docker", "Kubernetes", "Git"],
  },
  {
    number: 3, title: "Open Source Software and Licensing", part: 1,
    partTitle: "The Linux Community and a Career in Open Source",
    objectives: ["Open source philosophy", "Free Software Foundation", "License types", "Creative Commons", "Business models"],
    keyTerms: ["FOSS", "FSF", "GPL", "LGPL", "BSD", "MIT", "Apache", "copyleft", "permissive", "Creative Commons", "open core"],
  },
  {
    number: 4, title: "ICT Skills and Working in Linux", part: 1,
    partTitle: "The Linux Community and a Career in Open Source",
    objectives: ["Desktop environments", "Terminal access", "Industry use cases", "Privacy and security basics", "Cloud computing models"],
    keyTerms: ["GNOME", "KDE", "Xfce", "IaaS", "PaaS", "SaaS", "virtualization", "cloud computing", "terminal emulator", "SSH"],
  },
  {
    number: 5, title: "Command Line Basics", part: 2,
    partTitle: "Finding Your Way on a Linux System",
    objectives: ["Shell interaction", "Command syntax", "Variables", "Quoting", "Command history"],
    keyTerms: ["shell", "Bash", "prompt", "PATH", "variable", "quoting", "globbing", "history", "alias", "type"],
  },
  {
    number: 6, title: "Using the Command Line to Get Help", part: 2,
    partTitle: "Finding Your Way on a Linux System",
    objectives: ["Man pages", "Info pages", "Help options", "Documentation locations", "apropos and whatis"],
    keyTerms: ["man", "info", "apropos", "whatis", "man sections", "/usr/share/doc", "help", "mandb"],
  },
  {
    number: 7, title: "Using Directories and Listing Files", part: 2,
    partTitle: "Finding Your Way on a Linux System",
    objectives: ["Filesystem hierarchy", "Navigation commands", "Listing files", "File types", "Hidden files"],
    keyTerms: ["FHS", "absolute path", "relative path", "ls", "cd", "pwd", "hidden files", ".", "..", "~", "inode"],
  },
  {
    number: 8, title: "Creating, Moving, and Deleting Files", part: 2,
    partTitle: "Finding Your Way on a Linux System",
    objectives: ["Creating files and directories", "Copying and moving", "Removing files", "Globbing patterns"],
    keyTerms: ["touch", "mkdir", "cp", "mv", "rm", "rmdir", "glob", "wildcard", "*", "?", "[]"],
  },
  {
    number: 9, title: "Archiving Files on the Command Line", part: 3,
    partTitle: "The Power of the Command Line",
    objectives: ["tar archives", "Compression tools", "zip files", "Archive management"],
    keyTerms: ["tar", "gzip", "bzip2", "xz", "zip", "unzip", "compression ratio", "archive"],
  },
  {
    number: 10, title: "Searching and Extracting Data from Files", part: 3,
    partTitle: "The Power of the Command Line",
    objectives: ["grep and regular expressions", "Text processing pipeline", "cut, sort, uniq", "sed and awk basics", "I/O redirection"],
    keyTerms: ["grep", "regex", "pipe", "redirect", "cut", "sort", "uniq", "wc", "tr", "sed", "awk", "stdin", "stdout", "stderr"],
  },
  {
    number: 11, title: "Turning Commands into a Script", part: 3,
    partTitle: "The Power of the Command Line",
    objectives: ["Shell scripting basics", "Variables and arguments", "Conditionals and loops", "Exit codes", "Script permissions"],
    keyTerms: ["shebang", "#!/bin/bash", "variable", "$1", "$?", "$#", "if", "for", "while", "exit code", "chmod +x", "test"],
  },
  {
    number: 12, title: "Choosing an Operating System", part: 4,
    partTitle: "The Linux Operating System",
    objectives: ["Windows vs Linux vs macOS", "Desktop vs server", "Distribution selection", "Lifecycle planning"],
    keyTerms: ["desktop", "server", "headless", "GUI", "CLI", "point release", "rolling release", "EOL"],
  },
  {
    number: 13, title: "Understanding Computer Hardware", part: 4,
    partTitle: "The Linux Operating System",
    objectives: ["CPU and memory", "Storage devices", "Peripherals", "Hardware detection in Linux"],
    keyTerms: ["CPU", "RAM", "SSD", "HDD", "lscpu", "lsblk", "lsusb", "lspci", "/proc/cpuinfo", "/proc/meminfo"],
  },
  {
    number: 14, title: "Where Data Is Stored", part: 4,
    partTitle: "The Linux Operating System",
    objectives: ["Process management", "System logging", "Kernel data", "Memory and storage"],
    keyTerms: ["ps", "top", "free", "df", "du", "/proc", "/sys", "syslog", "journalctl", "dmesg", "PID"],
  },
  {
    number: 15, title: "Your Computer on the Network", part: 4,
    partTitle: "The Linux Operating System",
    objectives: ["Network fundamentals", "IP addressing", "DNS", "Network configuration", "Common protocols"],
    keyTerms: ["IP address", "subnet mask", "gateway", "DNS", "DHCP", "TCP", "UDP", "SSH", "HTTP", "HTTPS", "ping", "ss", "ip"],
  },
  {
    number: 16, title: "Basic Security and Identifying User Types", part: 5,
    partTitle: "Security and File Permissions",
    objectives: ["User types", "Root vs regular users", "sudo", "Security basics", "Password management"],
    keyTerms: ["root", "UID", "sudo", "su", "/etc/passwd", "/etc/shadow", "/etc/group", "system user", "regular user"],
  },
  {
    number: 17, title: "Creating Users and Groups", part: 5,
    partTitle: "Security and File Permissions",
    objectives: ["User management", "Group management", "User environment", "Skeleton directory"],
    keyTerms: ["useradd", "usermod", "userdel", "groupadd", "groupmod", "groupdel", "/etc/skel", "passwd", "chage"],
  },
  {
    number: 18, title: "Managing File Permissions and Ownership", part: 5,
    partTitle: "Security and File Permissions",
    objectives: ["Permission model", "chmod", "chown", "chgrp", "umask", "Special permissions"],
    keyTerms: ["chmod", "chown", "chgrp", "umask", "rwx", "octal", "symbolic", "SUID", "SGID", "sticky bit"],
  },
  {
    number: 19, title: "Special Directories and Files", part: 5,
    partTitle: "Security and File Permissions",
    objectives: ["Hard and symbolic links", "System directories", "Temporary files", "Special file types"],
    keyTerms: ["hard link", "symbolic link", "ln", "/tmp", "/var/tmp", "device file", "/dev/null", "/dev/zero"],
  },
];
