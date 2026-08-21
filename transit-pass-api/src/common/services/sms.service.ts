import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import * as https from 'node:https';

// L'API MTN Congo utilise un certificat SSL auto-signé
const httpsAgent = new https.Agent({ rejectUnauthorized: false });

export interface SmsPayload {
  to: string;
  message: string;
  from?: string;
}

@Injectable()
export class SmsService {
  private readonly logger = new Logger(SmsService.name);

  private readonly apiUrl   = process.env.SMS_API_URL   ?? 'https://sms.mtncongo.net/api/sms/';
  private readonly apiKey   = process.env.SMS_API_KEY   ?? '';
  private readonly senderId = process.env.SMS_SENDER_ID ?? 'TAP-RIDE';
  private readonly mode     = (process.env.SMS_MODE ?? 'TEST').toUpperCase(); // TEST | REAL

  async send(payload: SmsPayload): Promise<void> {
    const { to, message, from = this.senderId } = payload;

    if (!this.isValidPhoneNumber(to)) {
      this.logger.warn(`Numéro invalide, SMS non envoyé : ${to}`);
      return;
    }

    // Toujours loguer
    this.logger.log(`[SMS:${this.mode}] → ${to} | ${message}`);

    // TEST : log uniquement, pas d'appel réel
    if (this.mode !== 'REAL') return;

    if (!this.apiKey) {
      this.logger.warn('SMS_API_KEY non configurée — envoi ignoré');
      return;
    }

    try {
      const receivers = to.replace(/^\+/, ''); // +242066282783 → 242066282783

      await axios.post(
        this.apiUrl,
        { msg: message, receivers, sender: from },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Token ${this.apiKey}`,
          },
          httpsAgent,
          timeout: 10_000,
        },
      );

      this.logger.log(`SMS réel envoyé → ${to}`);
    } catch (error: any) {
      this.logger.error(`SMS échoué → ${to} : ${error.message}`);
      throw error;
    }
  }

  isValidPhoneNumber(phone: string): boolean {
    return /^\+\d{7,15}$/.test(phone.replace(/\s+/g, ''));
  }

  formatPhoneNumber(phone: string): string {
    let n = phone.replace(/\s+/g, '');
    if (n.startsWith('00'))      n = '+' + n.slice(2);
    else if (n.startsWith('0'))  n = '+242' + n.slice(1); // Congo Brazza par défaut
    else if (!n.startsWith('+')) n = '+' + n;
    return n;
  }
}
