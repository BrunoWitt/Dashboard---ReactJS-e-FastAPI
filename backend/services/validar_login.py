from database import connect_db, close_db
import bcrypt

def validar_login(email, senha):
    connection = connect_db()
    cursor = connection.cursor()
    
    query = "SELECT password_hash, role, id FROM users WHERE email = %s"
    cursor.execute(query, (email, ))
    
    resultado = cursor.fetchone()
    close_db(connection)
    
    if resultado is None:
        return None, None  
    
    hash_armazenado_str, role, id = resultado
    
    try:
        senha_correta = bcrypt.checkpw(
            senha.encode('utf-8'),
            hash_armazenado_str.encode('utf-8')
        )
    except ValueError as e:
        return None, None  
    
    if senha_correta:
        return role, id     
    else:
        return None, None
