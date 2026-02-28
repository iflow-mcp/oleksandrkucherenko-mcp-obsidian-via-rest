#!/bin/bash
cd /app/auto-mcp-upload/data/12689
export API_URLS='["http://127.0.0.1:9999"]'
export API_KEY='test123456789012345678901234567890'
npx bun dist/index.js
