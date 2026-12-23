from app.config import (USER,DSN,PASSWORD)

import oracledb

def connect_db():
    connection=oracledb.connect(user=USER, dsn=DSN, password=PASSWORD)

    return connection