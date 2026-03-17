import bcrypt

def hash_password(password: str) -> str:
    # Gera um salt e faz o hash da senha
    salt = bcrypt.gensalt()
    hashed = bcrypt.hashpw(password.encode('utf-8'), salt)
    return hashed.decode('utf-8')

def check_password(hashed_password: str, password: str) -> bool:
    # Verifica se a senha fornecida corresponde ao hash
    return bcrypt.checkpw(password.encode('utf-8'), hashed_password.encode('utf-8'))

def main():
    # Solicita a senha do usuário
    password = input("Digite sua senha: ")
    
    # Faz o hash da senha e exibe
    hashed = hash_password(password)
    print(f"Senha hasheada: {hashed}")
    
    # Solicita a senha novamente para verificação
    password_to_check = input("Digite a senha para verificar: ")
    
    if check_password(hashed, password_to_check):
        print("Senha correta!")
    else:
        print("Senha incorreta!")

if __name__ == "__main__":
