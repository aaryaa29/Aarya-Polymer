import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export async function uploadQuotationPdf(blob, fileName) {
  if (!supabase) {
    return null;
  }

  const filePath = `${Date.now()}_${fileName}`;
  const { error } = await supabase.storage
    .from('quotations')
    .upload(filePath, blob, {
      contentType: 'application/pdf',
      upsert: true,
    });

  if (error) {
    console.error('Failed to upload quotation PDF to Supabase Storage:', error);
    return null;
  }

  const { data } = supabase.storage.from('quotations').getPublicUrl(filePath);
  return data?.publicUrl || null;
}

export async function saveOrderEnquiry(payload) {
  if (!supabase) {
    console.warn('Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.');
    return { skipped: true };
  }

  const { error } = await supabase.from('enquiries').insert([
    {
      type: payload.type,
      name: payload.name,
      phone: payload.phone,
      email: payload.email,
      details: payload.details,
      subtotal: payload.subtotal ?? null,
      gst_amount: payload.gstAmount ?? null,
      total_amount: payload.totalAmount ?? null,
      quotation_no: payload.quotationNo ?? null,
      quotation_url: payload.quotationUrl ?? null,
    },
  ]);

  if (error) {
    console.error('Failed to store enquiry in Supabase:', error);
    return { error };
  }

  return { ok: true };
}
