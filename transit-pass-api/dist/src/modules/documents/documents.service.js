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
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentsService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
const prisma_service_1 = require("../../prisma.service");
let DocumentsService = class DocumentsService {
    prisma;
    config;
    uploadDir;
    constructor(prisma, config) {
        this.prisma = prisma;
        this.config = config;
        this.uploadDir = this.config.get('upload.dir', './uploads');
        if (!fs.existsSync(this.uploadDir)) {
            fs.mkdirSync(this.uploadDir, { recursive: true });
        }
    }
    async upload(dto, file) {
        if (!file)
            throw new common_1.BadRequestException('Fichier manquant');
        const declaration = await this.prisma.declaration.findUnique({
            where: { id: dto.declarationId },
            select: { id: true },
        });
        if (!declaration)
            throw new common_1.NotFoundException('Déclaration introuvable');
        const ext = path.extname(file.originalname);
        const filename = `${dto.declarationId}-${Date.now()}${ext}`;
        const filePath = path.join(this.uploadDir, filename);
        fs.writeFileSync(filePath, file.buffer);
        const fileUrl = `/uploads/${filename}`;
        return this.prisma.document.create({
            data: {
                declarationId: dto.declarationId,
                type: dto.type,
                fileUrl,
            },
        });
    }
    async getByDeclaration(declarationId) {
        const declaration = await this.prisma.declaration.findUnique({
            where: { id: declarationId },
            select: { id: true },
        });
        if (!declaration)
            throw new common_1.NotFoundException('Déclaration introuvable');
        return this.prisma.document.findMany({
            where: { declarationId },
            orderBy: { uploadedAt: 'desc' },
        });
    }
    async remove(id) {
        const doc = await this.prisma.document.findUnique({ where: { id } });
        if (!doc)
            throw new common_1.NotFoundException('Document introuvable');
        const filePath = path.join(this.uploadDir, path.basename(doc.fileUrl));
        if (fs.existsSync(filePath))
            fs.unlinkSync(filePath);
        return this.prisma.document.delete({ where: { id } });
    }
};
exports.DocumentsService = DocumentsService;
exports.DocumentsService = DocumentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        config_1.ConfigService])
], DocumentsService);
//# sourceMappingURL=documents.service.js.map