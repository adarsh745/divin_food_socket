export interface SponsorProfile {
  id: string;
  user_id?: string | null;
  sponsor_code: string;
  name: string;
  phone_name: string;
  mail?: string | null;
  gothram?: string | null;
  address_state?: string | null;
  address_district?: string | null;
  address_city?: string | null;
  referral_code?: string | null;
  source?: string | null;
  sponsor_status?: string | null;
  program_center?: string | null;
  created_at: string;
  updated_at?: string | null;
}

export interface Referral {
  id: string;
  referrer_sponsor_id: string;
  referred_sponsor_id: string;
  referral_code_used: string;
  referral_status: string;
  created_at: string;
  name?: string;
  points?: number;
  joined?: string;
  status?: string;
}

export interface RewardSummary {
  sponsor_id: string;
  total_points: number;
  in_rupees?: number;
  progress?: number;
}

export interface RewardTransaction {
  id: string;
  sponsor_id: string;
  referral_id?: string | null;
  points: number;
  transaction_type: string;
  description?: string | null;
  created_at: string;
}

export interface APIResponse<T> {
  data: T;
  message?: string;
  detail?: string;
}
