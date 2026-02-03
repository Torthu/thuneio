module.exports = {
  apps: [
    {
      name: "thuneio",
      script: "node ./standalone/server.js",
      watch: ["./standalone"],
      max_memory_restart: "300M",
      watch_options: {
        usePolling: true,
      },
    },
  ],
};
