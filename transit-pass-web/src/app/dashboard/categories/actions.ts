'use server';

import { revalidatePath } from 'next/cache';
import { getToken } from '@/lib/auth';
import { createCategory, toggleCategory } from '@/lib/api';

export async function createCategoryAction(_: unknown, formData: FormData) {
  const token = await getToken();
  if (!token) return { error: 'Non authentifié' };

  const value = (formData.get('value') as string | null)?.trim().toLowerCase();
  const label = (formData.get('label') as string | null)?.trim();
  const group = (formData.get('group') as string | null)?.trim();
  const hasImei = formData.get('hasImei') === 'true';
  const sortOrder = Number(formData.get('sortOrder') ?? 99);

  if (!value || !label || !group) return { error: 'Valeur, libellé et groupe sont obligatoires' };

  try {
    await createCategory(token, { value, label, group, hasImei, sortOrder });
    revalidatePath('/dashboard/categories');
    return { success: true };
  } catch (e) {
    return { error: e instanceof Error ? e.message : 'Erreur serveur' };
  }
}

export async function toggleCategoryAction(id: string) {
  const token = await getToken();
  if (!token) return;
  await toggleCategory(token, id);
  revalidatePath('/dashboard/categories');
}
