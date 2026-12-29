export type AuthBroadcastEvent = { type: 'LOGIN' } | { type: 'LOGOUT' };

const CHANNEL_NAME = 'machvan_auth';

export function broadcastAuthEvent(event: AuthBroadcastEvent): void {
  if (typeof BroadcastChannel === 'undefined') return;
  try {
    const channel = new BroadcastChannel(CHANNEL_NAME);
    channel.postMessage(event);
    channel.close();
  } catch {
    // Ignore environments where BroadcastChannel is restricted
  }
}

export function subscribeAuthEvents(
  onEvent: (event: AuthBroadcastEvent) => void,
): () => void {
  if (typeof BroadcastChannel === 'undefined') return () => {};
  const channel = new BroadcastChannel(CHANNEL_NAME);
  channel.onmessage = (msg: MessageEvent<AuthBroadcastEvent>) => {
    if (msg.data?.type === 'LOGIN' || msg.data?.type === 'LOGOUT') {
      onEvent(msg.data);
    }
  };
  return () => channel.close();
}
