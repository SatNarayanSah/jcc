export const sendSMS = async (to: string, message: string) => {
  // In a real implementation, this would call an SMS gateway API like Sparrow SMS
  console.log(`Sending SMS to ${to}: ${message}`);
  // Mocking a successful response
  return { success: true, message: "SMS sent successfully" };
};
