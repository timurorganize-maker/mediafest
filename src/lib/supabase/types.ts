export type Direction = "video" | "interview" | "design" | "smm" | "unsure";
export type Experience = "yes" | "a_little" | "no";
export type RegistrationStatus = "new" | "approved" | "waitlist" | "rejected";

export type Registration = {
  id: string;
  created_at: string;
  full_name: string;
  grade: string;
  school: string;
  phone: string;
  parent_phone: string;
  telegram: string | null;
  direction: Direction;
  experience: Experience;
  motivation: string;
  consent: boolean;
  status: RegistrationStatus;
  notes: string | null;
};

export type RegistrationInsert = Omit<
  Registration,
  "id" | "created_at" | "status" | "notes"
>;

export type Database = {
  public: {
    Tables: {
      registrations: {
        Row: Registration;
        Insert: RegistrationInsert;
        Update: Partial<Registration>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
