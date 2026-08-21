'use server';

import { revalidatePath } from 'next/cache';
import { getToken } from '@/lib/auth';
import { examineDeclaration, addTax, deleteTax, updateDeclarationStatus } from '@/lib/api';

export async function examineAction(declarationId: string) {
  const token = await getToken();
  if (!token) return { error: 'Non authentifié' };
  try {
    await examineDeclaration(token, declarationId);
    revalidatePath(`/dashboard/declarations/${declarationId}`);
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Erreur lors de la finalisation' };
  }
}

export async function addTaxAction(declarationId: string, _prevState: { error?: string } | null, formData: FormData) {
  const token = await getToken();
  if (!token) return { error: 'Non authentifié' };

  const ruleId = formData.get('ruleId') as string | null;
  const name = formData.get('name') as string | null;
  const amount = formData.get('amount') as string | null;

  if (!ruleId && (!name || !amount)) {
    return { error: 'Sélectionnez une règle ou saisissez un nom et un montant' };
  }

  const body: Record<string, unknown> = {};
  if (ruleId) {
    body.ruleId = ruleId;
  } else {
    body.name = name;
    body.taxType = 'CUSTOM';
    body.calculationMode = 'FIXED';
    body.amount = Number(amount);
  }

  try {
    await addTax(token, declarationId, body);
    revalidatePath(`/dashboard/declarations/${declarationId}`);
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Erreur lors de l\'ajout' };
  }
}

export async function deleteTaxAction(taxId: string, declarationId: string) {
  const token = await getToken();
  if (!token) return { error: 'Non authentifié' };
  try {
    await deleteTax(token, taxId);
    revalidatePath(`/dashboard/declarations/${declarationId}`);
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Erreur lors de la suppression' };
  }
}

export async function updateStatusAction(declarationId: string, status: string) {
  const token = await getToken();
  if (!token) return { error: 'Non authentifié' };
  try {
    await updateDeclarationStatus(token, declarationId, status);
    revalidatePath(`/dashboard/declarations/${declarationId}`);
    revalidatePath('/dashboard/declarations');
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Erreur lors de la mise à jour' };
  }
}
