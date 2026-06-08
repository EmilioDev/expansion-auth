
export interface BaseUseCase<T, R> {
    execute(data: T): Promise<R>
}
