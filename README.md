\# Secure E2EE Chat Application



\## Overview

This project is a real-time secure chat application implementing \*\*End-to-End Encryption (E2EE)\*\*. Messages are encrypted on the client side and decrypted only by the receiver, ensuring complete privacy.



\---



\## Features

\- Real-time messaging using Socket.IO

\- End-to-End Encryption (RSA + AES)

\- Multi-user chat support

\- Client-side encryption (server cannot read messages)

\- Clean and modern UI



\---



\## Tech Stack

\- Python (Flask, Flask-SocketIO)

\- JavaScript (Web Crypto API)

\- HTML \& CSS



\---



\## How Encryption Works

1\. RSA key pair generated on client

2\. Message encrypted using AES

3\. AES key encrypted using RSA public key

4\. Server relays encrypted data

5\. Receiver decrypts message using private key



\---



\## Project Structure

SecureChatApp/

│

├── server.py

├── crypto\_utils.py

├── test\_crypto.py

├── report.txt

│

├── client/

│ ├── index.html

│ └── script.js

│

├── screenshots/

└── README.md



\---



\## How to Run



\### 1. Install dependencies

pip install flask flask-socketio eventlet cryptography





\### 2. Run server

python server.py





\### 3. Open browser

[http://localhost:5000](http://localhost:5000)



\---



\## Screenshots



project\_structure.png

crypto\_test\_output.png

ui\_homepage.png

decrypted\_message.png

server\_terminal.png

multi\_user\_chat.png



\---



\## Security Highlights

\- Messages are encrypted before transmission

\- Server cannot access plaintext data

\- Secure key exchange using RSA



\---



\## Future Enhancements

\- User authentication

\- Private chats

\- Group messaging

\- Database integration



\---



\## License

This project is for educational purposes.

