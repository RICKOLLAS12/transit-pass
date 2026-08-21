import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly service;
    constructor(service: AuthService);
    login(dto: LoginDto): Promise<{
        accessToken: string;
        user: {
            id: string;
            fullName: string;
            email: string;
            role: string;
            channel: import("@prisma/client").$Enums.EntryChannel | null;
            permissions: string[];
        };
    }>;
    me(user: any): any;
}
