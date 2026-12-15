import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { Todo } from './entities/todo.entity';

@Injectable()
export class TodosService {
  // In-memory dummy data; resets on every restart.
  private todos: Todo[] = [
    {
      id: 1,
      title: 'Learn NestJS basics',
      description: 'Modules, controllers and providers',
      completed: true,
      createdAt: new Date('2026-12-01T09:00:00Z'),
    },
    {
      id: 2,
      title: 'Build the todo API',
      description: 'CRUD endpoints with in-memory data',
      completed: false,
      createdAt: new Date('2026-12-10T10:30:00Z'),
    },
    {
      id: 3,
      title: 'Add a database',
      completed: false,
      createdAt: new Date('2026-12-14T08:15:00Z'),
    },
    {
      id: 4,
      title: 'Add authentication',
      completed: false,
      createdAt: new Date('2026-12-15T14:45:00Z'),
    },
    {
      id: 5,
      title: 'Add authorization',
      completed: false,
      createdAt: new Date('2026-12-16T09:00:00Z'),
    },
  ];

  private nextId = 5;

  findAll(completed?: boolean): Todo[] {
    if (completed === undefined) return this.todos;
    return this.todos.filter((todo) => todo.completed === completed);
  }

  findOne(id: number): Todo {
    const todo = this.todos.find((t) => t.id === id);
    if (!todo) throw new NotFoundException(`Todo #${id} not found`);
    return todo;
  }

  create(dto: CreateTodoDto): Todo {
    const todo: Todo = {
      id: this.nextId++,
      title: dto.title,
      description: dto.description,
      completed: dto.completed ?? false,
      createdAt: new Date(),
    };
    this.todos.push(todo);
    return todo;
  }

  update(id: number, dto: UpdateTodoDto): Todo {
    const todo = this.findOne(id);
    Object.assign(todo, dto);
    return todo;
  }

  remove(id: number): void {
    this.findOne(id);
    this.todos = this.todos.filter((t) => t.id !== id);
  }
}
