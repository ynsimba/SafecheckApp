export type SystemLogEntry = {
  id: string;
  logId: number;
  date: string;
  user: string;
  action: string;
};

export const systemLogs: SystemLogEntry[] = [
  { id: "1393", logId: 1393, date: "2026-06-27 06:04:18", user: "User #23", action: "login" },
  { id: "1392", logId: 1392, date: "2026-06-27 05:58:02", user: "User #8", action: "update_provider" },
  { id: "1391", logId: 1391, date: "2026-06-27 05:41:37", user: "User #23", action: "login" },
  { id: "1390", logId: 1390, date: "2026-06-27 05:12:09", user: "User #15", action: "create_invoice" },
  { id: "1389", logId: 1389, date: "2026-06-27 04:55:44", user: "User #8", action: "approve_invoice" },
  { id: "1388", logId: 1388, date: "2026-06-27 04:33:21", user: "User #23", action: "logout" },
  { id: "1387", logId: 1387, date: "2026-06-27 04:18:56", user: "User #4", action: "login" },
  { id: "1386", logId: 1386, date: "2026-06-27 03:59:11", user: "User #8", action: "update_user" },
  { id: "1385", logId: 1385, date: "2026-06-27 03:42:08", user: "User #15", action: "create_admission" },
  { id: "1384", logId: 1384, date: "2026-06-27 03:21:33", user: "User #23", action: "login" },
  { id: "1383", logId: 1383, date: "2026-06-27 02:58:47", user: "User #8", action: "reject_invoice" },
  { id: "1382", logId: 1382, date: "2026-06-27 02:34:19", user: "User #4", action: "update_provider" },
  { id: "1381", logId: 1381, date: "2026-06-27 02:11:05", user: "User #15", action: "login" },
  { id: "1380", logId: 1380, date: "2026-06-27 01:47:52", user: "User #23", action: "export_backup" },
  { id: "1379", logId: 1379, date: "2026-06-27 01:22:38", user: "User #8", action: "create_user" },
  { id: "1378", logId: 1378, date: "2026-06-27 01:05:14", user: "User #4", action: "login" },
  { id: "1377", logId: 1377, date: "2026-06-27 00:48:29", user: "User #15", action: "update_convention" },
  { id: "1376", logId: 1376, date: "2026-06-27 00:31:07", user: "User #23", action: "logout" },
];
