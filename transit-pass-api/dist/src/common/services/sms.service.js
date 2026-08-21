"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var SmsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SmsService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = __importDefault(require("axios"));
const https = __importStar(require("node:https"));
const httpsAgent = new https.Agent({ rejectUnauthorized: false });
let SmsService = SmsService_1 = class SmsService {
    logger = new common_1.Logger(SmsService_1.name);
    apiUrl = process.env.SMS_API_URL ?? 'https://sms.mtncongo.net/api/sms/';
    apiKey = process.env.SMS_API_KEY ?? '';
    senderId = process.env.SMS_SENDER_ID ?? 'TAP-RIDE';
    mode = (process.env.SMS_MODE ?? 'TEST').toUpperCase();
    async send(payload) {
        const { to, message, from = this.senderId } = payload;
        if (!this.isValidPhoneNumber(to)) {
            this.logger.warn(`Numéro invalide, SMS non envoyé : ${to}`);
            return;
        }
        this.logger.log(`[SMS:${this.mode}] → ${to} | ${message}`);
        if (this.mode !== 'REAL')
            return;
        if (!this.apiKey) {
            this.logger.warn('SMS_API_KEY non configurée — envoi ignoré');
            return;
        }
        try {
            const receivers = to.replace(/^\+/, '');
            await axios_1.default.post(this.apiUrl, { msg: message, receivers, sender: from }, {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Token ${this.apiKey}`,
                },
                httpsAgent,
                timeout: 10_000,
            });
            this.logger.log(`SMS réel envoyé → ${to}`);
        }
        catch (error) {
            this.logger.error(`SMS échoué → ${to} : ${error.message}`);
            throw error;
        }
    }
    isValidPhoneNumber(phone) {
        return /^\+\d{7,15}$/.test(phone.replace(/\s+/g, ''));
    }
    formatPhoneNumber(phone) {
        let n = phone.replace(/\s+/g, '');
        if (n.startsWith('00'))
            n = '+' + n.slice(2);
        else if (n.startsWith('0'))
            n = '+242' + n.slice(1);
        else if (!n.startsWith('+'))
            n = '+' + n;
        return n;
    }
};
exports.SmsService = SmsService;
exports.SmsService = SmsService = SmsService_1 = __decorate([
    (0, common_1.Injectable)()
], SmsService);
//# sourceMappingURL=sms.service.js.map