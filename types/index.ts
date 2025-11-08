export type BranchType =
  | "Quezon"
  | "Maramag"
  | "Valencia"
  | "Malaybalay"
  | "DonCarlos"
  | "Aglayan"
  | "SanFernando";

export type AttendanceStatusType = "absent" | "undertime";

export type UserType = {
  name: string;
  user_id: string;
  branch: BranchType;
  dob?: string | null;
};

export type AttendanceType = {
  id: Number;
  user_id: Number;
  status: AttendanceStatusType;
  date: string;
  name: string;
};

export type AbsentType = {
  status: AttendanceStatusType;
  date: string;
  name: string;
  branch: BranchType;
  userId: Number;
};
