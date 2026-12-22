// Sends captures to the writing editor on this computer. When it isn't running,
// captures wait in Chrome's storage and are sent the next time it is.
export const EDITOR = "http://127.0.0.1:8081";
const RETRY = "send-waiting";

export async function send(capture) {
  const res = await fetch(`${EDITOR}/api/capture`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(capture),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || `The editor refused it (${res.status}).`), { refused: true });
  return data;
}

async function waiting() {
  return (await chrome.storage.local.get({ waiting: [] })).waiting;
}

const sameCapture = (a, b) => a.url === b.url && a.capturedAt === b.capturedAt;

// The popup and the background script both change the list, so each change takes
// a lock and starts from what is stored then.
const change = (edit) =>
  navigator.locks.request("waiting", async () => {
    const list = edit(await waiting());
    await chrome.storage.local.set({ waiting: list });
    if (list.length) await chrome.alarms.create(RETRY, { periodInMinutes: 1 });
    else await chrome.alarms.clear(RETRY);
  });

/** Keeps a capture to send later, as a save for later whatever was asked. */
export async function keep(capture) {
  const item = { ...capture, mode: "later" };
  try {
    await change((list) => [...list, item]);
  } catch {
    // Chrome holds 10 MB for an extension. Without the page's HTML the editor looks the address up itself.
    await change((list) => [...list, { ...item, html: null }]);
  }
}

/** Sends whatever is waiting, unless that is already under way. */
export const flush = () =>
  navigator.locks.request("sending", { ifAvailable: true }, async (lock) => {
    if (!lock) return;
    for (const capture of await waiting()) {
      try {
        await send(capture);
      } catch (e) {
        // A capture the editor refuses would never go through, so it isn't retried.
        if (!e.refused) continue;
      }
      await change((list) => list.filter((c) => !sameCapture(c, capture)));
    }
  });

export const isRetry = (alarm) => alarm.name === RETRY;
