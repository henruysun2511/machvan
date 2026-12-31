import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Public } from '../../../common/decorators/public.decorator';
import { SwaggerDoc } from '../../../common/swagger/swagger-doc';
import { HealthDto } from '../dto/response/health-response.dto';
import { HealthService } from '../services/health.service';

@ApiTags('Health')
@Public()
@Controller('health')
export class HealthController {
  constructor(private readonly health: HealthService) {}

  @Get('live')
  @SwaggerDoc({ summary: 'Kiểm tra tiến trình', responseType: HealthDto })
  live(): HealthDto {
    return this.health.live();
  }

  @Get('ready')
  @SwaggerDoc({ summary: 'Kiểm tra kết nối cơ sở dữ liệu', responseType: HealthDto, errors: [503] })
  ready(): Promise<HealthDto> {
    return this.health.ready();
  }
}
