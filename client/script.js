const socket = io("http://localhost:5000");

let privateKey, publicKey;

// Generate RSA keys in browser
async function generateKeys() {
    const keyPair = await window.crypto.subtle.generateKey(
        {
            name: "RSA-OAEP",
            modulusLength: 2048,
            publicExponent: new Uint8Array([1, 0, 1]),
            hash: "SHA-256"
        },
        true,
        ["encrypt", "decrypt"]
    );

    privateKey = keyPair.privateKey;
    publicKey = keyPair.publicKey;

    const exportedPub = await window.crypto.subtle.exportKey("spki", publicKey);
    socket.emit("register", { public_key: arrayBufferToBase64(exportedPub) });
}

// Convert helpers
function arrayBufferToBase64(buffer) {
    return btoa(String.fromCharCode(...new Uint8Array(buffer)));
}

function base64ToArrayBuffer(base64) {
    return Uint8Array.from(atob(base64), c => c.charCodeAt(0));
}

// AES encrypt
async function encryptMessage(message, receiverPublicKey) {
    const aesKey = await window.crypto.subtle.generateKey(
        { name: "AES-GCM", length: 256 },
        true,
        ["encrypt", "decrypt"]
    );

    const iv = window.crypto.getRandomValues(new Uint8Array(12));

    const encodedMsg = new TextEncoder().encode(message);

    const encryptedMsg = await window.crypto.subtle.encrypt(
        { name: "AES-GCM", iv },
        aesKey,
        encodedMsg
    );

    const exportedAES = await window.crypto.subtle.exportKey("raw", aesKey);

    const encryptedAES = await window.crypto.subtle.encrypt(
        { name: "RSA-OAEP" },
        receiverPublicKey,
        exportedAES
    );

    return {
        iv: arrayBufferToBase64(iv),
        encryptedMsg: arrayBufferToBase64(encryptedMsg),
        encryptedAES: arrayBufferToBase64(encryptedAES)
    };
}

// AES decrypt
async function decryptMessage(data) {
    const aesKeyRaw = await window.crypto.subtle.decrypt(
        { name: "RSA-OAEP" },
        privateKey,
        base64ToArrayBuffer(data.encryptedAES)
    );

    const aesKey = await window.crypto.subtle.importKey(
        "raw",
        aesKeyRaw,
        { name: "AES-GCM" },
        false,
        ["decrypt"]
    );

    const decrypted = await window.crypto.subtle.decrypt(
        {
            name: "AES-GCM",
            iv: base64ToArrayBuffer(data.iv)
        },
        aesKey,
        base64ToArrayBuffer(data.encryptedMsg)
    );

    return new TextDecoder().decode(decrypted);
}

// Send message
async function sendMessage() {
    const msg = document.getElementById("msg").value;

    const encrypted = await encryptMessage(msg, publicKey);

    socket.emit("send_message", encrypted);
}

// Receive message
socket.on("receive_message", async (data) => {
    const decrypted = await decryptMessage(data);

    const li = document.createElement("li");
    li.innerText = decrypted;

    document.getElementById("chat").appendChild(li);
});

// Init
socket.on("connect", () => {
    generateKeys();
});