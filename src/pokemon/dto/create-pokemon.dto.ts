import { IsInt, IsNumber, IsPositive, IsString, Min, min, MinLength } from "class-validator";

export class CreatePokemonDto {
    @IsInt()
    @IsPositive()
    @Min(1)
    @IsNumber()
    no: number;


    @IsString()
    @MinLength(1)
    name: string;


}
