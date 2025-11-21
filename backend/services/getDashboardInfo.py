from database import connect_db, close_db

def getDashBoardInfo():
    connection = connect_db()
    cursor = connection.cursor()
    
    #Total de vendas
    query = "SELECT SUM(total) AS total_vendido FROM orders;"
    cursor.execute(query)
    total_vendas = cursor.fetchone()
    
    #Total de pedidos
    query = "SELECT COUNT(*) FROM orders;"
    cursor.execute(query)
    total_pedidos = cursor.fetchone()
    
    #Ticket médio
    query = "SELECT AVG(total) FROM orders;"
    cursor.execute(query)
    ticket_medio = cursor.fetchone()
    
    cards_top = {
    "total_vendas": float(total_vendas[0]) if total_vendas[0] else 0,
    "total_pedidos": int(total_pedidos[0]),
    "ticket_medio": float(ticket_medio[0]) if ticket_medio[0] else 0,
    }

    
    #Vendas dos ultimos 30 dias
    query = """SELECT 
    DATE(created_at) AS dia,
    SUM(total) AS total_vendido
    FROM orders
    WHERE created_at >= NOW() - INTERVAL '30 days'
    GROUP BY dia
    ORDER BY dia;
    """
    cursor.execute(query)
    diary_sales = cursor.fetchall()
    diary_sales_formatted = [
    {
        "dia": str(row[0]),
        "total_vendido": float(row[1])
    }
    for row in diary_sales
    ]

    #Categorias mais vendidas
    query = """SELECT 
    p.category,
    SUM(oi.quantity) AS quantidade_vendida
    FROM order_items oi
    JOIN products p ON oi.product_id = p.id
    GROUP BY p.category
    ORDER BY quantidade_vendida DESC;
    """
    cursor.execute(query)
    most_category = cursor.fetchall()
    most_category_formatted = [
    {
        "category": row[0],
        "quantidade_vendida": int(row[1])
    }
    for row in most_category
    ]

    
    #Receita por ano
    query = """
    SELECT
    DATE_TRUNC('month', created_at) AS mes,
    SUM(total) AS total_mes
    FROM orders
    GROUP BY mes
    ORDER BY mes;
    """
    cursor.execute(query)
    recipe_year = cursor.fetchall()
    recipe_year_formatted = [
        {
            "mes": str(row[0]),       # exemplo: "2025-11-01"
            "total_mes": float(row[1])
        }
        for row in recipe_year
    ]
    
    dashboard_data = {
    "total_vendas": float(total_vendas[0]) if total_vendas[0] else 0,
    "total_pedidos": int(total_pedidos[0]),
    "ticket_medio": float(ticket_medio[0]) if ticket_medio[0] else 0,
    "diary_sales": diary_sales_formatted,
    "most_category": most_category_formatted,
    "recipe_year": recipe_year_formatted
    }
    
    close_db(connection)
    return dashboard_data
