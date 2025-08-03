import { writable } from "svelte/store";

const storage = {
  getItem: (key: string) => {
    if (typeof localStorage !== "undefined") {
      return localStorage.getItem(key);
    }
    return null;
  },
  setItem: (key: string, value: string) => {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(key, value);
    }
  },
  removeItem: (key: string) => {
    if (typeof localStorage !== "undefined") {
      localStorage.removeItem(key);
    }
  }
};

export const groqKey = writable<string>(storage.getItem("groq-key") || "");

groqKey.subscribe((value) => {
  if (value) {
    storage.setItem("groq-key", value);
  } else {
    storage.removeItem("groq-key");
  }
});

export const setKey = function (key: string) {
  if (!key) throw new Error("Key is required");
  if (!key.startsWith("gsk_"))
    throw new Error(
      "Please enter a valid key. This key must start with \"gsk_\"."
    );
  if (key.length > 56) throw new Error("Key must be less than 56 characters.");
  if (key.length < 1) throw new Error("Key must be at least 1 character long.");

  groqKey.set(key);
  return { success: true };
};

export const getKey = function () {
  const key = storage.getItem("groq-key");
  if (!key) throw new Error("Key not found");
  return key;
};

export const deleteKey = function () {
  groqKey.set("");
  return { success: true };
};
