import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import { ApiProperty, ApiTags } from '@nestjs/swagger';
import { DataSource } from 'typeorm';
import { Public } from '../../common/decorators/public.decorator';
import { SwaggerDoc } from '../../common/swagger/swagger-doc';

class HealthDto {
  @ApiProperty({ example: 'ok' })
  status!: string;
}

@ApiTags('Health')
@Public()
@Controller('health')
export class HealthController {
  constructor(private readonly database: DataSource) {}

  @Get('live')
  @SwaggerDoc({ summary: 'Kiểm tra tiến trình', responseType: HealthDto })
  live(): HealthDto {
    return { status: 'ok' };
  }

  @Get('ready')
  @SwaggerDoc({ summary: 'Kiểm tra kết nối cơ sở dữ liệu', responseType: HealthDto, errors: [503] })
  async ready(): Promise<HealthDto> {
    try {
      await this.database.query('SELECT 1');
    } catch {
      throw new ServiceUnavailableException();
    }
    return { status: 'ok' };
  }
}
