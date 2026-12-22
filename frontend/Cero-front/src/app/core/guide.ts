import { Injectable, signal } from '@angular/core';
import { DemoId } from './demos';

/** Recuerda qué pruebas ha completado el visitante durante la visita. */
@Injectable({ providedIn: 'root' })
export class GuideService {
  private readonly completed = signal<ReadonlySet<string>>(new Set());

  private readonly presented = new Set<DemoId>();

  /** Si ya se ha enseñado la presentación de esa demo en esta visita. */
  seen(demo: DemoId): boolean {
    return this.presented.has(demo);
  }

  markSeen(demo: DemoId): void {
    this.presented.add(demo);
  }

  done(demo: DemoId, task: 0 | 1 | 2): void {
    const key = `${demo}:${task}`;
    if (this.completed().has(key)) return;
    this.completed.update(set => new Set(set).add(key));
  }

  isDone(demo: DemoId, task: number): boolean {
    return this.completed().has(`${demo}:${task}`);
  }

  count(demo: DemoId): number {
    return [0, 1, 2].filter(task => this.isDone(demo, task)).length;
  }
}
