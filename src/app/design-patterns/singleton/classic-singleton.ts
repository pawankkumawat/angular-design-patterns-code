import { signal } from '@angular/core';

export class ClassicSingleton {
  private static instance: ClassicSingleton;

  instanceId = Math.random().toString(36).substring(2, 8);
  count = signal(0);

  private constructor() {}

  static getInstance(): ClassicSingleton {
    if (!ClassicSingleton.instance) {
      ClassicSingleton.instance = new ClassicSingleton();
    }
    return ClassicSingleton.instance;
  }

  increment() {
    this.count.update(c => c + 1);
  }

  reset() {
    this.count.set(0);
  }
}
