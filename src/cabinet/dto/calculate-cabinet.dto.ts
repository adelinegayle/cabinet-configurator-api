import { IsString, IsNumber, Min, Max, IsNotEmpty } from 'class-validator';
export class CalculateCabinetDto {

    @IsString()
    @IsNotEmpty()
    projectName: string;

    @IsNumber()
    @Min(30)
    @Max(1200)
    width: number;
    
    @IsNumber()
    @Min(600)
    @Max(900)
    height: number;

    @IsNumber()
    @Min(300)
    @Max(700)
    depth: number;
    
    @IsNumber()
    @Min(1)
    boardThickness: number;
}