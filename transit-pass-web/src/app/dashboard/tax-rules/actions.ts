'use server';

import { revalidatePath } from 'next/cache';
import { getToken } from '@/lib/auth';
import { createTaxRule, deactivateTaxRule, activateTaxRule } from '@/lib/api';

export async function createRuleAction(
  _prevState: { error?: string; success?: boolean } | null,
  formData: FormData,
) {
  const token = await getToken();
  if (!token) return { error: 'Non authentifié' };

  const calculationMode = formData.get('calculationMode') as string;
  const categoryValues = formData.getAll('categories') as string[];
  const entryChannels = formData.getAll('entryChannels') as string[];
  const scope = formData.get('scope') as string;

  const conditions: Record<string, unknown> = { scope };
  if (entryChannels.length > 0) conditions.entryChannels = entryChannels;
  if (formData.get('requiresImei') === 'on') conditions.requiresImei = true;
  const minVal = formData.get('minValue'); if (minVal) conditions.minValue = Number(minVal);
  const maxVal = formData.get('maxValue'); if (maxVal) conditions.maxValue = Number(maxVal);

  const body: Record<string, unknown> = {
    name: formData.get('name'),
    taxType: formData.get('taxType'),
    calculationMode,
    conditions,
    categoryValues,
  };
  if (formData.get('description')) body.description = formData.get('description');
  if (calculationMode === 'FIXED') body.fixedAmount = Number(formData.get('fixedAmount'));
  else body.rate = Number(formData.get('rate'));

  try {
    await createTaxRule(token, body);
    revalidatePath('/dashboard/tax-rules');
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Erreur lors de la création' };
  }
}

export async function deactivateRuleAction(ruleId: string) {
  const token = await getToken();
  if (!token) return { error: 'Non authentifié' };
  try {
    await deactivateTaxRule(token, ruleId);
    revalidatePath('/dashboard/tax-rules');
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Erreur' };
  }
}

export async function activateRuleAction(ruleId: string) {
  const token = await getToken();
  if (!token) return { error: 'Non authentifié' };
  try {
    await activateTaxRule(token, ruleId);
    revalidatePath('/dashboard/tax-rules');
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Erreur' };
  }
}
