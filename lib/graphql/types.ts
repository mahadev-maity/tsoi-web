interface GraphQLError {
  message: string;
  path?: (string | number)[];
}

export interface GraphQLResponse<TData> {
  data?: TData;
  errors?: GraphQLError[];
}

export interface GraphQLRequestOptions {
  signal?: AbortSignal;
  /** When true, send stored access token if present. Home page defaults to false. */
  attachAuth?: boolean;
  /** Skip the query cache (home CMS load). */
  fresh?: boolean;
  silent?: boolean;
}
