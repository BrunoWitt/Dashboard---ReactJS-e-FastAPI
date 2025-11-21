import bcrypt

senha = "123456"  # escolha uma senha
hashed = bcrypt.hashpw(senha.encode('utf-8'), bcrypt.gensalt())
print(hashed.decode())
