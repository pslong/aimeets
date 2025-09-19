#!/bin/bash

echo "🚀 启动聚会吧开发环境..."

# 检查Node.js是否安装
if ! command -v node &> /dev/null; then
    echo "❌ 请先安装 Node.js (https://nodejs.org/)"
    exit 1
fi

# 检查npm是否安装
if ! command -v npm &> /dev/null; then
    echo "❌ 请先安装 npm"
    exit 1
fi

echo "📦 安装前端依赖..."
npm install

echo "📦 安装后端依赖..."
cd backend
npm install
cd ..

echo "📁 创建必要目录..."
mkdir -p backend/uploads

echo "🎯 启动后端服务..."
cd backend
npm run dev &
BACKEND_PID=$!
cd ..

echo "⏳ 等待后端服务启动..."
sleep 3

echo "🎨 启动前端服务..."
npm run dev &
FRONTEND_PID=$!

echo ""
echo "✅ 服务启动成功！"
echo "📍 前端地址: http://localhost:3000"
echo "📍 后端地址: http://localhost:5000"
echo "📚 API健康检查: http://localhost:5000/api/health"
echo ""
echo "按 Ctrl+C 停止所有服务"

# 等待用户中断
wait

# 清理进程
echo "🛑 正在停止服务..."
kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
echo "✅ 服务已停止" 