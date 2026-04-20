module.exports = {
  apps: [
    {
      name: process.env.DEPLOY_PM2_NAME || "freiluftpionier",
      cwd: __dirname,
      script: "./dist/server/entry.mjs",
      interpreter: "node",
      time: true,
      autorestart: true,
      env: {
        HOST: process.env.DEPLOY_BIND_HOST || "127.0.0.1",
        PORT: process.env.DEPLOY_APP_PORT || "4321",
        NODE_ENV: "production",
      },
    },
  ],
};
