import { response } from "express";

export class ApiResponse {
  timestamp: number;
  protected constructor(public success: boolean) {
    this.timestamp = Date.now();
  }
}

export class SuccessApiResponse<T = any> extends ApiResponse {
  constructor(public data: T) {
    super(true);
  }
}

export class ErrorApiResponse<T extends Error> extends ApiResponse {
  public error: string;
  public kind: string;
  constructor(exception: T) {
    super(false);
    this.error = exception.message;
    this.kind = exception.name;
  }
}


class ResponseFactoryStatic {
  constructor(private response: any) { }
  public success<T = any>(data: T, status?: number): any {
    return this.response.status(status || 200).json(new SuccessApiResponse(data));
  }

  public error<T extends Error>(error: T, status?: number): any {
    return this.response.status(status || 500).json(new ErrorApiResponse(error));
  }
}

export class ResponseFactory {
  public static bind(response: Express.Response): ResponseFactoryStatic { return new ResponseFactoryStatic(response); }
}
