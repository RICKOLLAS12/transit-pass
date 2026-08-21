declare const _default: () => {
    port: number;
    frontendUrl: string;
    database: {
        url: string | undefined;
    };
    jwt: {
        secret: string;
        expiresIn: string;
    };
    sms: {
        providerKey: string | undefined;
        sender: string;
    };
    upload: {
        dir: string;
        maxSizeMb: number;
    };
};
export default _default;
