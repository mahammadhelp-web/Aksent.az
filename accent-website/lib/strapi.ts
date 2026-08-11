const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";

interface StrapiResponse<T> {
  data: T;
}

export async function fetchSingleType<T = unknown>(
  endpoint: string,
  populate: string | string[] = "*"
): Promise<T> {
  const params = new URLSearchParams();

  if (Array.isArray(populate)) {
    populate.forEach((p) => params.append("populate[]", p));
  } else if (populate) {
    params.append("populate", populate);
  }

  const url = `${STRAPI_URL}/api/${endpoint}${params.toString() ? `?${params.toString()}` : ""
    }`;

  console.log("[Strapi] Fetching", url);

  const res = await fetch(url, {
    next: { revalidate: 3600 },
  });

  console.log("[Strapi] Response status", res.status);

  if (!res.ok) {
    console.error("[Strapi] Request failed", res.status, res.statusText);
    throw new Error(`Strapi request failed: ${res.status} ${res.statusText}`);
  }

  const json: StrapiResponse<T> = await res.json();
  return json.data;
}
