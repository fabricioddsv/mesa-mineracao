import asyncio
import logging
import math
import time
from bless import (
    BlessServer,
    BlessGATTCharacteristic,
    GATTCharacteristicProperties,
    GATTAttributePermissions
)

# Configurações do Serviço (Devem ser iguais às do useMesa.ts)
SERVICE_UUID = "0000ffe0-0000-1000-8000-00805f9b34fb"
CHAR_UUID = "0000ffe1-0000-1000-8000-00805f9b34fb"

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

async def run():
    # 1. Inicia o Servidor
    server = BlessServer(name="Mesa_CTM_Simulador")
    
    # 2. Define as permissões e propriedades da característica
    trigger_read_request = GATTCharacteristicProperties.read | \
                           GATTCharacteristicProperties.notify
    permissions = GATTAttributePermissions.readable

    # 3. Adiciona o Serviço e Característica
    await server.add_new_service(SERVICE_UUID)
    await server.add_new_characteristic(
        SERVICE_UUID,
        CHAR_UUID,
        trigger_read_request,
        None,
        permissions
    )

    logger.info(">>> Simulador CT Mineral Iniciado!")
    logger.info("Aguardando conexão do App Gravi-Tech...")
    
    await server.start()

    start_time = time.time()
    
    try:
        while True:
            elapsed = time.time() - start_time
            
            # SIMULAÇÃO DE MOVIMENTO DA MESA
            # Pitch: Oscila entre -10 e 10 graus (simula a vibração/ida e volta)
            # Frequência de 1Hz (seno)
            pitch = 10.0 * math.sin(elapsed * 2 * math.pi * 1.0) 
            
            # Roll: Uma inclinação lateral leve e constante de 5 graus
            roll = 10.0 + (math.sin(elapsed * 0.5) * 0.5) 

            # Formata a string exatamente como o App espera: "P:valor|R:valor"
            data_string = f"P:{pitch:.1f}|R:{roll:.1f}"
            payload = data_string.encode('utf-8')

            # Atualiza o valor e notifica o App
            server.get_characteristic(CHAR_UUID).value = payload
            server.update_value(SERVICE_UUID, CHAR_UUID)
            
            # Log no terminal para acompanhamento
            print(f"\rEnviando: {data_string}  (Velocidade Est.: 1.0 Hz)", end="")
            
            # Envia a cada 100ms para o gráfico ficar fluido (10Hz)
            await asyncio.sleep(0.1)
            
    except Exception as e:
        logger.error(f"Erro no simulador: {e}")
    finally:
        await server.stop()

if __name__ == "__main__":
    asyncio.run(run())
