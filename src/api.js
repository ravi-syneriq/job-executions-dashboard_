const API_URL = "https://dev-kitap.zyrix.ai/klabs/common/tap-agents/v1/jobs/executions/search";

export const fetchJobs = async (params) => {
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "accept": "application/json",
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.REACT_APP_API_TOKEN}`,
      },
      body: JSON.stringify(params),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data?.message || res.statusText || "API Error");
    }

    return data;
  } catch (error) {
    throw new Error(error.message || "Failed to fetch jobs");
  }
};
