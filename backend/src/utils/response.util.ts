type ApiResponseType<T = any> = {
  success: true;
  message: String;
  data?: T;
};

type ApiErrorType<T = any> = {
  success: false;
  message: string;
  error: T;
};

/**
 * Shortcut for success response
 * @param message User readable success message
 * @param data optional payload
 */
export const ApiResponse = <T = any>(
  message: string,
  data?: T
): ApiResponseType => {
  return { success: true, message, data };
};

/** Shortcut for error response
 * @param message user readable error message
 * @param error optional payload
 */
export const ApiError = <T = any>(message: string, error?: T): ApiErrorType => {
  return { success: false, message, error };
};
