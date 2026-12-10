from pyzbar.pyzbar import decode
from PIL import Image

img = Image.open('qrcode1.png')
result = decode(img)
print(result)