export interface PagedModel<T> {
  content: T[];
  size: number;
  number: number;
  totalElements: number;
  totalPages: number;
}
