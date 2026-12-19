# Stdio bridge to the hosted Any Website Builder MCP server (no dependencies).
FROM node:22-alpine
WORKDIR /app
COPY package.json ./
COPY bin ./bin
ENTRYPOINT ["node", "bin/any-website-builder-mcp.mjs"]
