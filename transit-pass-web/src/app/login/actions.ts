'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { login } from '@/lib/api';

export async function loginAction(_prevState: { error?: string } | null, formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  let token: string;
  try {
    const data = await login(email, password);
    token = data.accessToken;
    const cookieStore = await cookies();
    cookieStore.set('token', token, {
      httpOnly: true,
      maxAge: 60 * 60 * 8, // 8h
      path: '/',
      sameSite: 'lax',
    });
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Erreur de connexion' };
  }

  redirect('/dashboard');
}
