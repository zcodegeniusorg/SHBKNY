export interface Withdrawal {
  id: number
  public_id: string
  account: string
  amount_minor: number
  amount: string
  currency: string
  method: string | null
  status: 'requested' | 'approved' | 'rejected' | 'paid'
  notes: string | null
  rejection_reason: string | null
  requested_by: string | null
  approved_by: string | null
  created_at: string | null
  approved_at: string | null
  paid_at: string | null
}
