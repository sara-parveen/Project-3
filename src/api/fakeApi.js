const BASE = "https://fakestoreapi.com";
const LATENCY = 350; // simulated latency (ms), set 0 to disable

async function withLatency(fn) {
  if (!LATENCY) return fn();
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fn().then(resolve).catch(reject);
    }, LATENCY);
  });
}

async function safeFetch(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      const err = new Error(`Network error: ${res.status} ${res.statusText} ${text}`);
      err.status = res.status;
      throw err;
    }
    return res.json();
  } catch (err) {
    console.error("[fakeApi] fetch error:", url, err);
    throw err;
  }
}

export function fetchProducts() {
  return withLatency(async () => {
    try {
      return await safeFetch(`${BASE}/products`);
    } catch (err) {
      // return empty array so UI can show friendly message instead of crashing
      return [];
    }
  });
}

export function fetchProductById(id) {
  return withLatency(async () => {
    try {
      return await safeFetch(`${BASE}/products/${id}`);
    } catch (err) {
      throw err;
    }
  });
}

export function fetchCategories() {
  return withLatency(async () => {
    try {
      return await safeFetch(`${BASE}/products/categories`);
    } catch (err) {
      return [];
    }
  });
}

export function fetchProductsByCategory(category) {
  return withLatency(async () => {
    try {
      return await safeFetch(`${BASE}/products/category/${encodeURIComponent(category)}`);
    } catch (err) {
      return [];
    }
  });
}
