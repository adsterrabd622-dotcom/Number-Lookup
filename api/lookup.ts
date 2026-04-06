import type { VercelRequest, VercelResponse } from '@vercel/node';
import fetch from 'node-fetch';

export default async function handler(
  request: VercelRequest,
  response: VercelResponse
) {
  const { number } = request.query;
  const apiKey = process.env.LOOKUP_API_KEY;

  if (!number) {
    return response.status(400).json({ status: "error", message: "Number is required" });
  }

  if (!apiKey) {
    return response.status(500).json({ status: "error", message: "API Key not configured on server" });
  }

  try {
    const apiUrl = `https://api.lookupnow.top/api/v1/query.php?key=${apiKey}&number=${number}`;
    const apiResponse = await fetch(apiUrl);
    const data = await apiResponse.json();

    return response.status(200).json(data);
  } catch (error) {
    console.error("Vercel API Error:", error);
    return response.status(500).json({ status: "error", message: "Internal Server Error" });
  }
}
