export default function getApiErrorMessage(error, fallback) {
  if (!error) {
    return fallback;
  }

  const apiMessage = error.response?.data?.error;

  if (typeof apiMessage === "string" && apiMessage) {
    return apiMessage;
  }

  if (error.code === "ERR_NETWORK") {
    return "Cannot reach the server. Make sure the API is running.";
  }

  return error.message || fallback;
}
