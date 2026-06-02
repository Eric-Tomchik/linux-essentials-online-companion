export interface LabStep {
  instruction: string;
  command?: string;
  expectedOutput?: string;
  hint?: string;
}

export interface Lab {
  id: string;
  title: string;
  chapter: number;
  objective: string;
  steps: LabStep[];
}

export const LABS: Lab[] = [
  {
    id: "lab-5-1", title: "Your First Commands", chapter: 5, objective: "Practice basic shell interaction and command syntax.",
    steps: [
      { instruction: "Display the current date and time", command: "date", expectedOutput: "Shows current date/time" },
      { instruction: "Display a calendar for the current month", command: "cal", expectedOutput: "Shows a calendar" },
      { instruction: "Find out who you are logged in as", command: "whoami", expectedOutput: "Your username" },
      { instruction: "Display the system hostname", command: "hostname", expectedOutput: "The system's hostname" },
      { instruction: "Show the kernel version", command: "uname -r", expectedOutput: "Kernel version number (e.g., 6.8.0-45-generic)" },
      { instruction: "Display all system information", command: "uname -a", expectedOutput: "Full system info including kernel, hostname, arch" },
      { instruction: "Show the uptime of the system", command: "uptime", expectedOutput: "System uptime and load averages" },
      { instruction: "Clear the terminal screen", command: "clear", expectedOutput: "Terminal is cleared" },
    ],
  },
  {
    id: "lab-5-2", title: "Variables and Environment", chapter: 5, objective: "Work with shell variables and environment.",
    steps: [
      { instruction: "Display your home directory path", command: "echo $HOME", expectedOutput: "/home/user" },
      { instruction: "Display the current PATH", command: "echo $PATH", expectedOutput: "Colon-separated list of directories" },
      { instruction: "Create a variable called MYNAME", command: "MYNAME='Linux Student'", expectedOutput: "(no output)" },
      { instruction: "Display the variable value", command: "echo $MYNAME", expectedOutput: "Linux Student" },
      { instruction: "Export the variable to child processes", command: "export MYNAME", expectedOutput: "(no output)" },
      { instruction: "Show all environment variables", command: "env | head -20", expectedOutput: "List of environment variables" },
      { instruction: "Show the current shell", command: "echo $SHELL", expectedOutput: "/bin/bash" },
      { instruction: "Show your command history", command: "history | tail -10", expectedOutput: "Last 10 commands" },
    ],
  },
  {
    id: "lab-7-1", title: "Exploring the Filesystem", chapter: 7, objective: "Navigate the Linux filesystem hierarchy.",
    steps: [
      { instruction: "Print your current working directory", command: "pwd", expectedOutput: "Your current directory path" },
      { instruction: "Navigate to the root directory", command: "cd /", expectedOutput: "(no output)" },
      { instruction: "List all top-level directories", command: "ls", expectedOutput: "bin boot dev etc home lib ... usr var" },
      { instruction: "Explore /etc (configuration files)", command: "ls /etc | head -20", expectedOutput: "Configuration files list" },
      { instruction: "Navigate to /var/log", command: "cd /var/log", expectedOutput: "(no output)" },
      { instruction: "List log files sorted by size", command: "ls -lhS", expectedOutput: "Log files sorted largest first" },
      { instruction: "Go back to your home directory", command: "cd ~", expectedOutput: "(no output)" },
      { instruction: "Confirm you're in your home directory", command: "pwd", expectedOutput: "/home/user" },
    ],
  },
  {
    id: "lab-7-2", title: "Navigating and Finding Files", chapter: 7, objective: "Practice navigating the filesystem and finding files.",
    steps: [
      { instruction: "Navigate to /var/log", command: "cd /var/log", expectedOutput: "(no output)" },
      { instruction: "List all log files sorted by size", command: "ls -lhS", expectedOutput: "Log files sorted by size" },
      { instruction: "Go back to home", command: "cd ~", expectedOutput: "(no output)" },
      { instruction: "Create a deep directory structure", command: "mkdir -p ~/test/level1/level2/level3", expectedOutput: "(no output)" },
      { instruction: "Create test files", command: "touch ~/test/level1/file1.txt ~/test/level1/level2/file2.log", expectedOutput: "(no output)" },
      { instruction: "Find all .txt files", command: "find ~/test -name '*.txt'", expectedOutput: "/home/user/test/level1/file1.txt" },
      { instruction: "Find all directories", command: "find ~/test -type d", expectedOutput: "List of all directories in the tree" },
      { instruction: "Use absolute path to list files", command: "ls /home/$USER/test/level1/", expectedOutput: "file1.txt level2" },
      { instruction: "Use relative path", command: "ls test/level1/", expectedOutput: "file1.txt level2" },
      { instruction: "Clean up", command: "rm -rf ~/test", expectedOutput: "(no output)" },
    ],
  },
  {
    id: "lab-8-1", title: "Creating and Managing Files", chapter: 8, objective: "Practice creating, copying, moving, and deleting files.",
    steps: [
      { instruction: "Create a new directory called 'practice'", command: "mkdir ~/practice", expectedOutput: "(no output)" },
      { instruction: "Navigate into the practice directory", command: "cd ~/practice", expectedOutput: "(no output)" },
      { instruction: "Create three empty files", command: "touch file1.txt file2.txt file3.txt", expectedOutput: "(no output)" },
      { instruction: "List the files to confirm creation", command: "ls -la", expectedOutput: "file1.txt file2.txt file3.txt" },
      { instruction: "Copy file1.txt to file1_backup.txt", command: "cp file1.txt file1_backup.txt", expectedOutput: "(no output)" },
      { instruction: "Move/rename file2.txt to renamed.txt", command: "mv file2.txt renamed.txt", expectedOutput: "(no output)" },
      { instruction: "Create a subdirectory and copy files into it", command: "mkdir backup && cp *.txt backup/", expectedOutput: "(no output)" },
      { instruction: "List the backup directory contents", command: "ls backup/", expectedOutput: "file1.txt file1_backup.txt file3.txt renamed.txt" },
      { instruction: "Remove file3.txt", command: "rm file3.txt", expectedOutput: "(no output)" },
      { instruction: "Clean up everything", command: "cd ~ && rm -rf ~/practice", expectedOutput: "(no output)" },
    ],
  },
  {
    id: "lab-8-2", title: "File Management Challenge", chapter: 8, objective: "Apply file management skills in a practical scenario.",
    steps: [
      { instruction: "Create a project directory structure", command: "mkdir -p ~/project/{src,docs,tests}", expectedOutput: "(no output)" },
      { instruction: "Create source files", command: "touch ~/project/src/{main.py,utils.py,config.py}", expectedOutput: "(no output)" },
      { instruction: "Create documentation files", command: "touch ~/project/docs/{README.md,INSTALL.md}", expectedOutput: "(no output)" },
      { instruction: "Verify the structure", command: "ls -R ~/project", expectedOutput: "Full directory tree" },
      { instruction: "Copy the entire src directory to a backup", command: "cp -r ~/project/src ~/project/src_backup", expectedOutput: "(no output)" },
      { instruction: "Rename the project directory", command: "mv ~/project ~/my_app", expectedOutput: "(no output)" },
      { instruction: "Find all .py files in the project", command: "find ~/my_app -name '*.py'", expectedOutput: "All Python files" },
      { instruction: "Find all .md files", command: "find ~/my_app -name '*.md'", expectedOutput: "README.md INSTALL.md" },
      { instruction: "Clean up", command: "rm -rf ~/my_app", expectedOutput: "(no output)" },
    ],
  },
  {
    id: "lab-9-1", title: "Working with Archives", chapter: 9, objective: "Create and extract archives with different compression methods.",
    steps: [
      { instruction: "Create a test directory with files", command: "mkdir -p ~/archive_test && cd ~/archive_test && touch file{1..5}.txt", expectedOutput: "(no output)" },
      { instruction: "Add some content to the files", command: "echo 'Hello Linux' > file1.txt && echo 'Archive test' > file2.txt", expectedOutput: "(no output)" },
      { instruction: "Create a gzip-compressed tar archive", command: "tar -czf backup.tar.gz *.txt", expectedOutput: "(no output)" },
      { instruction: "Create a bzip2-compressed tar archive", command: "tar -cjf backup.tar.bz2 *.txt", expectedOutput: "(no output)" },
      { instruction: "Create an xz-compressed tar archive", command: "tar -cJf backup.tar.xz *.txt", expectedOutput: "(no output)" },
      { instruction: "Compare archive sizes", command: "ls -lh backup.tar.*", expectedOutput: "Three archives with different sizes" },
      { instruction: "List contents of the gzip archive without extracting", command: "tar -tzf backup.tar.gz", expectedOutput: "file1.txt through file5.txt" },
      { instruction: "Extract to a new directory", command: "mkdir extracted && tar -xzf backup.tar.gz -C extracted/", expectedOutput: "(no output)" },
      { instruction: "Verify extraction", command: "ls extracted/", expectedOutput: "file1.txt through file5.txt" },
      { instruction: "Clean up", command: "cd ~ && rm -rf ~/archive_test", expectedOutput: "(no output)" },
    ],
  },
  {
    id: "lab-9-2", title: "Compression Comparison", chapter: 9, objective: "Compare different compression tools and their ratios.",
    steps: [
      { instruction: "Create a test directory", command: "mkdir -p ~/compress_test && cd ~/compress_test", expectedOutput: "(no output)" },
      { instruction: "Create a larger test file with repeated content", command: "for i in $(seq 1 1000); do echo 'The quick brown fox jumps over the lazy dog'; done > testfile.txt", expectedOutput: "(no output)" },
      { instruction: "Check the original file size", command: "ls -lh testfile.txt", expectedOutput: "File size around 44K" },
      { instruction: "Create a gzip copy", command: "cp testfile.txt testfile_gz.txt && gzip testfile_gz.txt", expectedOutput: "(no output)" },
      { instruction: "Create a bzip2 copy", command: "cp testfile.txt testfile_bz2.txt && bzip2 testfile_bz2.txt", expectedOutput: "(no output)" },
      { instruction: "Create an xz copy", command: "cp testfile.txt testfile_xz.txt && xz testfile_xz.txt", expectedOutput: "(no output)" },
      { instruction: "Compare all compressed sizes", command: "ls -lh testfile*", expectedOutput: "gzip < bzip2 < xz (smallest)" },
      { instruction: "Clean up", command: "cd ~ && rm -rf ~/compress_test", expectedOutput: "(no output)" },
    ],
  },
  {
    id: "lab-10-1", title: "Text Processing Pipeline", chapter: 10, objective: "Build text processing pipelines with grep, cut, sort, and more.",
    steps: [
      { instruction: "View the first 5 lines of /etc/passwd", command: "head -5 /etc/passwd", expectedOutput: "First 5 user entries" },
      { instruction: "Extract just the usernames", command: "cut -d: -f1 /etc/passwd | head -10", expectedOutput: "List of usernames" },
      { instruction: "Count the total number of user accounts", command: "wc -l /etc/passwd", expectedOutput: "Number of lines" },
      { instruction: "Find users with bash as their shell", command: "grep '/bin/bash' /etc/passwd", expectedOutput: "Users with bash shell" },
      { instruction: "Sort usernames alphabetically", command: "cut -d: -f1 /etc/passwd | sort", expectedOutput: "Sorted username list" },
      { instruction: "Count unique shells in use", command: "cut -d: -f7 /etc/passwd | sort | uniq -c | sort -rn", expectedOutput: "Shell usage counts" },
      { instruction: "Find system users (UID < 1000)", command: "awk -F: '$3 < 1000 {print $1, $3}' /etc/passwd", expectedOutput: "System users and UIDs" },
      { instruction: "Convert usernames to uppercase", command: "cut -d: -f1 /etc/passwd | head -5 | tr 'a-z' 'A-Z'", expectedOutput: "Uppercase usernames" },
    ],
  },
  {
    id: "lab-10-2", title: "Text Processing Pipeline (Advanced)", chapter: 10, objective: "Advanced text processing with sed, awk, and I/O redirection.",
    steps: [
      { instruction: "Create a sample data file", command: "echo -e 'Alice,90\\nBob,85\\nCharlie,92\\nDiana,88\\nEve,95' > scores.txt", expectedOutput: "(no output)" },
      { instruction: "Display the file contents", command: "cat scores.txt", expectedOutput: "Five lines of name,score" },
      { instruction: "Extract just the names", command: "cut -d, -f1 scores.txt", expectedOutput: "Alice Bob Charlie Diana Eve" },
      { instruction: "Sort by score (highest first)", command: "sort -t, -k2 -rn scores.txt", expectedOutput: "Eve,95 first" },
      { instruction: "Use sed to replace commas with tabs", command: "sed 's/,/\\t/g' scores.txt", expectedOutput: "Tab-separated output" },
      { instruction: "Use awk to calculate average", command: "awk -F, '{sum+=$2} END {print \"Average:\", sum/NR}' scores.txt", expectedOutput: "Average: 90" },
      { instruction: "Redirect output to a new file", command: "sort -t, -k2 -rn scores.txt > sorted_scores.txt", expectedOutput: "(no output)" },
      { instruction: "Clean up", command: "rm scores.txt sorted_scores.txt", expectedOutput: "(no output)" },
    ],
  },
  {
    id: "lab-11-1", title: "Your First Shell Script", chapter: 11, objective: "Write and run your first Bash script.",
    steps: [
      { instruction: "Create a new script file", command: "cat > ~/hello.sh << 'EOF'\n#!/bin/bash\necho \"Hello, $(whoami)!\"\necho \"Today is $(date)\"\necho \"Your home directory is $HOME\"\nEOF", expectedOutput: "(no output)" },
      { instruction: "Make the script executable", command: "chmod +x ~/hello.sh", expectedOutput: "(no output)" },
      { instruction: "Run the script", command: "~/hello.sh", expectedOutput: "Greeting with your username, date, and home directory" },
      { instruction: "View the script contents", command: "cat ~/hello.sh", expectedOutput: "The script source code" },
      { instruction: "Clean up", command: "rm ~/hello.sh", expectedOutput: "(no output)" },
    ],
  },
  {
    id: "lab-11-2", title: "Script with Arguments and Conditionals", chapter: 11, objective: "Write scripts that accept arguments and use conditionals.",
    steps: [
      { instruction: "Create a file-checking script", command: "cat > ~/check.sh << 'EOF'\n#!/bin/bash\nif [ $# -eq 0 ]; then\n  echo \"Usage: $0 <filename>\"\n  exit 1\nfi\nif [ -f \"$1\" ]; then\n  echo \"$1 is a regular file\"\n  echo \"Size: $(wc -c < \"$1\") bytes\"\nelif [ -d \"$1\" ]; then\n  echo \"$1 is a directory\"\nelse\n  echo \"$1 does not exist\"\nfi\nEOF", expectedOutput: "(no output)" },
      { instruction: "Make it executable", command: "chmod +x ~/check.sh", expectedOutput: "(no output)" },
      { instruction: "Test with /etc/passwd", command: "~/check.sh /etc/passwd", expectedOutput: "It's a regular file with byte count" },
      { instruction: "Test with a directory", command: "~/check.sh /etc", expectedOutput: "/etc is a directory" },
      { instruction: "Test with no arguments", command: "~/check.sh", expectedOutput: "Usage message" },
      { instruction: "Check the exit code", command: "echo $?", expectedOutput: "1" },
      { instruction: "Clean up", command: "rm ~/check.sh", expectedOutput: "(no output)" },
    ],
  },
  {
    id: "lab-11-3", title: "Write a Complete Script", chapter: 11, objective: "Create a complete system information script with loops and functions.",
    steps: [
      { instruction: "Create a system info script", command: "cat > ~/sysinfo.sh << 'EOF'\n#!/bin/bash\necho \"=== System Information ===\"\necho \"Hostname: $(hostname)\"\necho \"Kernel: $(uname -r)\"\necho \"Uptime: $(uptime -p 2>/dev/null || uptime)\"\necho \"\"\necho \"=== Disk Usage ===\"\ndf -h / | tail -1\necho \"\"\necho \"=== Memory ===\"\nfree -h | head -2\necho \"\"\necho \"=== Top 5 Processes ===\"\nps aux --sort=-%mem | head -6\nEOF", expectedOutput: "(no output)" },
      { instruction: "Make executable and run", command: "chmod +x ~/sysinfo.sh && ~/sysinfo.sh", expectedOutput: "Complete system information report" },
      { instruction: "Clean up", command: "rm ~/sysinfo.sh", expectedOutput: "(no output)" },
    ],
  },
  {
    id: "lab-13-1", title: "Hardware Discovery", chapter: 13, objective: "Discover and examine system hardware from the command line.",
    steps: [
      { instruction: "View CPU information", command: "lscpu | head -15", expectedOutput: "CPU architecture, model, cores, etc." },
      { instruction: "View detailed CPU info from /proc", command: "cat /proc/cpuinfo | head -20", expectedOutput: "Detailed processor information" },
      { instruction: "Check memory information", command: "free -h", expectedOutput: "Total, used, free memory" },
      { instruction: "View memory details from /proc", command: "cat /proc/meminfo | head -10", expectedOutput: "Detailed memory statistics" },
      { instruction: "List block devices (disks)", command: "lsblk", expectedOutput: "Disk and partition layout" },
      { instruction: "Check disk space usage", command: "df -h", expectedOutput: "Filesystem usage summary" },
    ],
  },
  {
    id: "lab-13-2", title: "Complete Hardware Audit", chapter: 13, objective: "Perform a complete hardware audit of the system.",
    steps: [
      { instruction: "Show CPU model and count", command: "lscpu | grep -E 'Model name|^CPU\\(s\\)'", expectedOutput: "CPU model and core count" },
      { instruction: "Show total RAM", command: "free -h | grep Mem | awk '{print $2}'", expectedOutput: "Total memory amount" },
      { instruction: "List all block devices with sizes", command: "lsblk -o NAME,SIZE,TYPE,MOUNTPOINT", expectedOutput: "Device listing with details" },
      { instruction: "Show kernel modules loaded", command: "lsmod | head -15", expectedOutput: "List of kernel modules" },
      { instruction: "Show PCI devices", command: "lspci 2>/dev/null | head -10 || echo 'lspci not available'", expectedOutput: "PCI device listing" },
    ],
  },
  {
    id: "lab-14-1", title: "Process Management", chapter: 14, objective: "Monitor and manage running processes.",
    steps: [
      { instruction: "View all running processes", command: "ps aux | head -15", expectedOutput: "Process listing with details" },
      { instruction: "Find processes by name", command: "ps aux | grep bash", expectedOutput: "Bash processes" },
      { instruction: "Check disk space usage", command: "df -h", expectedOutput: "Filesystem usage" },
      { instruction: "Check directory sizes", command: "du -sh /var/log 2>/dev/null", expectedOutput: "Size of /var/log" },
      { instruction: "View system uptime and load", command: "uptime", expectedOutput: "Uptime and load averages" },
      { instruction: "Show your user's processes", command: "ps -u $USER", expectedOutput: "Your running processes" },
    ],
  },
  {
    id: "lab-14-2", title: "Process Monitoring Dashboard", chapter: 14, objective: "Build a process monitoring view using command-line tools.",
    steps: [
      { instruction: "Show top memory-consuming processes", command: "ps aux --sort=-%mem | head -6", expectedOutput: "Top 5 memory users" },
      { instruction: "Show top CPU-consuming processes", command: "ps aux --sort=-%cpu | head -6", expectedOutput: "Top 5 CPU users" },
      { instruction: "Count total running processes", command: "ps aux | wc -l", expectedOutput: "Process count" },
      { instruction: "Show process tree", command: "ps --forest -e | head -20", expectedOutput: "Process hierarchy" },
      { instruction: "Check memory usage summary", command: "free -h", expectedOutput: "Memory summary" },
    ],
  },
  {
    id: "lab-15-1", title: "Network Exploration", chapter: 15, objective: "Explore network configuration and connectivity.",
    steps: [
      { instruction: "Show all IP addresses", command: "ip addr show | grep inet", expectedOutput: "IP addresses on all interfaces" },
      { instruction: "Show the default route", command: "ip route show | head -3", expectedOutput: "Default gateway and routes" },
      { instruction: "Show DNS configuration", command: "cat /etc/resolv.conf", expectedOutput: "DNS nameserver entries" },
      { instruction: "Check hostname resolution", command: "cat /etc/hosts", expectedOutput: "Local hostname mappings" },
      { instruction: "Show listening ports", command: "ss -tlnp 2>/dev/null | head -10", expectedOutput: "Listening TCP sockets" },
    ],
  },
  {
    id: "lab-15-2", title: "Network Configuration Audit", chapter: 15, objective: "Perform a complete network configuration audit.",
    steps: [
      { instruction: "Show all network interfaces", command: "ip link show", expectedOutput: "Network interface list" },
      { instruction: "Show IP addresses", command: "ip addr show", expectedOutput: "IP configuration details" },
      { instruction: "Show routing table", command: "ip route show", expectedOutput: "Routing entries" },
      { instruction: "Check DNS settings", command: "cat /etc/resolv.conf", expectedOutput: "DNS resolver configuration" },
      { instruction: "Show hostname", command: "hostname", expectedOutput: "System hostname" },
      { instruction: "Show all socket connections", command: "ss -s", expectedOutput: "Socket statistics summary" },
    ],
  },
  {
    id: "lab-17-1", title: "User Management", chapter: 17, objective: "Create, modify, and manage user accounts.",
    steps: [
      { instruction: "View the /etc/passwd format", command: "head -5 /etc/passwd", expectedOutput: "User entries with fields separated by colons" },
      { instruction: "View the fields in a passwd entry", command: "grep root /etc/passwd", expectedOutput: "root:x:0:0:root:/root:/bin/bash" },
      { instruction: "Count total users on the system", command: "wc -l /etc/passwd", expectedOutput: "Total user count" },
      { instruction: "List all groups", command: "cat /etc/group | head -10", expectedOutput: "Group entries" },
      { instruction: "Show your group memberships", command: "groups", expectedOutput: "Your group list" },
      { instruction: "Show your user ID and group ID", command: "id", expectedOutput: "uid, gid, and groups" },
    ],
  },
  {
    id: "lab-17-2", title: "Complete User Lifecycle", chapter: 17, objective: "Practice the complete lifecycle of user and group management.",
    steps: [
      { instruction: "View /etc/passwd structure", command: "head -3 /etc/passwd", expectedOutput: "User entries" },
      { instruction: "Show your own user info", command: "id", expectedOutput: "Your UID, GID, and groups" },
      { instruction: "List all groups you belong to", command: "groups", expectedOutput: "Your group memberships" },
      { instruction: "View the /etc/group file", command: "cat /etc/group | head -10", expectedOutput: "Group definitions" },
      { instruction: "Check default shell assignment", command: "grep $USER /etc/passwd", expectedOutput: "Your user entry with shell" },
    ],
  },
  {
    id: "lab-18-1", title: "Permission Practice", chapter: 18, objective: "Practice reading and setting file permissions.",
    steps: [
      { instruction: "Create test files", command: "mkdir ~/perm_test && cd ~/perm_test && touch file1.txt script.sh", expectedOutput: "(no output)" },
      { instruction: "View current permissions", command: "ls -la", expectedOutput: "File permissions listing" },
      { instruction: "Set script.sh to be executable by owner", command: "chmod u+x script.sh", expectedOutput: "(no output)" },
      { instruction: "Set file1.txt to read-only", command: "chmod 444 file1.txt", expectedOutput: "(no output)" },
      { instruction: "Set permissions to rwxr-x--- (750)", command: "chmod 750 script.sh", expectedOutput: "(no output)" },
      { instruction: "Verify the permissions", command: "ls -la", expectedOutput: "Updated permissions" },
      { instruction: "Check the current umask", command: "umask", expectedOutput: "Current umask value (e.g., 0022)" },
      { instruction: "Clean up", command: "cd ~ && rm -rf ~/perm_test", expectedOutput: "(no output)" },
    ],
  },
  {
    id: "lab-18-2", title: "Permission Troubleshooting", chapter: 18, objective: "Troubleshoot and fix common permission issues.",
    steps: [
      { instruction: "Create a test scenario", command: "mkdir ~/perm_fix && cd ~/perm_fix && echo '#!/bin/bash\\necho Hello' > test.sh", expectedOutput: "(no output)" },
      { instruction: "Try to run the script (should fail)", command: "./test.sh 2>&1 || echo 'Permission denied - as expected!'", expectedOutput: "Permission denied" },
      { instruction: "Check current permissions", command: "ls -l test.sh", expectedOutput: "No execute permission" },
      { instruction: "Fix by adding execute permission", command: "chmod +x test.sh", expectedOutput: "(no output)" },
      { instruction: "Run again (should work now)", command: "./test.sh", expectedOutput: "Hello" },
      { instruction: "Set restrictive permissions and test", command: "chmod 700 test.sh && ls -l test.sh", expectedOutput: "rwx------" },
      { instruction: "Clean up", command: "cd ~ && rm -rf ~/perm_fix", expectedOutput: "(no output)" },
    ],
  },
  {
    id: "lab-19-1", title: "Working with Links", chapter: 19, objective: "Create and understand hard links and symbolic links.",
    steps: [
      { instruction: "Create a test directory and file", command: "mkdir ~/link_test && cd ~/link_test && echo 'Original content' > original.txt", expectedOutput: "(no output)" },
      { instruction: "Create a hard link", command: "ln original.txt hardlink.txt", expectedOutput: "(no output)" },
      { instruction: "Create a symbolic link", command: "ln -s original.txt symlink.txt", expectedOutput: "(no output)" },
      { instruction: "Compare the links (note inode numbers)", command: "ls -li", expectedOutput: "Hard link shares inode, symlink has different inode" },
      { instruction: "Both links show the same content", command: "cat hardlink.txt && cat symlink.txt", expectedOutput: "Original content (twice)" },
      { instruction: "Modify through hard link", command: "echo 'Modified' >> hardlink.txt && cat original.txt", expectedOutput: "Original content\\nModified" },
      { instruction: "Delete the original file", command: "rm original.txt", expectedOutput: "(no output)" },
      { instruction: "Hard link still works, symlink is broken", command: "cat hardlink.txt && cat symlink.txt 2>&1", expectedOutput: "Hard link works, symlink shows error" },
      { instruction: "Clean up", command: "cd ~ && rm -rf ~/link_test", expectedOutput: "(no output)" },
    ],
  },
  {
    id: "lab-19-2", title: "Exploring Links and Special Files", chapter: 19, objective: "Explore special files and directories in Linux.",
    steps: [
      { instruction: "Explore /dev/null (the black hole)", command: "echo 'This disappears' > /dev/null && echo 'Nothing in /dev/null'", expectedOutput: "Nothing in /dev/null" },
      { instruction: "Generate random data", command: "head -c 16 /dev/urandom | od -An -tx1 | head -1", expectedOutput: "Random hex bytes" },
      { instruction: "Check /tmp permissions (sticky bit)", command: "ls -ld /tmp", expectedOutput: "drwxrwxrwt - note the 't' for sticky bit" },
      { instruction: "View /proc filesystem", command: "ls /proc | head -15", expectedOutput: "Process IDs and system files" },
      { instruction: "Read kernel version from /proc", command: "cat /proc/version", expectedOutput: "Linux kernel version info" },
      { instruction: "Check /proc/cpuinfo", command: "cat /proc/cpuinfo | head -10", expectedOutput: "CPU information" },
    ],
  },
];
