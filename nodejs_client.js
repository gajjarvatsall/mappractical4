const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");
const path = require("path");

// Load the protobuf
const PROTO_PATH = path.join(__dirname, "message.proto");
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});

const messageProto = grpc.loadPackageDefinition(packageDefinition).message;

function main() {
  // Create a client
  const client = new messageProto.MessageService(
    "localhost:50052",
    grpc.credentials.createInsecure()
  ); // Prepare the request
  const request = {
    name: "Node.js Client",
    message: "Hello from Node.js microservice!",
  };

  console.log("Sending message to Python server...");
  console.log(`Name: ${request.name}`);
  console.log(`Message: ${request.message}`);

  // Send the request
  client.SendMessage(request, (error, response) => {
    if (error) {
      console.error("Error:", error.message);
      return;
    }

    console.log("\n--- Response from Python server ---");
    console.log(`Reply: ${response.reply}`);
    console.log(`Timestamp: ${response.timestamp}`);
    console.log(`Time: ${new Date(response.timestamp * 1000)}`);
  });
}

if (require.main === module) {
  main();
}
