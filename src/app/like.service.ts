import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LikeService {
  private likedSet = signal<Set<number>>(new Set());

  toggleLike(id: number): void {
    const current = this.likedSet();
    const newSet = new Set(current);
    newSet.has(id) ? newSet.delete(id) : newSet.add(id);
    this.likedSet.set(newSet);
  }

  isLiked(id: number): boolean {
    return this.likedSet().has(id);
  }

  get likedItems() {
    return this.likedSet;
  }
}
