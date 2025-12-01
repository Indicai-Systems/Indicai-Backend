export interface RepositoryInterface<
  Key extends string = string,
  ValueType = any,
> {
  get(key: Key): Promise<ValueType | null>;
  set(key: Key, value: ValueType, seconds?:number): Promise<ValueType | null>;
}