import { Body, Controller, Post } from '@nestjs/common';
import { CabinetService } from './cabinet.service';
import { CalculateCabinetDto } from './dto/calculate-cabinet.dto';

@Controller('cabinet')
export class CabinetController {
    constructor(private readonly cabinetService: CabinetService) {}

    @Post('calculate')
    calculate(@Body() CalculateCabinetDto: CalculateCabinetDto) {
        return this.cabinetService.calculateCabinet(CalculateCabinetDto);
    }
}
