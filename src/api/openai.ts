import axios from 'axios';


const GEMINI_API_KEY = 'AIzaSyCwQe3M0fo763jNAgY2GG9vAEQx911z0Ig'; 


const API_URL = 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions';


export const summarizeText = async (text: string) => {
  try {
    const response = await axios.post(
      API_URL,
      {
        model: "gemini-3-flash-preview", 
        messages: [
          {
            role: "system",
            content: "You are a study assistant. Summarize the text into bullet points and in shorter version as possible."
          },
          {
            role: "user",
            content: `Summarize this text: ${text}`
          }
        ],
        temperature: 0.7,
      },
      {
        headers: {
          'Authorization': `Bearer ${GEMINI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data.choices[0].message.content;

  } catch (error: any) {
  const err = error.response?.data;
  const status = error.response?.status;

  console.log("Gemini FULL ERROR:", err || error.message);

  // Invalid API key
  if (err?.error?.message?.toLowerCase().includes("api key")) {
    return " Invalid API Key. Please check your key.";
  }

  // Network error (no internet)
  if (!error.response) {
    return " No internet connection. Please check your network.";
  }

  // Server / endpoint issues
  if (status === 404) {
    return " API endpoint not found. Please check URL.";
  }

  if (status === 400) {
    return " Bad request. Please check request format.";
  }

  // Generic fallback
  return " AI service is currently unavailable. Try again later.";
}
};