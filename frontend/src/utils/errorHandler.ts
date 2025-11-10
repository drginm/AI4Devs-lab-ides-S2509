/**
 * Error handler utility to parse and format errors from tRPC and REST API calls
 * Provides user-friendly error messages instead of generic "Failed to fetch" errors
 */

interface RestApiErrorResponse {
  status?: string;
  statusCode?: number;
  message?: string;
}

interface TRPCError {
  message?: string;
  data?: {
    code?: string;
    httpStatus?: number;
    message?: string;
  };
  shape?: {
    message?: string;
  };
}

/**
 * Extracts a user-friendly error message from various error types
 */
export const getErrorMessage = (error: unknown): string => {
  // Handle tRPC errors
  if (error && typeof error === 'object') {
    const err = error as TRPCError;
    
    // Check for tRPC error shape
    if (err.data?.message) {
      return err.data.message;
    }
    
    if (err.shape?.message) {
      return err.shape.message;
    }
    
    if (err.message) {
      // Check if it's a network error
      if (err.message.includes('Failed to fetch') || err.message.includes('NetworkError')) {
        return 'Unable to connect to the server. Please check your internet connection and try again.';
      }
      
      if (err.message.includes('CORS')) {
        return 'Connection error. Please contact support if this persists.';
      }
      
      return err.message;
    }
  }

  // Handle Error instances
  if (error instanceof Error) {
    const message = error.message;
    
    // Network-related errors
    if (message.includes('Failed to fetch') || message.includes('NetworkError')) {
      return 'Unable to connect to the server. Please check your internet connection and try again.';
    }
    
    if (message.includes('CORS')) {
      return 'Connection error. Please contact support if this persists.';
    }
    
    return message;
  }

  // Handle string errors
  if (typeof error === 'string') {
    return error;
  }

  // Default fallback
  return 'An unexpected error occurred. Please try again.';
};

/**
 * Parses REST API error responses from the backend
 */
export const parseRestApiError = async (response: Response): Promise<string> => {
  try {
    const contentType = response.headers.get('content-type');
    
    if (contentType && contentType.includes('application/json')) {
      const errorData: RestApiErrorResponse = await response.json();
      
      if (errorData.message) {
        return errorData.message;
      }
    }
  } catch {
    // If parsing fails, fall back to status-based messages
  }

  // Map HTTP status codes to user-friendly messages
  switch (response.status) {
    case 400:
      return 'Invalid request. Please check your input and try again.';
    case 401:
      return 'You are not authorized to perform this action.';
    case 403:
      return 'Access denied. You do not have permission to perform this action.';
    case 404:
      return 'The requested resource was not found.';
    case 409:
      return 'A conflict occurred. This item may already exist.';
    case 422:
      return 'Validation error. Please check your input and try again.';
    case 500:
      return 'Server error. Please try again later.';
    case 502:
      return 'Bad gateway. The server is temporarily unavailable.';
    case 503:
      return 'Service unavailable. Please try again later.';
    default:
      if (response.status >= 500) {
        return 'Server error. Please try again later.';
      }
      if (response.status >= 400) {
        return 'Request error. Please check your input and try again.';
      }
      return 'An unexpected error occurred. Please try again.';
  }
};

/**
 * Handles fetch errors (network errors, etc.)
 */
export const handleFetchError = (error: unknown): string => {
  if (error instanceof TypeError && error.message.includes('fetch')) {
    return 'Unable to connect to the server. Please check your internet connection and try again.';
  }
  
  return getErrorMessage(error);
};

