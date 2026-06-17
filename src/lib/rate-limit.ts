const requests = new Map<string, { count: number; resetTime: number }>();

export function rateLimit(userId: string, maxRequests: number = 10, windowMs: number = 60000): boolean {
  const now = Date.now();
  const userRequests = requests.get(userId);

  if (!userRequests || now > userRequests.resetTime) {
    requests.set(userId, { count: 1, resetTime: now + windowMs });
    return true; // allowed
  }

  if (userRequests.count >= maxRequests) {
    return false; // rate limited
  }

  userRequests.count++;
  return true; // allowed
}
