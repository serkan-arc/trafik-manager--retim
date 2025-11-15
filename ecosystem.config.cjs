module.exports = {
  apps: [
    {
      name: 'ozphyzen-3004',
      script: 'node_modules/next/dist/bin/next',
      args: 'dev',
      env: {
        NODE_ENV: 'development',
        PORT: 3004
      },
      watch: false,
      instances: 1,
      exec_mode: 'fork'
    }
  ]
}