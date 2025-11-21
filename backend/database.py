import psycopg2

def connect_db():
    connect = psycopg2.connect(
        user = 'postgres',
        password = '123',
        host = 'localhost',
        port = '5432',
        database = 'DashBoard'
    )
    return connect

def close_db(connect):
    connect.close()