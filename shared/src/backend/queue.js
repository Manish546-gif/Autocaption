export function redisConnectionOptions(config) {
  if (!config.redisUrl) throw new Error("REDIS_URL is required for BullMQ");
  const url = new URL(config.redisUrl);
  return {
    host: url.hostname,
    port: Number(url.port || 6379),
    password: url.password || undefined,
    username: url.username || undefined,
    tls: url.protocol === "rediss:" ? {} : undefined,
    maxRetriesPerRequest: null,
  };
}

export function queueName() {
  return "subscript-jobs";
}
