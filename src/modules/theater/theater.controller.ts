import {
	Body,
	Controller,
	Get,
	HttpCode,
	HttpStatus,
	Post
} from '@nestjs/common'
import { ApiBearerAuth } from '@nestjs/swagger'

import { Protected, Role } from '../../shared'

import { CreateTheaterRequest } from './dto'
import { TheaterClientGrpc } from './theater.grpc'

@Controller('theaters')
export class TheaterController {
	public constructor(private readonly theater: TheaterClientGrpc) {}

	@Get()
	@HttpCode(HttpStatus.OK)
	public async getAll() {
		const response = await this.theater.call('listTheaters', {})

		return Array.isArray(response.theaters) ? response.theaters : []
	}

	@ApiBearerAuth()
	@Protected(Role.ADMIN)
	@Post()
	@HttpCode(HttpStatus.CREATED)
	public async create(@Body() dto: CreateTheaterRequest) {
		return await this.theater.call('createTheater', dto)
	}
}
