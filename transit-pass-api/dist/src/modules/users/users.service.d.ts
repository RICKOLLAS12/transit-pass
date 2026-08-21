import { PrismaService } from '../../prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRolePermissionsDto } from './dto/update-role-permissions.dto';
export declare class UsersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateUserDto): Promise<{
        id: string;
        createdAt: Date;
        role: {
            id: string;
            name: string;
        };
        phone: string;
        email: string;
        fullName: string;
        channel: import("@prisma/client").$Enums.EntryChannel | null;
        status: import("@prisma/client").$Enums.UserStatus;
        updatedAt: Date;
    }>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        createdAt: Date;
        role: {
            id: string;
            name: string;
        };
        phone: string;
        email: string;
        fullName: string;
        channel: import("@prisma/client").$Enums.EntryChannel | null;
        status: import("@prisma/client").$Enums.UserStatus;
        updatedAt: Date;
    }[]>;
    getRoles(): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        name: string;
        rolePermissions: {
            permission: {
                id: string;
                name: string;
            };
        }[];
        _count: {
            users: number;
        };
    }[]>;
    getPermissions(): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        name: string;
    }[]>;
    createRole(dto: CreateRoleDto): Promise<{
        id: string;
        name: string;
        rolePermissions: {
            permission: {
                id: string;
                name: string;
            };
        }[];
        _count: {
            users: number;
        };
    } | null>;
    updateRolePermissions(roleId: string, dto: UpdateRolePermissionsDto): Promise<{
        id: string;
        name: string;
        rolePermissions: {
            permission: {
                id: string;
                name: string;
            };
        }[];
        _count: {
            users: number;
        };
    } | null>;
    findOne(id: string): Promise<{
        id: string;
        createdAt: Date;
        role: {
            id: string;
            name: string;
        };
        phone: string;
        email: string;
        fullName: string;
        channel: import("@prisma/client").$Enums.EntryChannel | null;
        status: import("@prisma/client").$Enums.UserStatus;
        updatedAt: Date;
    }>;
    update(id: string, dto: UpdateUserDto): Promise<{
        id: string;
        createdAt: Date;
        role: {
            id: string;
            name: string;
        };
        phone: string;
        email: string;
        fullName: string;
        channel: import("@prisma/client").$Enums.EntryChannel | null;
        status: import("@prisma/client").$Enums.UserStatus;
        updatedAt: Date;
    }>;
    remove(id: string): Promise<{
        id: string;
        createdAt: Date;
        role: {
            id: string;
            name: string;
        };
        phone: string;
        email: string;
        fullName: string;
        channel: import("@prisma/client").$Enums.EntryChannel | null;
        status: import("@prisma/client").$Enums.UserStatus;
        updatedAt: Date;
    }>;
}
