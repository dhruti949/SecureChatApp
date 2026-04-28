from flask import Flask, send_from_directory, request
from flask_socketio import SocketIO, emit

app = Flask(__name__)
socketio = SocketIO(app, cors_allowed_origins="*")

# Store users' public keys
users = {}

# Serve frontend
@app.route('/')
def index():
    return send_from_directory('client', 'index.html')

@app.route('/<path:path>')
def static_files(path):
    return send_from_directory('client', path)

# When user connects
@socketio.on('connect')
def handle_connect():
    print("User connected:", request.sid)

# Register user with public key
@socketio.on('register')
def handle_register(data):
    users[request.sid] = data['public_key']
    print("User registered:", request.sid)

# Relay encrypted messages
@socketio.on('send_message')
def handle_message(data):
    print("Encrypted message received (server cannot read it)")

    # Broadcast encrypted data to all users
    emit('receive_message', data, broadcast=True)

# Handle disconnect
@socketio.on('disconnect')
def handle_disconnect():
    users.pop(request.sid, None)
    print("User disconnected:", request.sid)

if __name__ == '__main__':
    socketio.run(app, debug=True)