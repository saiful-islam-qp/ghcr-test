import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ActionsModule } from './actions/actions.module';
import { TodosModule } from './todos/todos.module';
import { PlayModule } from './play/play.module';

@Module({
  imports: [ActionsModule, TodosModule, PlayModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
