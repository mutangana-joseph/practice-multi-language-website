from dotenv import load_dotenv
import os
load_dotenv()

USER=os.getenv('USER')
DSN=os.getenv('DSN')
PASSWORD=os.getenv('PASSWORD')