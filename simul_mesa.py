import asyncio
import logging
from bless import (
    BlessServer,
    BlessGATTCharacteristic,
    GATTCharacteristicProperties,
    GATTAttributePermissions
)

# MESMOS UUIDS QUE ESTÃO NO SEU HOOK useMesa.ts
SERVICE_UUID = "4fafc201-1fb5-459e-8fcc-c5c9c331914b"
CHAR_UUID = "beb5483e-36e1-4688-b7f5-ea07361b26a8"

async def run():
    server = BlessServer(name="Mesa_Simulador_PC")
    
    # Define as propriedades da característica (Leitura e Notificação)
    trigger = (
        GATTCharacteristicProperties.read |
        GATTCharacteristicProperties.notify
    )
    permissions = (
        GATTAttributePermissions.readable
    )

    # Adiciona o serviço e a característica
    await server.add_new_service(SERVICE_UUID)
    await server.add_new_characteristic(
        SERVICE_UUID,
        CHAR_UUID,
        trigger,
        None,
        permissions
    )

    await server.start()
    print(">>> Servidor BLE rodando no seu PC!")
    print(">>> Abra o app no celular e procure por 'Mesa_Simulador_PC'")

    try:
        pitch = 0.0
        while True:
            # Simula a inclinação da mesa variando o Pitch
            pitch = 12.5 #(pitch + 0.1) if pitch < 15.0 else -15.0
            roll = 2.5 # Simula um pequeno desnível lateral
            
            # Formata a string conforme o parser do seu App: "P:10.2|R:5.4"
            data_string = f"P:{pitch:.1f}|R:{roll:.1f}"
            
            # Atualiza o valor e notifica o celular conectado
            server.get_characteristic(CHAR_UUID).value = data_string.encode()
            server.update_value(SERVICE_UUID, CHAR_UUID)
            
            print(f"Enviando para o App: {data_string}")
            await asyncio.sleep(0.5) # Envia a cada 500ms
    except KeyboardInterrupt:
        await server.stop()

if __name__ == "__main__":
    try:
        asyncio.run(run())
    except KeyboardInterrupt:
        print("\n>>> Simulação encerrada pelo usuário.")