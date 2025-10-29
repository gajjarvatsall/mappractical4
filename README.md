# gRPC Microservices Communication - Practical 4

This project demonstrates communication between two microservices using Protocol Buffers (protobuf) and gRPC:

- **Python Server**: Acts as a message service that receives messages and sends replies
- **Node.js Client**: Sends messages to the Python server and displays responses

## Project Structure

```
├── message.proto          # Protocol Buffer definition
├── python_server.py       # Python gRPC server
├── nodejs_client.js       # Node.js gRPC client
├── package.json           # Node.js dependencies
├── requirements.txt       # Python dependencies
├── setup.sh              # Setup script
└── README.md             # This file
```

## Setup Instructions

### Prerequisites

- Python 3.7+
- Node.js 14+
- pip (Python package manager)
- npm (Node.js package manager)

### Installation

1. **Install Python dependencies:**

   ```bash
   pip install -r requirements.txt
   ```

2. **Run setup script:**

   ```bash
   chmod +x setup.sh
   ./setup.sh
   ```

   This will:

   - Generate Python gRPC code from the .proto file
   - Install Node.js dependencies

## Running the Application

### Step 1: Start the Python Server

```bash
source venv/bin/activate && python python_server.py
```

You should see:

```
Python gRPC server starting on [::]:50051
```

### Step 2: Run the Node.js Client (in another terminal)

```bash
node nodejs_client.js
```

You should see the client sending a message and receiving a response from the Python server.

## How it Works

1. **Protocol Buffer Definition** (`message.proto`):

   - Defines the service `MessageService` with one RPC method `SendMessage`
   - Defines request message `MessageRequest` with name and message fields
   - Defines response message `MessageReply` with reply and timestamp fields

2. **Python Server** (`python_server.py`):

   - Implements the `MessageService`
   - Listens on port 50051
   - Processes incoming messages and sends back responses with timestamps

3. **Node.js Client** (`nodejs_client.js`):
   - Connects to the Python server
   - Sends a message request
   - Displays the server's response

## Example Output

**Python Server:**

```
Python gRPC server starting on [::]:50051
Received message from Node.js Client: Hello from Node.js microservice!
```

**Node.js Client:**

```
Sending message to Python server...
Name: Node.js Client
Message: Hello from Node.js microservice!

--- Response from Python server ---
Reply: Hello Node.js Client! I received your message: 'Hello from Node.js microservice!'
Timestamp: 1691932800
Time: Sun Aug 13 2023 10:00:00 GMT+0000 (UTC)
```

## Key Technologies

- **gRPC**: High-performance RPC framework
- **Protocol Buffers**: Efficient serialization format
- **Python**: Server-side microservice
- **Node.js**: Client-side microservice
