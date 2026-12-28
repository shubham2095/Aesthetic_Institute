export const TECHNICAL_ERROR = /cast to |bsonerror|validationerror|mongoserver|objectid|e11000/i;
export function friendlyError(e, r = 'Something went wrong. Please try again.') {
  return !e || typeof e != 'string'
    ? r
    : TECHNICAL_ERROR.test(e)
      ? (console.error('Inquiry API returned a raw backend error:', e), r)
      : e;
}
