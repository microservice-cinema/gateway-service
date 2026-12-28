import { GrpcModule } from '@microservice-cinema/common'
import { Module } from '@nestjs/common'

import { TheaterController } from './theater.controller'
import { TheaterClientGrpc } from './theater.grpc'

@Module({
	imports: [GrpcModule.register(['THEATER_PACKAGE'])],
	controllers: [TheaterController],
	providers: [TheaterClientGrpc]
})
export class TheaterModule {}
