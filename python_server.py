import grpc
from concurrent import futures
import time
import message_pb2
import message_pb2_grpc


class MessageService(message_pb2_grpc.MessageServiceServicer):
    def SendMessage(self, request, context):
        print(f"Received message from {request.name}: {request.message}")
        
        # Simple response logic
        reply_text = f"Hello {request.name}! I received your message: '{request.message}'"
        timestamp = int(time.time())
        
        return message_pb2.MessageReply(
            reply=reply_text,
            timestamp=timestamp
        )


def serve():
    # Create a gRPC server
    server = grpc.server(futures.ThreadPoolExecutor(max_workers=10))
    
    # Add the service to the server
    message_pb2_grpc.add_MessageServiceServicer_to_server(MessageService(), server)
    
    # Listen on port 50052
    listen_addr = 'localhost:50052'
    server.add_insecure_port(listen_addr)
    
    print(f"Python gRPC server starting on {listen_addr}")
    server.start()
    
    try:
        while True:
            time.sleep(86400)  # Keep server running
    except KeyboardInterrupt:
        print("\nShutting down server...")
        server.stop(0)


if __name__ == '__main__':
    serve()
