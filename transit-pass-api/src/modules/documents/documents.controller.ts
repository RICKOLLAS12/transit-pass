import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { DocumentsService } from './documents.service';
import { UploadDocumentDto } from './dto/upload-document.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('documents')
@Controller()
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
export class DocumentsController {
  constructor(private readonly service: DocumentsService) {}

  @Post('documents/upload')
  @ApiOperation({ summary: 'Uploader un document lié à une déclaration' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: { type: 'string', format: 'binary' },
        declarationId: { type: 'string' },
        type: { type: 'string', enum: ['INVOICE', 'PASSPORT', 'NATIONAL_ID', 'COMMERCIAL_REGISTER', 'SPECIAL_AUTHORIZATION', 'OTHER'] },
      },
    },
  })
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: 10 * 1024 * 1024 } }))
  upload(
    @Body() dto: UploadDocumentDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.service.upload(dto, file);
  }

  @Get('declarations/:declarationId/documents')
  @ApiOperation({ summary: 'Documents d\'une déclaration' })
  getByDeclaration(@Param('declarationId') declarationId: string) {
    return this.service.getByDeclaration(declarationId);
  }

  @Delete('documents/:id')
  @ApiOperation({ summary: 'Supprimer un document' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
