"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = () => ({
    port: parseInt(process.env.PORT || '3001', 10),
    frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
    database: {
        url: process.env.DATABASE_URL,
    },
    jwt: {
        secret: process.env.JWT_SECRET || 'change_me_in_production',
        expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    },
    sms: {
        providerKey: process.env.SMS_PROVIDER_KEY,
        sender: process.env.SMS_SENDER || 'TransitPass',
    },
    upload: {
        dir: process.env.UPLOAD_DIR || './uploads',
        maxSizeMb: 10,
    },
});
//# sourceMappingURL=env.config.js.map