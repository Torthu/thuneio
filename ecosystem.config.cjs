module.exports = {
  apps: [
    {
      name: "thuneio",
      script: "node ./dist/serve-node.js",
      watch: ["./dist"],
      max_memory_restart: "300M",
      watch_options: {
        usePolling: true,
      },
      env: {
        PORT: "3000",
      },
    },
  ],
};
