import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://temzektgkgnavnbxcuxw.supabase.co"
const supabaseKey = "sb_publishable_QCilnz96cSw7bFi70737sw_TWhmuw_J"

export const supabase = createClient(supabaseUrl, supabaseKey)