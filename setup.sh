#!/bin/bash

echo "Setting up gRPC microservices..."

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    echo "Creating Python virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment and install dependencies
echo "Installing Python dependencies..."
source venv/bin/activate
pip install --only-binary=all grpcio grpcio-tools protobuf

# Generate Python gRPC code from proto file
echo "Generating Python gRPC code..."
python -m grpc_tools.protoc --proto_path=. --python_out=. --grpc_python_out=. message.proto

# Install Node.js dependencies
echo "Installing Node.js dependencies..."
npm install

echo "Setup complete!"
echo ""
echo "To run:"
echo "1. Start Python server: source venv/bin/activate && python python_server.py"
echo "2. In another terminal, run Node.js client: node nodejs_client.js"
