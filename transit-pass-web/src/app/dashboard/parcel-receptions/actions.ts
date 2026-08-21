'use server';

import { revalidatePath } from 'next/cache';
import { getToken } from '@/lib/auth';
import { createParcelReception } from '@/lib/api';

export async function createReceptionAction(
  _prevState: { error?: string; success?: boolean } | null,
  formData: FormData,
) {
  const token = await getToken();
  if (!token) return { error: 'Non authentifié' };

  const trackingNumber = formData.get('trackingNumber') as string;
  if (!trackingNumber) return { error: 'Le numéro de tracking est requis' };

  const entryChannel = formData.get('entryChannel') as string;
  if (!entryChannel) return { error: 'Le canal d\'entrée est requis' };

  const countryOfOrigin = formData.get('countryOfOrigin') as string;
  if (!countryOfOrigin) return { error: 'Le pays d\'origine est requis' };

  const body = {
    trackingNumber,
    entryChannel,
    countryOfOrigin,
    senderName:    formData.get('senderName')    || undefined,
    senderCity:    formData.get('senderCity')    || undefined,
    recipientName: formData.get('recipientName') || undefined,
    recipientCity: formData.get('recipientCity') || undefined,
    warehouse:     formData.get('warehouse')     || undefined,
    notes:         formData.get('notes')         || undefined,
  };

  try {
    await createParcelReception(token, body);
    revalidatePath('/dashboard/parcel-receptions');
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Erreur lors de l\'enregistrement' };
  }
}
