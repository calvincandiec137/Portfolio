export type BootStep = "whoami" | "neofetch" | "ls"

export const BOOT_COMMANDS: BootStep[] = ["whoami", "neofetch", "ls"]

export const BOOT_HINT =
  "Type 'help' to see commands, or click a folder below."

export const BOOT_STORAGE_KEY = "faiz_portfolio_boot_seen_v1"
