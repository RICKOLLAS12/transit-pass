'use server';

import { revalidatePath } from 'next/cache';
import { getToken } from '@/lib/auth';
import { createRole, updateRolePermissions } from '@/lib/api';

export async function createRoleAction(
  _prevState: { error?: string; success?: boolean } | null,
  formData: FormData,
) {
  const token = await getToken();
  if (!token) return { error: 'Non authentifié' };

  const name = formData.get('name') as string;
  const permissionIds = formData.getAll('permissionIds') as string[];

  if (!name?.trim()) return { error: 'Le nom du rôle est requis' };

  try {
    await createRole(token, { name: name.trim(), permissionIds });
    revalidatePath('/dashboard/roles');
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Erreur lors de la création' };
  }
}

export async function updateRolePermissionsAction(roleId: string, permissionIds: string[]) {
  const token = await getToken();
  if (!token) return { error: 'Non authentifié' };

  try {
    await updateRolePermissions(token, roleId, permissionIds);
    revalidatePath('/dashboard/roles');
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Erreur lors de la mise à jour' };
  }
}
