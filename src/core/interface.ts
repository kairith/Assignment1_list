
export interface INavigable<T> {
  getCurrent(): T | null;
  goPrev(): T | null;
  goNext(): T | null;
  readonly ToGoPrev: boolean;
  readonly ToGoNext: boolean;
}