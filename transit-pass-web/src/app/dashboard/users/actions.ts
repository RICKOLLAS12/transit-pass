'use server';

import { revalidatePath } from 'next/cache';
import { getToken } from '@/lib/auth';
import { createUser, deactivateUser } from '@/lib/api';

export async function createUserAction(
  _prevState: { error?: string; success?: boolean } | null,
  formData: FormData,
) {
  const token = await getToken();
  if (!token) return { error: 'Non authentifié' };

  const body = {
    fullName: formData.get('fullName') as string,
    email: formData.get('email') as string,
    phone: formData.get('phone') as string,
    password: formData.get('password') as string,
    roleId: formData.get('roleId') as string,
    channel: formData.get('channel') || undefined,
  };

  try {
    await createUser(token, body);
    revalidatePath('/dashboard/users');
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Erreur lors de la création' };
  }
}

export async function deactivateUserAction(userId: string) {
  const token = await getToken();
  if (!token) return { error: 'Non authentifié' };
  try {
    await deactivateUser(token, userId);
    revalidatePath('/dashboard/users');
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Erreur' };
  }
}
