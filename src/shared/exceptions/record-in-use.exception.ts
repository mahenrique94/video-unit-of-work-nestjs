export class RecordInUseException extends Error {
  constructor(message: string) {
    super(message);
  }
}
