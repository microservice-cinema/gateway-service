import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsString } from 'class-validator'

export class CreateTheaterRequest {
	@ApiProperty({
		example: 'Алмаз'
	})
	@IsString()
	@IsNotEmpty()
	public name: string

	@ApiProperty({
		example: 'Ул. Разбитых Фонарей 3'
	})
	@IsString()
	@IsNotEmpty()
	public address: string
}
