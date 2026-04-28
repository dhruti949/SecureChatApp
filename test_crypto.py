from crypto_utils import *

import os

# Step 1: Generate RSA keys
private_key, public_key = generate_rsa_keys()
print("RSA keys generated ✅")

# Step 2: Generate AES key
aes_key = os.urandom(32)
print("AES key generated ✅")

# Step 3: Encrypt message
message = "Hello Secure World!"
iv, encrypted_msg = encrypt_message_aes(message, aes_key)
print("Encrypted message:", encrypted_msg)

# Step 4: Encrypt AES key using RSA
encrypted_aes_key = encrypt_key_rsa(aes_key, public_key)
print("AES key encrypted with RSA ✅")

# Step 5: Decrypt AES key using RSA
decrypted_aes_key = decrypt_key_rsa(encrypted_aes_key, private_key)
print("AES key decrypted ✅")

# Step 6: Decrypt message
decrypted_msg = decrypt_message_aes(iv, encrypted_msg, decrypted_aes_key)
print("Decrypted message:", decrypted_msg)
